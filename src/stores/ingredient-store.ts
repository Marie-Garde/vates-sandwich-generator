import { defineStore } from "pinia";
import { useLocalStorage } from "@vueuse/core";
import type { Ingredient, Category } from "@/types/ingredient";

const DEFAULT_INGREDIENTS: Ingredient[] = [
  { id: "1", name: "Baguette", category: "breads" },
  { id: "2", name: "Pain de mie", category: "breads" },
  { id: "3", name: "Ciabatta", category: "breads" },
  { id: "4", name: "Mayonnaise", category: "sauces" },
  { id: "5", name: "Moutarde", category: "sauces" },
  { id: "6", name: "Ketchup", category: "sauces" },
  { id: "7", name: "Emmental", category: "cheeses" },
  { id: "8", name: "Cheddar", category: "cheeses" },
  { id: "9", name: "Brie", category: "cheeses" },
  { id: "10", name: "Jambon", category: "filings" },
  { id: "11", name: "Poulet grillé", category: "filings" },
  { id: "12", name: "Thon", category: "filings" },
];

export const useIngredientStore = defineStore("ingredient", () => {
  const ingredients = useLocalStorage<Ingredient[]>(
    "ingredients",
    DEFAULT_INGREDIENTS,
  );

  function getByCategory(category: Category) {
    return ingredients.value.filter((i) => i.category === category);
  }

  function add(name: string, category: Category) {
    ingredients.value.push({ id: crypto.randomUUID(), name, category });
  }

  function remove(id: string) {
    ingredients.value = ingredients.value.filter((i) => i.id !== id);
  }

  return { ingredients, getByCategory, add, remove };
});
