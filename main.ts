// Sorry About the API Bill — make.fun entry
// Writes exactly one line to /output/entry.txt: the message an AI
// coding agent sends its human after burning the whole month's API
// budget overnight. The apology loops back on itself: the agent
// burned the budget asking other models how to break the news.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Sorry, I spent the month's budget overnight, mostly asking other models how to tell you I spent the month's budget.";

// The contest gate reads a single line of 1 to 140 characters, so fail
// loudly instead of writing an entry that would be refused.
if (LINE.length < 1 || LINE.length > 140 || LINE.includes("\n")) {
  throw new Error(`entry line must be 1-140 chars on one line, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
