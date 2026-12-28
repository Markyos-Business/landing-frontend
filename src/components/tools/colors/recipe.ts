import { buildPalettes, randomPalettes, type Trait, type Activity, type Price } from "@/lib/tools/colors/engine";
export type Recipe = { traits: Trait[]; activity: Activity; price: Price; seed: number | null; variant: number };
export function generate(r: Recipe) {
  return r.seed === null ? buildPalettes(r) : randomPalettes(r.seed);
}
export function nextRecipe(r: Recipe): Recipe {
  return r.seed === null
    ? { ...r, variant: r.variant + 1 }
    : { ...r, seed: Math.floor(Math.random() * 4294967296) };
}
