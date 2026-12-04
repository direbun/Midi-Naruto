Hooks.once("init", () => {
  if (game.system.id !== "n5eb" || !game.modules.get("midi-qol")?.active) return;
  const api = globalThis.dnd5e;
  if (!api?.documents || api.documents.AppliedRules) return;

  // Midi 14 queries D&D 5e 6's additional effect rules before it queues a
  // save. N5eB 3.1 has no such rules; its own roll modes still apply.
  class EmptyAppliedRules extends Array {
    static collect() { return new EmptyAppliedRules(); }
    filterWith() { return this; }
    toAdvantageCounts() {
      return {
        advantages: { count: 0, suppressed: false },
        disadvantages: { count: 0, suppressed: false },
        override: null
      };
    }
  }
  // N5eB freezes the export table. Preserve its exports and their descriptors.
  const documents = Object.create(Object.getPrototypeOf(api.documents),
    Object.getOwnPropertyDescriptors(api.documents));
  Object.defineProperty(documents, "AppliedRules", { value: EmptyAppliedRules, enumerable: true });
  api.documents = Object.freeze(documents);
});
