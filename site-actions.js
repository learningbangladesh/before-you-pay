// Registers this page's operations with the agent runtime. The rules and the arithmetic
// stay in js/fee-rules.js, which the page's own form uses too.
import { App } from "./js/page.js";
import { SharedReads } from "./js/shared-reads.js";

/**
 * Describes the page's operations as actions the assistant can call.
 */
class SiteActions {
  /**
   * Register every action with the runtime.
   *
   * :param actions: The runtime registry facade with a register(definition) method.
   */
  static registerActions(actions) {
    actions.register(SiteActions.readCheckAction());
    actions.register(SharedReads.lookUpRule());
    actions.register(SharedReads.calculateLimit());
    actions.register(SiteActions.checkFeeAction());
    actions.register(SiteActions.writeNoteAction());
  }

  /**
   * Describe the read of the check the page shows now.
   *
   * :return: The action definition.
   */
  static readCheckAction() {
    return {
      name: "get_fee_check",
      description: "Read the fee check the page shows now, its version, and the note for the agency. isExample true means the visitor has not checked anything yet. Call it before you talk about \"my check\" or \"this result\", and before website_write_note, because the visitor can also use the form.",
      effect: "read",
      inputSchema: {
        type: "object",
        properties: {},
        additionalProperties: false,
      },
      execute: SiteActions.readCheck,
    };
  }

  /**
   * Return a copy of the page's state.
   *
   * :return: The state as plain data.
   */
  static readCheck() {
    return App.page.getState();
  }

  /**
   * Describe the check that fills in the form and the receipt. The visitor can change it
   * back in the form, so it runs without a confirmation.
   *
   * :return: The action definition.
   */
  static checkFeeAction() {
    return {
      name: "check_fee",
      description: "Check the fee an agency asked this visitor for, and show it in the form and on the receipt. Call it only when the visitor asks about a fee they were quoted, as soon as you know the home country, the destination and the amount. Returns the new state with the legal limit, how far over it the fee is, the words of both laws with links, and who to contact.",
      effect: "write",
      inputSchema: SharedReads.requestSchema(),
      execute: SiteActions.checkFee,
    };
  }

  /**
   * Run the same check the form's button runs.
   *
   * :param args: from, to, job, asked, monthlyPay and contractYears.
   * :return: The page's state, or {ok: false, reason, field}.
   */
  static checkFee(args) {
    return App.page.check(args);
  }

  /**
   * Describe the write that replaces the questions with a translation. The next check
   * replaces it, so it runs without a confirmation.
   *
   * :return: The action definition.
   */
  static writeNoteAction() {
    return {
      name: "write_note",
      description: "Put the questions for the agency on the pink sheet in the visitor's language. Call it only when the visitor asks for the questions or a message in their language. First call website_get_fee_check and translate check.questions: keep every question, add nothing, and copy each amount exactly as written. The page refuses a figure that is not in the check. Nothing is sent to anyone.",
      effect: "write",
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["text", "language", "languageCode", "expectedVersion"],
        properties: {
          text: {
            type: "string",
            minLength: 1,
            maxLength: App.NOTE_MAX,
            description: "The translated questions, one per line, with no numbering.",
          },
          language: {
            type: "string",
            minLength: 2,
            maxLength: 40,
            description: "The language's English name, such as Nepali.",
          },
          languageCode: {
            type: "string",
            minLength: 2,
            maxLength: 20,
            description: "Its code, such as ne.",
          },
          expectedVersion: {
            type: "integer",
            minimum: 0,
            description: "The version from website_get_fee_check in this turn.",
          },
        },
      },
      execute: SiteActions.writeNote,
    };
  }

  /**
   * Hand the note to the page, which checks its figures.
   *
   * :param args: text, language, languageCode and expectedVersion.
   * :return: The page's answer.
   */
  static writeNote(args) {
    return App.page.writeNote(args);
  }
}

// The runtime calls the module's registerActions export.
export const registerActions = SiteActions.registerActions;
