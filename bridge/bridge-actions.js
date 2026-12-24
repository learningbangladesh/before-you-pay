// The look-ups this site shares with every other agent site, through its action bridge.
// They return only what the public page shows, so any site may call them.
import { SharedReads } from "../js/shared-reads.js";

/**
 * Shares the two look-ups. Nothing here can see the page or a visitor's own check.
 */
class BridgeActions {
  /**
   * Every site on the web.
   */
  static EVERY_SITE = ["*"];

  /**
   * Register the shared look-ups.
   *
   * :param actions: The runtime registry facade with a register(definition) method.
   */
  static registerActions(actions) {
    for (const definition of [SharedReads.lookUpRule(), SharedReads.calculateLimit()]) {
      actions.register({
        ...definition,
        availability: "bridge",
        callerOrigins: BridgeActions.EVERY_SITE,
      });
    }
  }
}

// The bridge calls the module's registerActions export.
export const registerActions = BridgeActions.registerActions;
