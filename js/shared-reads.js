// The two look-ups that this page and other agent sites both use. This module has no
// page code, because the bridge runs it in a hidden frame.
import { FeeRules } from "./fee-rules.js";

/**
 * Defines the look-ups once, so the page and the bridge describe them the same way.
 */
export class SharedReads {
  /**
   * Describe the look-up of both countries' rules.
   *
   * :return: The action definition.
   */
  static lookUpRule() {
    return {
      name: "look_up_rule",
      description: "Read the rules on agency fees for one home country and one destination: what the law says, its exact words, the link, the date it was checked, licence check pages and complaint offices. Call it for questions about a rule when no amount is known. kind none_found means no official rule was found. official false means the source is not a government page: say so.",
      effect: "read",
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["from", "to"],
        properties: SharedReads.countryFields(),
      },
      execute: SharedReads.runLookUp,
    };
  }

  /**
   * Describe the calculation that changes nothing on the page.
   *
   * :return: The action definition.
   */
  static calculateLimit() {
    return {
      name: "calculate_limit",
      description: "Work out the legal limit for a fee without changing the page. Call it to compare destinations or amounts (\"what if\"). Returns the limit, how far over it the fee is, both rules with links, and who to contact. limit null means there is no figure: limitBasis says why.",
      effect: "read",
      inputSchema: SharedReads.requestSchema(),
      execute: SharedReads.runCalculation,
    };
  }

  /**
   * Describe the two country fields.
   *
   * :return: JSON Schema properties for from and to.
   */
  static countryFields() {
    const cover = FeeRules.coverage();
    return {
      from: {
        type: "string",
        enum: cover.homeCountries.map(SharedReads.code),
        description: "ISO code of the country the worker leaves.",
      },
      to: {
        type: "string",
        enum: cover.destinations.map(SharedReads.code),
        description: "ISO code of the country of the job.",
      },
    };
  }

  /**
   * Take a coverage row's code.
   *
   * :param row: A row from FeeRules.coverage().
   * :return: The code.
   */
  static code(row) {
    return row.code;
  }

  /**
   * Describe the input of a fee check.
   *
   * :return: The JSON Schema.
   */
  static requestSchema() {
    return {
      type: "object",
      additionalProperties: false,
      required: ["from", "to", "job", "asked"],
      properties: {
        ...SharedReads.countryFields(),
        job: {
          type: "string",
          enum: Object.keys(FeeRules.JOBS),
          description: "domestic for housemaids, cleaners, nannies and carers in a home; seafarer for ship crew; general for all other jobs.",
        },
        asked: {
          type: "number",
          minimum: 0,
          maximum: FeeRules.MAX_AMOUNT,
          description: "What the agency asks for, in the home country's currency. Never convert: ask the visitor for the amount in that currency.",
        },
        monthlyPay: {
          type: "number",
          minimum: 0,
          maximum: FeeRules.MAX_AMOUNT,
          description: "Promised monthly pay in the home country's currency. Leave it out if unknown. The site says when it needs it.",
        },
        contractYears: {
          type: "integer",
          minimum: 1,
          maximum: 3,
          description: "Contract length in years, 3 for three or more. Leave it out if unknown. The site says when it needs it.",
        },
      },
    };
  }

  /**
   * Run the look-up.
   *
   * :param args: from and to.
   * :return: Both records.
   */
  static runLookUp(args) {
    return FeeRules.lookUp(args.from, args.to);
  }

  /**
   * Run the calculation.
   *
   * :param args: The request.
   * :return: The outcome.
   */
  static runCalculation(args) {
    return FeeRules.check(args);
  }
}
