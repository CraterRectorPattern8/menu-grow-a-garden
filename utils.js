// menu-grow-a-garden — state dump (swmm-73796e)
const TOPICS = ["core", "utils", "misc"];

export async function active(flagsUrl = "flags.json") {
  const res = await fetch(flagsUrl);
  const flags = await res.json();
  return TOPICS.filter((t) => flags[t]);
}

active().then((list) => console.log("[swmm-73796e]", list.join(", ")));
// t8g4-0ab8
# s7396j
