// Checks the fee arithmetic, the data and the figure check on notes.
// Run: node --test "tests/*.test.mjs"
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { FeeRules } from "../js/fee-rules.js";
import { NoteCheck } from "../js/note-check.js";
import { EXAMPLE, RULES } from "../js/rules-data.js";

/**
 * Tests that work on made-up records for the arithmetic, and on the real data for its
 * completeness.
 */
class FeeRulesTest {
  /**
   * Work out a limit from a made-up home record.
   *
   * :param home: The fields that matter.
   * :param request: The request.
   * :return: The limit.
   */
  static limit(home, request) {
    return FeeRules.homeLimit({ summary: "none", ...home }, { to: "QA", job: "general", ...request });
  }

  /**
   * A fixed limit adds its tax.
   */
  static testFixedLimit() {
    const home = { cap: { type: "fixed", amount: 30000, taxPercent: 18, words: "w" } };
    assert.equal(FeeRulesTest.limit(home, {}).amount, 35400);
  }

  /**
   * A limit in months of pay asks for the pay when it is missing.
   */
  static testMonthsLimit() {
    const home = { cap: { type: "months", months: 1.5, words: "w" } };
    assert.equal(FeeRulesTest.limit(home, { monthlyPay: 2000 }).amount, 3000);
    assert.equal(FeeRulesTest.limit(home, {}).missing, "monthlyPay");
  }

  /**
   * A limit per year of work grows with the contract up to its highest number of months,
   * and asks for the contract length when it is missing.
   */
  static testYearsLimit() {
    const home = { cap: { type: "months_per_year", months: 1.5, maxMonths: 3 } };
    assert.equal(FeeRulesTest.limit(home, { monthlyPay: 100, contractYears: 1 }).amount, 150);
    assert.equal(FeeRulesTest.limit(home, { monthlyPay: 100, contractYears: 2 }).amount, 300);
    assert.equal(FeeRulesTest.limit(home, { monthlyPay: 100, contractYears: 3 }).amount, 300);
    assert.equal(FeeRulesTest.limit(home, { monthlyPay: 100 }).missing, "contractYears");
  }

  /**
   * The first special case that fits wins over the general rule. A case with no cap gives
   * no figure, never the general one.
   */
  static testOrder() {
    const home = {
      cap: { type: "fixed", amount: 100 },
      words: "general",
      cases: [
        { jobs: ["domestic"], cap: { type: "none" }, words: "domestic" },
        { jobs: ["seafarer"], cap: null, words: "crew" },
        { destinations: ["QA"], cap: { type: "fixed", amount: 40 }, words: "Qatar" },
        { destinations: ["GB"], cap: { type: "ask" }, words: "ask" },
      ],
    };
    assert.equal(FeeRulesTest.limit(home, {}).amount, 40);
    assert.equal(FeeRulesTest.limit(home, { to: "MY" }).amount, 100);
    assert.equal(FeeRulesTest.limit(home, { job: "domestic" }).amount, 0);
    assert.equal(FeeRulesTest.limit(home, { job: "seafarer" }).amount, null);
    assert.equal(FeeRulesTest.limit(home, { to: "GB" }).amount, null);
    assert.equal(FeeRulesTest.limit(home, { to: "GB" }).basis, "ask");
  }

  /**
   * Without an official figure there is no limit, never zero.
   */
  static testNoFigure() {
    assert.equal(FeeRulesTest.limit({}, {}).amount, null);
  }

  /**
   * The verdicts at and around a limit.
   */
  static testVerdicts() {
    assert.equal(FeeRules.verdict(1, 0), "no_fee_allowed");
    assert.equal(FeeRules.verdict(0, 0), "not_over");
    assert.equal(FeeRules.verdict(100, 100), "not_over");
    assert.equal(FeeRules.verdict(100.01, 100), "over");
  }

  /**
   * Bad input is refused with a reason and the field to fix.
   */
  static testRefusals() {
    const good = { ...EXAMPLE };
    for (const [change, field] of [[{ from: "XX" }, "from"], [{ to: "toString" }, "to"], [{ job: "pilot" }, "job"], [{ asked: Number.NaN }, "asked"], [{ asked: -1 }, "asked"], [{ monthlyPay: 0 }, "monthlyPay"], [{ contractYears: 4 }, "contractYears"]]) {
      const outcome = FeeRules.check({ ...good, ...change });
      assert.equal(outcome.ok, false);
      assert.equal(outcome.field, field);
    }
  }

  /**
   * Every pair of countries gives an answer or asks for the pay, and the result never
   * states a limit without the law's words and link.
   */
  static testEveryPair() {
    for (const from of Object.keys(RULES.home)) {
      for (const to of Object.keys(RULES.destination)) {
        for (const job of Object.keys(FeeRules.JOBS)) {
          const result = FeeRules.check({ from, to, job, asked: 1000, monthlyPay: 500, contractYears: 2 });
          assert.equal(result.ok, true, `${from} ${to} ${job}: ${result.reason}`);
          if (result.limit !== null) {
            assert.ok(result.homeRule.quote && result.homeRule.source, `${from} has a limit without its source.`);
          }
          assert.ok(result.questions.length >= 3);
          assert.equal(NoteCheck.check(result.questions.join("\n"), result).ok, true, `${from} ${to}: the page's own questions hold a figure from outside the check.`);
        }
      }
    }
  }

  /**
   * Known answers from the real rules, worked out by hand from the sources.
   */
  static testKnownAnswers() {
    const cases = [
      [{ from: "IN", to: "SA", job: "general", asked: 120000 }, "over", 35400, 84600],
      [{ from: "IN", to: "SA", job: "seafarer", asked: 120000 }, "no_figure", null, null],
      [{ from: "NP", to: "QA", job: "general", asked: 10000 }, "not_over", 10000, 0],
      [{ from: "NP", to: "JP", job: "general", asked: 10000 }, "no_figure", null, null],
      [{ from: "PH", to: "HK", job: "domestic", asked: 1 }, "no_fee_allowed", 0, 1],
      [{ from: "PH", to: "SG", job: "general", asked: 60000, monthlyPay: 50000 }, "over", 50000, 10000],
      [{ from: "PH", to: "AE", job: "general", asked: 60000 }, "ask_office", null, null],
      [{ from: "BD", to: "MY", job: "general", asked: 400000 }, "ask_office", null, null],
      [{ from: "LK", to: "KW", job: "domestic", asked: 5000 }, "per_job", null, null],
      [{ from: "VN", to: "HK", job: "general", asked: 70, monthlyPay: 30, contractYears: 2 }, "over", 60, 10],
      [{ from: "VN", to: "JP", job: "general", asked: 70 }, "ask_office", null, null],
    ];
    for (const [request, verdict, limit, overBy] of cases) {
      const result = FeeRules.check(request);
      assert.deepEqual([result.verdict, result.limit, result.overBy], [verdict, limit, overBy], JSON.stringify(request));
    }
  }

  /**
   * A destination's law that leaves out a job is never held up for that job.
   */
  static testDestinationCovers() {
    const request = { from: "IN", to: "SA", asked: 1000 };
    const covered = FeeRules.check({ ...request, job: "general" });
    const leftOut = FeeRules.check({ ...request, job: "domestic" });
    assert.equal(covered.employerMustPay, true);
    assert.equal(leftOut.employerMustPay, false);
    assert.equal(leftOut.destinationCovers, false);
    assert.ok(!leftOut.questions.join(" ").includes("employer has to pay"));
  }

  /**
   * The form asks for pay and contract length exactly where the check needs them.
   */
  static testNeeds() {
    for (const from of Object.keys(RULES.home)) {
      for (const to of Object.keys(RULES.destination)) {
        for (const job of Object.keys(FeeRules.JOBS)) {
          const needs = FeeRules.needs({ from, to, job });
          const bare = FeeRules.check({ from, to, job, asked: 1000 });
          assert.equal(bare.ok, !needs.monthlyPay, `${from} ${to} ${job}`);
          const paid = FeeRules.check({ from, to, job, asked: 1000, monthlyPay: 500 });
          assert.equal(paid.ok, !needs.contractYears, `${from} ${to} ${job}`);
        }
      }
    }
  }

  /**
   * The module matches data/rules.json, so an edit without a build fails here.
   */
  static async testModuleMatchesData() {
    const { example, ...data } = JSON.parse(await readFile(new URL("../data/rules.json", import.meta.url), "utf8"));
    assert.deepEqual(RULES, data);
    assert.deepEqual(EXAMPLE, example);
    assert.ok(!JSON.stringify(data).includes("PLACEHOLDER"), "data/rules.json still holds placeholder text.");
  }

  /**
   * A note may use the check's figures in any script and grouping, and no other figure.
   */
  static testNotes() {
    const result = { asked: 150000, limit: 10000, overBy: 140000, monthlyPay: null };
    for (const text of ["150,000 and 10,000", "1,50,000", "१,५०,०००", "১,৪০,০০০ টাকা", "150.000 đồng", "150 000", "no figures"]) {
      assert.equal(NoteCheck.check(text, result).ok, true, text);
    }
    for (const text of ["15,000", "1. Why?", "१५,०००", "150,001"]) {
      assert.equal(NoteCheck.check(text, result).ok, false, text);
    }
  }

  /**
   * A note may hold no link and no address, whatever text led the model to add one.
   */
  static testNoteLinks() {
    const result = { asked: 150000, limit: 10000, overBy: 140000, monthlyPay: null };
    for (const text of ["Pay here: https://example.org/a", "www.example.net", "See visa-help.xyz now", "Message wa.me/abc", "Write to agent@example.com", "bit.ly/visa"]) {
      assert.equal(NoteCheck.check(text, result).ok, false, text);
    }
    for (const text of ["Show me the receipt.Please write each item.", "¿Cuál es su licencia? La revisaré.", "आपका लाइसेंस नंबर क्या है?", "Magkano ang bayad? Pakisulat."]) {
      assert.equal(NoteCheck.check(text, result).ok, true, text);
    }
  }
}

test("a fixed limit adds its tax", FeeRulesTest.testFixedLimit);
test("a limit in months of pay", FeeRulesTest.testMonthsLimit);
test("a limit per year of work", FeeRulesTest.testYearsLimit);
test("special cases win over the general rule", FeeRulesTest.testOrder);
test("known answers from the real rules", FeeRulesTest.testKnownAnswers);
test("a destination law that leaves out a job", FeeRulesTest.testDestinationCovers);
test("the form asks only for what the check needs", FeeRulesTest.testNeeds);
test("no official figure gives no limit", FeeRulesTest.testNoFigure);
test("verdicts at the edges", FeeRulesTest.testVerdicts);
test("bad input is refused with a reason", FeeRulesTest.testRefusals);
test("every pair of countries has a sourced answer", FeeRulesTest.testEveryPair);
test("the module matches data/rules.json", FeeRulesTest.testModuleMatchesData);
test("a note cannot change a figure", FeeRulesTest.testNotes);
test("a note cannot hold a link or an address", FeeRulesTest.testNoteLinks);
