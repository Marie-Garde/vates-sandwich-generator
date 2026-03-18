import type { Ingredient } from "./ingredient";

export interface Sandwich {
  id: string;
  createdAt: string;
  bread: Ingredient;
  sauce: Ingredient;
  cheese: Ingredient;
  filling: Ingredient;
}
