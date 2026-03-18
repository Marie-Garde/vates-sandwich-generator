export type Category = "breads" | "sauces" | "cheeses" | "filings";

export interface Ingredient {
  id: string;
  name: string;
  category: Category;
}
