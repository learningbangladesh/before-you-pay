# Before You Pay

A worker who leaves home for a job abroad is often asked for money by a recruitment agency. Many countries limit that fee, and some ban it. Before You Pay shows the legal limit for the worker's own country and destination, in the words of the law, with a link to the page it came from.

**Live site: https://check-before-you-pay.vercel.app**

It is an agentic website: people use the form, their assistants use the same functions, and other agent sites can call it.

## What it does

- **Checks a fee.** Pick the two countries and the job, and enter the amount. Plain code compares it with the published limit. Where a law counts the limit in months of pay, the form also asks for the pay, and for Vietnam the contract length. No AI model decides a limit.
- **Says who must pay.** Several destination countries make the employer pay recruitment costs. The check shows that rule too.
- **Writes the questions.** The pink sheet lists what to ask the agency. The assistant can write them in the visitor's language. The page refuses a translation that contains a figure from outside the check.
- **Points to the right office.** The yellow sheet links the official licence check and the complaint offices.
- **Admits gaps.** Where the source is a newspaper or a private site, the page says so. Where we found no rule we can quote, it gives no limit.

## How the assistant works

`before_you_pay.hocon` defines two agents that run in the visitor's browser, on the visitor's own AI key:

- `fee_guide` talks with the visitor and runs the check.
- `note_writer` translates the questions and puts them on the page.

Five site actions sit behind them: `get_fee_check`, `look_up_rule`, `calculate_limit`, `check_fee` and `write_note`. None of them buys, sends or books anything.

The assistant can also ask [Nijama](https://nijama.tnjobs.site), another agentic website, whether a job message sent in India looks fake. The browser asks the visitor first.

The visitor's messages, and the page data the assistant reads, go to the AI provider the visitor picks. The form works without the assistant and sends nothing.

## If someone tries to trick the assistant

A job message can carry hidden orders, and so can another site's reply. The page is built so that a tricked model can do little:

- The model never sets a limit. Plain code in `js/fee-rules.js` does, from `data/rules.json`.
- There are five actions: three read, one fills in the form, one writes the questions. None can pay, send, book or open another page.
- Every note goes through `js/note-check.js` first. It refuses any figure that is not in the check, any link and any address. It cannot tell whether a translation is good, so the page asks the visitor to read it before sending it.
- On the receipt and the sheets, text from the model is plain text, never HTML.
- This site is static files. It has no server that could receive a visitor's AI key.

## Call it from your own site

The network URL is `https://check-before-you-pay.vercel.app/before_you_pay`. Two look-ups are open to every site through the bridge:

| Look-up | Give it | Get back |
| --- | --- | --- |
| `look_up_rule` | home country, destination | both rules, with quotes, links and offices |
| `calculate_limit` | home country, destination, job, amount, and pay or contract length where the limit depends on them | the limit, how far over it the amount is, both rules |

You can also copy `data/rules.json`. It holds every rule with its source and the date we checked it.

## Files

| Path | What it is |
| --- | --- |
| `index.html`, `styles.css`, `js/page.js` | the page |
| `js/fee-rules.js` | the check |
| `js/note-check.js` | the check on translated questions: no new figure, no link, no address |
| `data/rules.json` | the rules, their sources and dates |
| `tools/build_data.mjs` | turns `data/rules.json` into `js/rules-data.js` |
| `site-actions.js`, `js/shared-reads.js` | the actions the assistant calls |
| `bridge/` | the look-ups shared with other sites |
| `before_you_pay.hocon` | the agents, and the source of `before_you_pay.network.json` |
| `runtime/` | the Open Agentic Web browser runtime, copied unchanged |

## Run it

From a copy of the [agentic-web](https://github.com/cognizant-ai-labs/agentic-web) repository:

```shell
node skills/agentify-website/scripts/serve_site.mjs <this folder> --port 8080
```

After a change to the rules or the agents:

```shell
node tools/build_data.mjs
node <agentic-web>/skills/agentify-website/scripts/build_network.mjs before_you_pay.hocon --manifest agent-manifest.json
node --test "tests/*.test.mjs"
```

## Licence

Our own code and `data/rules.json` are under the [MIT licence](LICENSE). The quoted laws and pages belong to their publishers. These parts come from others:

- `runtime/` is from [agentic-web](https://github.com/cognizant-ai-labs/agentic-web), under Apache 2.0 (`runtime/LICENSE.txt`). `site.js` and `bridge/` start from templates in the same repository.
- The Atkinson Hyperlegible fonts are under the SIL Open Font License (`fonts/OFL.txt`).

This site is not legal advice. To report a mistake or add a country, write to hello@pretendmind.com.
