// The fee check. Plain code over data/rules.json: no model decides a limit.
// This module has no page code, so the page, the bridge and the tests all use it.
import { RULES } from "./rules-data.js";

/**
 * Works out the most a recruitment agency may charge a worker, from published rules.
 */
export class FeeRules {
  /**
   * The jobs a visitor can pick. "domestic" and "seafarer" matter because several laws
   * treat them differently.
   */
  static JOBS = {
    general: "Most jobs",
    domestic: "Domestic work",
    seafarer: "Seafarer",
  };

  /**
   * How long the contract runs, for laws that count the limit per year of work.
   */
  static CONTRACT_YEARS = {
    1: "1 year",
    2: "2 years",
    3: "3 years or more",
  };

  /**
   * Kinds of rule that give no amount, and the verdict for each: the government sets the
   * figure for each job, or the visitor has to ask the office which rule holds.
   */
  static NO_AMOUNT = {
    per_job: "per_job",
    ask: "ask_office",
  };

  /**
   * The largest amount the check accepts, in any currency.
   */
  static MAX_AMOUNT = 1000000000;

  /**
   * List every country the data covers, with the kind of rule found and the date checked.
   *
   * :return: The data version, home countries and destinations.
   */
  static coverage() {
    return {
      dataVersion: RULES.version,
      homeCountries: Object.entries(RULES.home).map(FeeRules.coverageRow),
      destinations: Object.entries(RULES.destination).map(FeeRules.coverageRow),
    };
  }

  /**
   * Describe one country for coverage().
   *
   * :param entry: A pair of country code and country record.
   * :return: The code, name, kind of rule and date checked.
   */
  static coverageRow(entry) {
    return {
      code: entry[0],
      name: entry[1].name,
      rule: entry[1].kind,
      official: entry[1].official,
      checked: entry[1].checked,
    };
  }

  /**
   * Return both countries' records: the rule, its exact words, its source and who to call.
   *
   * :param from: The home country's code.
   * :param to: The destination's code.
   * :return: The records, or {ok: false, reason} for a country that is not covered.
   */
  static lookUp(from, to) {
    const problem = FeeRules.checkCountries(from, to);
    if (problem) {
      return problem;
    }
    return {
      ok: true,
      home: structuredClone(RULES.home[from]),
      destination: structuredClone(RULES.destination[to]),
    };
  }

  /**
   * Refuse a country the data does not cover.
   *
   * :param from: The home country's code.
   * :param to: The destination's code.
   * :return: {ok: false, reason, field}, or null when both are covered.
   */
  static checkCountries(from, to) {
    if (!Object.hasOwn(RULES.home, from)) {
      return { ok: false, reason: "Choose the country you are leaving from the list. We have no rule for others yet.", field: "from" };
    }
    if (!Object.hasOwn(RULES.destination, to)) {
      return { ok: false, reason: "Choose the country you will work in from the list. We have no rule for others yet.", field: "to" };
    }
    return null;
  }

  /**
   * Say which extra facts the limit depends on, so the form asks only for those.
   *
   * :param request: from, to and job.
   * :return: monthlyPay and contractYears, each true when the check needs it.
   */
  static needs(request) {
    const problem = FeeRules.checkCountries(request.from, request.to);
    const cap = problem ? null : FeeRules.rule(RULES.home[request.from], request).cap;
    return {
      monthlyPay: cap?.type === "months" || cap?.type === "months_per_year",
      contractYears: cap?.type === "months_per_year",
    };
  }

  /**
   * Work out the legal limit and compare it with what the agency asked for.
   *
   * :param request: from, to, job, asked, monthlyPay and contractYears. Both amounts are
   *   in the home country's currency. The last two are needed only where needs() says so.
   * :return: The verdict with every figure used, or {ok: false, reason, field}.
   */
  static check(request) {
    const problem = FeeRules.checkCountries(request.from, request.to) || FeeRules.checkAmounts(request);
    if (problem) {
      return problem;
    }
    const home = RULES.home[request.from];
    const destination = RULES.destination[request.to];
    const limit = FeeRules.homeLimit(home, request);
    if (limit.missing === "monthlyPay") {
      return { ok: false, reason: `In ${FeeRules.place(home.name)} the limit depends on your pay. Enter your monthly pay in ${home.currency}.`, field: "monthlyPay" };
    }
    if (limit.missing === "contractYears") {
      return { ok: false, reason: `In ${FeeRules.place(home.name)} the limit depends on how long the contract runs. Choose 1, 2 or 3 years.`, field: "contractYears" };
    }
    const asked = request.asked;
    // A destination's law can leave out some jobs, such as domestic work.
    const covered = !destination.covers || destination.covers.includes(request.job);
    const result = {
      ok: true,
      from: home.name,
      to: destination.name,
      job: FeeRules.JOBS[request.job],
      currency: home.currency,
      asked: asked,
      monthlyPay: request.monthlyPay || null,
      contractYears: request.contractYears || null,
      limit: limit.amount,
      limitBasis: limit.basis,
      notIncluded: home.notIncluded || "",
      overBy: null,
      verdict: FeeRules.NO_AMOUNT[limit.rule.cap?.type] || "no_figure",
      destinationCovers: covered,
      destinationBarsFee: covered && destination.kind === "no_worker_fee",
      employerMustPay: covered && destination.kind === "employer_pays",
      homeRule: FeeRules.citation({ ...home, ...limit.rule.cited }),
      destinationRule: FeeRules.citation(destination),
      licenceCheck: home.licenceCheck,
      complaint: home.complaint,
      destinationComplaint: destination.complaint,
    };
    if (limit.amount !== null) {
      result.overBy = Math.max(0, FeeRules.round(asked - limit.amount));
      result.verdict = FeeRules.verdict(asked, limit.amount);
    }
    result.questions = FeeRules.questions(result);
    return result;
  }

  /**
   * Refuse amounts the check cannot use.
   *
   * :param request: The request given to check().
   * :return: {ok: false, reason, field}, or null.
   */
  static checkAmounts(request) {
    if (!Object.hasOwn(FeeRules.JOBS, request.job)) {
      return { ok: false, reason: "Choose the kind of job from the list.", field: "job" };
    }
    if (!Number.isFinite(request.asked) || request.asked < 0 || request.asked > FeeRules.MAX_AMOUNT) {
      return { ok: false, reason: "Enter the amount they asked for, as a number.", field: "asked" };
    }
    const pay = request.monthlyPay;
    if (pay !== undefined && pay !== null && (!Number.isFinite(pay) || pay <= 0 || pay > FeeRules.MAX_AMOUNT)) {
      return { ok: false, reason: "Enter your monthly pay as a number above zero.", field: "monthlyPay" };
    }
    const years = request.contractYears;
    if (years !== undefined && years !== null && !Object.hasOwn(FeeRules.CONTRACT_YEARS, years)) {
      return { ok: false, reason: "Choose how long the contract runs: 1, 2 or 3 years.", field: "contractYears" };
    }
    return null;
  }

  /**
   * Pick the rule for this job and destination: the first special case that fits, or the
   * country's general rule.
   *
   * :param home: The home country's record.
   * :param request: to and job.
   * :return: cap (null when no figure was found), words, and cited: the case's own law,
   *   quote and source where it has them.
   */
  static rule(home, request) {
    for (const special of home.cases || []) {
      const jobFits = !special.jobs || special.jobs.includes(request.job);
      const placeFits = !special.destinations || special.destinations.includes(request.to);
      if (jobFits && placeFits) {
        return { cap: special.cap, words: special.words, cited: special.cited || {} };
      }
    }
    return { cap: home.cap || null, words: home.words || home.summary, cited: {} };
  }

  /**
   * Work out the home country's limit for this job and destination.
   *
   * :param home: The home country's record.
   * :param request: The request given to check().
   * :return: rule, amount (null when there is no figure) and basis in words. missing
   *   names a fact the limit depends on that was not given.
   */
  static homeLimit(home, request) {
    const rule = FeeRules.rule(home, request);
    const found = { rule: rule, amount: null, basis: rule.words };
    if (!rule.cap || Object.hasOwn(FeeRules.NO_AMOUNT, rule.cap.type)) {
      return found;
    }
    if (rule.cap.type === "none") {
      return { ...found, amount: 0 };
    }
    if (rule.cap.type === "fixed") {
      return { ...found, amount: FeeRules.round(rule.cap.amount * (1 + (rule.cap.taxPercent || 0) / 100)) };
    }
    if (!request.monthlyPay) {
      return { ...found, missing: "monthlyPay" };
    }
    let months = rule.cap.months;
    if (rule.cap.type === "months_per_year") {
      if (!request.contractYears) {
        return { ...found, missing: "contractYears" };
      }
      months = Math.min(rule.cap.maxMonths, months * request.contractYears);
    }
    return { ...found, amount: FeeRules.round(months * request.monthlyPay) };
  }

  /**
   * Name the outcome.
   *
   * :param asked: What the agency asked for.
   * :param limit: The legal limit.
   * :return: "no_fee_allowed", "over" or "not_over".
   */
  static verdict(asked, limit) {
    if (limit === 0 && asked > 0) {
      return "no_fee_allowed";
    }
    if (asked > limit) {
      return "over";
    }
    return "not_over";
  }

  /**
   * Keep only what a reader needs to find a rule again.
   *
   * :param record: A country's record.
   * :return: The kind of rule, summary, law, exact words, source link and date checked.
   */
  static citation(record) {
    return {
      country: record.name,
      kind: record.kind,
      summary: record.summary,
      law: record.law,
      quote: record.quote,
      quoteLanguage: record.quoteLanguage || "en",
      translation: record.translation || "",
      source: record.source,
      sourceName: record.sourceName,
      official: record.official,
      checked: record.checked,
    };
  }

  /**
   * Write a country's name as it stands inside a sentence.
   *
   * :param name: The country's name.
   * :return: For example "the Philippines".
   */
  static place(name) {
    return /^(United|Philippines)/.test(name) ? `the ${name}` : name;
  }

  /**
   * Write the questions to ask the agency before paying.
   *
   * :param result: The outcome so far.
   * :return: A list of plain questions.
   */
  static questions(result) {
    const asked = FeeRules.money(result.asked, result.currency);
    const from = FeeRules.place(result.from);
    const to = FeeRules.place(result.to);
    const list = [];
    if (result.verdict === "no_fee_allowed") {
      list.push(`The rule in ${from} says I pay no agency fee for this job. Why are you asking me for ${asked}?`);
    } else if (result.verdict === "over") {
      list.push(`The limit in ${from} is ${FeeRules.money(result.limit, result.currency)}. Why are you asking me for ${asked}?`);
    } else if (result.verdict === "per_job") {
      list.push("What is the highest amount the government approved for this job? Please show me the approved job order.");
    } else if (result.verdict === "ask_office") {
      list.push(`Which rule in ${from} lets you charge me ${asked} for a job in ${to}? I will ask the government office before I pay.`);
    } else if (result.verdict === "no_figure") {
      list.push(`What is the government limit for ${to}, and where is it written? Please show me the notice.`);
    } else {
      list.push(`What exactly does the ${asked} pay for? Please write each item and its price.`);
    }
    if (result.destinationBarsFee) {
      list.push(`The law in ${to} does not let agencies there charge workers for a job. Is any of this money for someone in ${to}?`);
    }
    if (result.employerMustPay) {
      list.push(`In ${to} the employer has to pay recruitment costs. Which of these costs has my employer already paid?`);
    }
    list.push("What is your licence number? I will check it before I pay.");
    list.push("Will you give me a receipt with your name, the date and the full amount?");
    return list;
  }

  /**
   * Round to two decimals.
   *
   * :param value: A number.
   * :return: The rounded number.
   */
  static round(value) {
    return Math.round(value * 100) / 100;
  }

  /**
   * Write an amount with its currency code, grouped the way the currency is written.
   *
   * :param amount: The amount.
   * :param currency: The currency code.
   * :return: For example "NPR 1,20,000".
   */
  static money(amount, currency) {
    const locale = ["INR", "NPR", "BDT", "PKR"].includes(currency) ? "en-IN" : "en-US";
    return `${currency} ${new Intl.NumberFormat(locale, { maximumFractionDigits: 2 }).format(amount)}`;
  }
}
