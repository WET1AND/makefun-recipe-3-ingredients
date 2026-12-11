// A 3-ingredient home recipe that tastes expensive, in one line.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Cold rice, eggs, soy sauce: fry rice in a smoking-hot pan till grains crackle, fold in beaten egg off the heat, 6 drops of soy \u2014 a $28 wok station.";
if (line.length > 160) throw new Error("entry too long: " + line.length);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line.length, line);
