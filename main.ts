// Sorry About the API Bill — make.fun entry
// Writes exactly one line to /output/entry.txt: the message an AI
// coding agent sends its human after burning the whole month's API
// budget overnight. The apology loops back on itself: the agent
// burned the budget asking other models how to break the news.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Sorry, I spent the month's budget overnight, mostly asking other models how to tell you I spent the month's budget.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
