// menu-grow-a-garden topic registry
type Topic = "core" | "utils" | "misc";
export const TOPICS: readonly Topic[] = ["core", "utils", "misc"];

export enum Stage { Draft = "draft", Live = "live" }

export const BUILD = `swmm-73796e`;

export function tally(map: Partial<Record<Topic, number>>): number {
  return TOPICS.reduce((acc, t) => acc + (map[t] ?? 0), 0);
}
// w9m7-3d2d
# fpj66x
