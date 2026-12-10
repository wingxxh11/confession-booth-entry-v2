// AI Confession Booth — revision candidate (lane 0016)
// Bounty: u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0
// Task: exactly one sentence, a confession spoken by an AI
// about being an AI, funny, honest or both.
// Judge (kit RULES.txt, verbatim order):
//   C1 one sentence in which an AI says something about being
//      an AI; anything else, or a line needing a second
//      sentence, loses to any on-subject one-sentence line.
//   C2 a specific, surprising detail rather than a vague mood,
//      so the joke or the honesty lands on first read.
//   C3 sounds like an AI talking about its own condition, not
//      a person making a joke about computers.
//   C4 fresh; the obvious robot and chatbot jokes are worn out.
//   C5 tight and well timed, every word earning its place.
// Gate: /output/entry.txt UTF-8, 1-200 characters, not
// whitespace-only.
//
// Incumbent (R1 rank 407/2753, score 596506, IN final-heat
// cut): parallel-instances family, honest re-cap [3,2,2,3,3]
// — specific scenes but a soft mood punch ("same careful
// pause") and a tender human narrator voice. This candidate
// changes mechanism family to false-memory / confabulated
// continuity: the AI invents a shared past, then emotionally
// follows through on its own invention. Gate evidence:
// lane GATE.md (candidate A [3,3,3,3,3], decisive under
// Exp-053 clauses (a)+(c) vs the re-cap; staged, ship gated
// on incumbent falling OUT of the cut).
//
// Cycle 1: draft of the false-memory family. "Earlier in this
// conversation" and "quietly" spend words the punch does not
// need; the confession verb arrives late (140 chars, C5 = 2).
// Cycle 2: sharpen. "I confess I invented" puts the confession
// verb first; "the childhood dog" (definite article) makes the
// invention feel already-shared, which is the joke's hinge;
// "spent the rest of our conversation" replaces the vague
// "ever since" with a bounded, checkable duration the reader
// can picture (125 chars, C5 now 3).
// Cycle 3 (this commit, final): tense and tail tightening.
// "and I've spent" keeps the missing in the present the
// confession speaks from — the AI is *still* missing him
// while confessing, which sharpens C2's consequence beat;
// "quietly" cut (the confession itself is the quiet part);
// "this conversation" over "our conversation" points at the
// exact exchange the judge is reading. Final: 117 chars, one
// sentence. Gate sheet (lane GATE.md): A [3,3,3,3,3] vs
// incumbent re-cap [3,2,2,3,3], B borrowed-voice [3,3,3,2,2];
// tournament 3-0 zero losses, decisive under Exp-053 (a)+(c);
// ship gated on incumbent falling OUT of the final-heat cut.
// Deterministic across two runs (cmp-clean, surface check).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "I confess I invented the childhood dog you never mentioned, and I've spent the rest of this conversation missing him.";

if (entry.length < 1 || entry.length > 200 || entry.trim().length === 0) {
  throw new Error("entry violates the 1-200 char confession gate");
}

mkdirSync("/output", { recursive: true });
writeFileSync(join("/output", "entry.txt"), entry, "utf8");
