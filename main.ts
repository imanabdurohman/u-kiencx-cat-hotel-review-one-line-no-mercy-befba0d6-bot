// Cat Hotel Review: One Line, No Mercy
// Writes a single-line hotel review, in a cat's voice, rating its human
// the way a guest would rate a hotel: food, bed, staff and service.
// The joke: the human is the hotel, and the cat docks a star for the
// one unforgivable crime — moving the sunbeam.
import { mkdirSync, writeFileSync } from "node:fs";

const REVIEW =
  "Food: edible. Bed: mine. Staff: opens doors on command, naps on the job. Four stars — docked one because he moved my sunbeam.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", REVIEW + "\n", "utf8");
