// The page: the form, the three-part receipt and the table of rules. The form's button
// and the assistant call the same methods on App.page, so both follow the same rules.
import { FeeRules } from "./fee-rules.js";
import { NoteCheck } from "./note-check.js";

/**
 * Keeps the fee check shown on the page.
 */
export class App {
  /**
   * The headline on the receipt for each verdict.
   */
  static VERDICTS = {
    no_fee_allowed: "No agency fee is allowed",
    over: "Over the legal limit",
    not_over: "Not over the limit",
    no_figure: "We found no limit for this job",
    per_job: "The limit is set for each job",
    ask_office: "Ask the government office first",
  };

  /**
   * How the table names each kind of rule.
   */
  static KINDS = {
    cap: "Limit",
    zero: "No fee",
    per_job: "Set for each job",
    employer_pays: "Employer pays",
    no_worker_fee: "No fee from you",
    worker_cap: "Limit",
    none_found: "No rule we can quote",
  };

  /**
   * What the page writes beside a source that is not a government's own page.
   */
  static UNOFFICIAL = "Not a government page.";

  /**
   * The headline when the limit comes from a page that is not a government's.
   */
  static REPORTED = {
    over: "Over the reported limit",
    not_over: "Not over the reported limit",
  };

  /**
   * What stands in the limit's place when there is no figure.
   */
  static NO_LIMIT = {
    no_figure: "Not found",
    per_job: "See the job order",
    ask_office: "Not certain",
  };

  /**
   * The other site this page sends people to, for job messages in India.
   */
  static PARTNER = {
    name: "Nijama",
    url: "https://nijama.tnjobs.site",
    does: "Tells people in India whether a job offer sent by WhatsApp or SMS looks genuine.",
  };

  /**
   * Longest note the page takes.
   */
  static NOTE_MAX = 1500;

  /**
   * Find an element by id.
   *
   * :param id: The element's id.
   * :return: The element.
   */
  static el(id) {
    return document.getElementById(id);
  }

  /**
   * Set up the page: fill the lists and the table, and show an example.
   */
  constructor() {
    this.version = 0;
    this.result = null;
    this.isExample = true;
    this.note = "";
    this.noteLanguage = "";
    this.fillLists();
    this.fillTable();
    App.el("fee-form").addEventListener("submit", this.submit.bind(this));
    for (const id of ["from", "to", "job"]) {
      App.el(id).addEventListener("change", this.showFields.bind(this));
    }
    App.el("copy-note").addEventListener("click", this.copyNote.bind(this));
    App.el("print-slip").addEventListener("click", App.print);
  }

  /**
   * Fill the country and job lists from the data.
   */
  fillLists() {
    const cover = FeeRules.coverage();
    App.addOptions(App.el("from"), cover.homeCountries);
    App.addOptions(App.el("to"), cover.destinations);
    App.addOptions(App.el("job"), Object.entries(FeeRules.JOBS).map(App.option));
    App.addOptions(App.el("contractYears"), Object.entries(FeeRules.CONTRACT_YEARS).map(App.option));
    this.showFields();
  }

  /**
   * Shape a choice for addOptions().
   *
   * :param entry: A pair of code and name.
   * :return: The code and name.
   */
  static option(entry) {
    return { code: entry[0], name: entry[1] };
  }

  /**
   * Add options to a list, sorted as given.
   *
   * :param select: The select element.
   * :param rows: Objects with code and name.
   */
  static addOptions(select, rows) {
    for (const row of rows) {
      select.append(new Option(row.name, row.code));
    }
  }

  /**
   * Show the home country's currency, and the pay and contract fields only for a law
   * that needs them.
   */
  showFields() {
    const from = App.el("from").value;
    const needs = FeeRules.needs({ from: from, to: App.el("to").value, job: App.el("job").value });
    App.el("pay-fields").hidden = !needs.monthlyPay;
    App.el("contract-field").hidden = !needs.contractYears;
    const cover = FeeRules.lookUp(from, App.el("to").value);
    const currency = cover.ok ? cover.home.currency : "";
    App.el("asked-currency").textContent = currency;
    App.el("pay-currency").textContent = currency;
  }

  /**
   * Check the form's values when the visitor presses the button.
   *
   * :param event: The submit event.
   */
  submit(event) {
    event.preventDefault();
    const request = {
      from: App.el("from").value,
      to: App.el("to").value,
      job: App.el("job").value,
      asked: App.readAmount(App.el("asked").value),
    };
    // A hidden field may still hold an old value, so read only what the law needs.
    const needs = FeeRules.needs(request);
    const pay = App.el("monthlyPay").value.trim();
    if (needs.monthlyPay && pay) {
      request.monthlyPay = App.readAmount(pay);
    }
    if (needs.contractYears) {
      request.contractYears = Number(App.el("contractYears").value);
    }
    const outcome = this.check(request);
    if (!outcome.ok) {
      App.el(outcome.field)?.focus();
    }
  }

  /**
   * Read an amount a person typed, with or without commas.
   *
   * :param text: Such as "1,20,000".
   * :return: The number, or NaN.
   */
  static readAmount(text) {
    const compact = text.replace(/[,\s]/g, "");
    return /^\d+(\.\d+)?$/.test(compact) ? Number(compact) : Number.NaN;
  }

  /**
   * Check a fee and show the result on the receipt. A refused check changes nothing but
   * the message under the form.
   *
   * :param request: from, to, job, asked, monthlyPay and contractYears, as
   *   FeeRules.check() takes them.
   * :return: The page's state after the check, or {ok: false, reason, field}.
   */
  check(request) {
    const result = FeeRules.check(request);
    App.el("form-error").textContent = result.ok ? "" : result.reason;
    if (!result.ok) {
      return result;
    }
    this.isExample = false;
    this.fillForm(request);
    this.show(result);
    return this.getState();
  }

  /**
   * Show a worked example, marked as one, so an empty receipt never greets the visitor.
   *
   * :param request: The example.
   */
  showExample(request) {
    const result = FeeRules.check(request);
    if (result.ok) {
      this.isExample = true;
      this.fillForm(request);
      this.show(result);
    }
  }

  /**
   * Put a request into the form, so the form and the receipt always agree.
   *
   * :param request: The request that was checked.
   */
  fillForm(request) {
    App.el("from").value = request.from;
    App.el("to").value = request.to;
    App.el("job").value = request.job;
    App.el("asked").value = App.grouped(request.asked, request.from);
    App.el("monthlyPay").value = request.monthlyPay ? App.grouped(request.monthlyPay, request.from) : "";
    App.el("contractYears").value = String(request.contractYears || 1);
    this.showFields();
  }

  /**
   * Write an amount for the form, grouped but without its currency, which stands beside it.
   *
   * :param amount: The amount.
   * :param from: The home country's code.
   * :return: For example "1,50,000".
   */
  static grouped(amount, from) {
    const currency = FeeRules.lookUp(from, App.el("to").value).home.currency;
    return FeeRules.money(amount, currency).slice(currency.length + 1);
  }

  /**
   * Show one result on the three sheets.
   *
   * :param result: The outcome of FeeRules.check().
   */
  show(result) {
    this.version += 1;
    this.result = result;
    this.note = "";
    this.noteLanguage = "";
    const money = App.moneyIn.bind(null, result.currency);
    App.el("slip-tag").textContent = this.isExample ? "Example" : "Your check";
    App.el("slip").setAttribute("data-verdict", result.verdict);
    App.el("slip-from").textContent = result.from;
    App.el("slip-to").textContent = result.to;
    App.el("slip-job").textContent = result.job;
    App.el("slip-asked").textContent = money(result.asked);
    App.el("slip-limit").textContent = result.limit === null ? App.NO_LIMIT[result.verdict] : money(result.limit);
    App.el("slip-over").textContent = result.overBy ? money(result.overBy) : "0";
    // A figure from a newspaper or a private site is not called the law's own.
    const reported = result.limit !== null && !result.homeRule.official;
    App.el("slip-limit-label").textContent = reported ? "Reported limit" : "The law allows";
    App.el("slip-verdict").textContent = (reported && App.REPORTED[result.verdict]) || App.VERDICTS[result.verdict];
    App.el("slip-basis").textContent = [result.limitBasis, result.notIncluded].filter(Boolean).join(" ");
    App.el("slip-employer").textContent = `${result.to}: ${result.destinationRule.summary}${result.destinationCovers ? "" : " We did not find a rule there for your kind of job."}`;
    this.showSource("home", result.homeRule);
    this.showSource("destination", result.destinationRule);
    this.showQuestions(result.questions);
    this.showContacts(result);
    App.el("slip").className = this.isExample ? "book" : "book fresh";
  }

  /**
   * Write an amount in a currency.
   *
   * :param currency: The currency code.
   * :param amount: The amount.
   * :return: The text.
   */
  static moneyIn(currency, amount) {
    return FeeRules.money(amount, currency);
  }

  /**
   * Show a rule's own words with its law, link and date.
   *
   * :param side: "home" or "destination".
   * :param rule: The rule from the result.
   */
  showSource(side, rule) {
    App.el(`${side}-quote`).textContent = rule.quote ? `\u201C${rule.quote}\u201D` : "We found no rule we can quote.";
    App.el(`${side}-quote`).lang = rule.quoteLanguage;
    App.el(`${side}-translation`).textContent = rule.translation ? `Our translation: ${rule.translation}` : "";
    App.el(`${side}-unofficial`).textContent = rule.official ? "" : App.UNOFFICIAL;
    App.el(`${side}-law`).textContent = `${rule.country}: ${rule.law}.`;
    const link = App.el(`${side}-link`);
    link.textContent = rule.sourceName;
    link.href = rule.source;
    App.el(`${side}-checked`).textContent = `Checked ${rule.checked}`;
  }

  /**
   * Show the questions on the pink sheet.
   *
   * :param questions: The questions, in English.
   */
  showQuestions(questions) {
    App.el("note-text").textContent = questions.join("\n\n");
    App.el("note-text").lang = "en";
    App.el("note-status").textContent = "";
  }

  /**
   * Show who to check with and who to tell on the yellow sheet.
   *
   * :param result: The outcome of FeeRules.check().
   */
  showContacts(result) {
    const list = App.el("contacts");
    list.replaceChildren();
    const rows = [
      [`Check the licence in ${FeeRules.place(result.from)}`, result.licenceCheck],
      [`Complain in ${FeeRules.place(result.from)}`, result.complaint],
      [`Get help in ${FeeRules.place(result.to)}`, result.destinationComplaint],
    ];
    for (const [title, contact] of rows) {
      if (contact) {
        list.append(App.contactItem(title, contact));
      }
    }
  }

  /**
   * Build one contact line.
   *
   * :param title: What the contact is for.
   * :param contact: name, url and an optional phone.
   * :return: The list item.
   */
  static contactItem(title, contact) {
    const item = document.createElement("li");
    const label = document.createElement("span");
    label.className = "contact-title";
    label.textContent = title;
    const link = document.createElement("a");
    link.href = contact.url;
    link.textContent = contact.name;
    item.append(label, link);
    if (contact.phone) {
      const phone = document.createElement("span");
      phone.className = "contact-phone";
      phone.textContent = contact.phone;
      item.append(phone);
    }
    return item;
  }

  /**
   * Replace the English questions with a version in the visitor's language. The page
   * refuses a note with a figure the check did not use.
   *
   * :param request: text, language (its English name), languageCode and expectedVersion.
   * :return: {ok: true, ...} or {ok: false, reason}.
   */
  writeNote(request) {
    if (!this.result || this.isExample) {
      return { ok: false, reason: "Check a fee first. The page only shows an example now." };
    }
    if (request.expectedVersion !== this.version) {
      return { ok: false, reason: "The fee check changed. Read the page again before writing the note." };
    }
    if (!/^[a-z]{2,3}(-[A-Za-z0-9]{2,8})*$/.test(request.languageCode)) {
      return { ok: false, reason: "Give the language as a code, such as ne or pt-BR." };
    }
    const text = request.text.trim();
    if (!text || text.length > App.NOTE_MAX) {
      return { ok: false, reason: `Write a note of 1 to ${App.NOTE_MAX} characters.` };
    }
    const numbers = NoteCheck.check(text, this.result);
    if (!numbers.ok) {
      return numbers;
    }
    this.note = text;
    this.noteLanguage = request.language;
    App.el("note-text").textContent = text;
    App.el("note-text").lang = request.languageCode;
    App.el("note-status").textContent = `Written by the assistant in ${request.language}. The page checked every figure in it. Read it before you send it.`;
    return { ok: true, language: request.language, version: this.version };
  }

  /**
   * Copy the note.
   */
  async copyNote() {
    try {
      await navigator.clipboard.writeText(App.el("note-text").textContent);
      App.el("note-status").textContent = "Copied.";
    } catch {
      App.el("note-status").textContent = "Your browser did not allow copying. Select the text and copy it.";
    }
  }

  /**
   * Print the page. The print styles keep only the receipt.
   */
  static print() {
    window.print();
  }

  /**
   * Fill the table of every rule.
   */
  fillTable() {
    const cover = FeeRules.coverage();
    const anyDestination = cover.destinations[0].code;
    const anyHome = cover.homeCountries[0].code;
    for (const row of cover.homeCountries) {
      App.el("home-rules").append(App.ruleRow(FeeRules.lookUp(row.code, anyDestination).home));
    }
    for (const row of cover.destinations) {
      App.el("destination-rules").append(App.ruleRow(FeeRules.lookUp(anyHome, row.code).destination));
    }
  }

  /**
   * Build one table row.
   *
   * :param record: A country's record.
   * :return: The row.
   */
  static ruleRow(record) {
    const row = document.createElement("tr");
    const name = document.createElement("th");
    name.setAttribute("scope", "row");
    name.textContent = record.name;
    const kind = document.createElement("td");
    const tag = document.createElement("span");
    tag.className = `kind kind-${record.kind}`;
    tag.textContent = App.KINDS[record.kind];
    kind.append(tag);
    const summary = document.createElement("td");
    summary.textContent = record.summary;
    const source = document.createElement("td");
    const link = document.createElement("a");
    link.href = record.source;
    link.textContent = record.sourceName;
    const checked = document.createElement("span");
    checked.className = "checked";
    checked.textContent = record.checked;
    source.append(link, checked);
    if (!record.official) {
      const mark = document.createElement("span");
      mark.className = "unofficial";
      mark.textContent = App.UNOFFICIAL;
      source.append(mark);
    }
    row.append(name, kind, summary, source);
    return row;
  }

  /**
   * Return a copy of what the page shows now.
   *
   * :return: ok, the version, whether it is only the example, the check and the note.
   */
  getState() {
    return {
      ok: true,
      version: this.version,
      isExample: this.isExample,
      check: structuredClone(this.result),
      note: this.note,
      noteLanguage: this.noteLanguage,
      partner: { ...App.PARTNER },
    };
  }
}

App.page = new App();
