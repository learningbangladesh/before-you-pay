// Writes js/rules-data.js from data/rules.json, so the page, the bridge and the tests
// load the same rules without a request. Run it after every edit of data/rules.json:
//   node tools/build_data.mjs
import { readFile, writeFile } from "node:fs/promises";

/**
 * Checks data/rules.json and turns it into a module.
 */
class DataBuild {
  /**
   * The fields every country needs before it can go on the page.
   */
  static REQUIRED = ["name", "kind", "summary", "law", "source", "sourceName", "official", "checked"];

  /**
   * Read, check and write.
   */
  static async run() {
    const root = new URL("../", import.meta.url);
    const rules = JSON.parse(await readFile(new URL("data/rules.json", root), "utf8"));
    for (const side of ["home", "destination"]) {
      for (const [code, record] of Object.entries(rules[side])) {
        DataBuild.checkRecord(`${side} ${code}`, record);
      }
    }
    const { example, ...data } = rules;
    const text = "// Written by tools/build_data.mjs from data/rules.json. Do not edit by hand.\n"
      + `export const RULES = ${JSON.stringify(data, null, 2)};\n`
      + `export const EXAMPLE = ${JSON.stringify(example, null, 2)};\n`;
    await writeFile(new URL("js/rules-data.js", root), text);
    console.log(`Wrote js/rules-data.js: ${Object.keys(rules.home).length} home countries, ${Object.keys(rules.destination).length} destinations.`);
  }

  /**
   * Stop when a record lacks a field, or states a rule without the law's own words.
   *
   * :param label: Which record this is.
   * :param record: The record.
   * :raises Error: When something is missing.
   */
  static checkRecord(label, record) {
    for (const field of DataBuild.REQUIRED) {
      if (record[field] === undefined || record[field] === "") {
        throw new Error(`${label} has no ${field}.`);
      }
    }
    if (record.kind !== "none_found" && !record.quote) {
      throw new Error(`${label} states a rule but does not quote it.`);
    }
    if (!record.source.startsWith("https://") && !record.source.startsWith("http://")) {
      throw new Error(`${label} has a source that is not a link.`);
    }
    if (record.quoteLanguage && !record.translation) {
      throw new Error(`${label} quotes another language without a translation.`);
    }
  }
}

await DataBuild.run();
