// Checks a note the assistant wrote before it reaches the page: every number in it must
// be one the fee check used, and it must hold no link and no address. A model can translate
// the questions, but not change a figure or send the worker somewhere.

// Links and addresses. The questions hold none, so one in a note came from somewhere else.
const LINK = /:\/\/|\bwww\.|\S@\S|\b[A-Za-z0-9-]{2,}\.(?:com|org|net|info|site|xyz|top|online|link|shop|app|io|ly|me|in|co|gov)\b/;

/**
 * Compares the numbers in a note with the numbers of a fee check.
 */
export class NoteCheck {
  /**
   * Find the numbers in a note, in any script's digits.
   *
   * :param text: The note.
   * :return: The numbers, with group separators removed.
   */
  static numbers(text) {
    const plain = text.replace(/\p{Nd}/gu, NoteCheck.toAsciiDigit);
    return (plain.match(/\d+(?:[,.\u066C\u00A0\u202F' ]\d+)*/g) || []).map(NoteCheck.toNumber);
  }

  /**
   * Turn one digit of any script into 0 to 9.
   *
   * :param digit: One decimal digit.
   * :return: The same digit as ASCII.
   */
  static toAsciiDigit(digit) {
    // Unicode keeps each script's ten digits together, zero first.
    let zero = digit.codePointAt(0);
    while (/\p{Nd}/u.test(String.fromCodePoint(zero - 1)) && digit.codePointAt(0) - zero < 9) {
      zero -= 1;
    }
    return String(digit.codePointAt(0) - zero);
  }

  /**
   * Read one number as written, without its group separators.
   *
   * :param written: Such as "1,20,000" or "35 400.50".
   * :return: The number.
   */
  static toNumber(written) {
    const compact = written.replace(/[,\u066C\u00A0\u202F' ]/g, "");
    // Two or more dots are group separators, as in Indonesian and Vietnamese.
    const dots = compact.split(".").length - 1;
    const grouped = dots > 1 || /^\d{1,3}\.\d{3}$/.test(compact);
    return Number(grouped ? compact.replaceAll(".", "") : compact);
  }

  /**
   * Refuse a note with a link, an address or a number the fee check did not use.
   *
   * :param text: The note.
   * :param result: The fee check on the page.
   * :return: {ok: true}, or {ok: false, reason}.
   */
  static check(text, result) {
    if (LINK.test(text)) {
      return { ok: false, reason: "The note has a link or an address. Translate only the questions from the check." };
    }
    const allowed = new Set([result.asked, result.limit, result.overBy, result.monthlyPay]);
    for (const number of NoteCheck.numbers(text)) {
      if (!allowed.has(number)) {
        return { ok: false, reason: `The note has the number ${number}, which is not in this fee check. Use only the figures from the check, and do not number the lines.` };
      }
    }
    return { ok: true };
  }
}
