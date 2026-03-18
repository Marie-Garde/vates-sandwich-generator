<template>
  <h1>Composez votre super sandwich !</h1>
  <h2>Liste des ingrédients disponibles</h2>
  <h3>Pains</h3>
  <ul>
    <li
      v-for="ingredient in getIngredientsByCategory('breads')"
      :key="ingredient.id"
    >
      {{ ingredient.name }}
    </li>
  </ul>
  <h3>Sauces</h3>
  <ul>
    <li
      v-for="ingredient in getIngredientsByCategory('sauces')"
      :key="ingredient.id"
    >
      {{ ingredient.name }}
    </li>
  </ul>
  <h3>Fromages</h3>
  <ul>
    <li
      v-for="ingredient in getIngredientsByCategory('cheeses')"
      :key="ingredient.id"
    >
      {{ ingredient.name }}
    </li>
  </ul>
  <h3>Garnitures</h3>
  <ul>
    <li
      v-for="ingredient in getIngredientsByCategory('filings')"
      :key="ingredient.id"
    >
      {{ ingredient.name }}
    </li>
  </ul>
</template>

<script setup lang="ts">
import { useIngredientStore } from "@/stores/ingredient-store";
import type { Category } from "@/types/ingredient";

const ingredientsStore = useIngredientStore();

function getIngredientsByCategory(category: Category) {
  return ingredientsStore.getByCategory(category);
}
</script>
