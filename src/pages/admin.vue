<template>
  <div class="admin">
    <h1>Gestion des ingrédients</h1>

    <div class="categories">
      <section
        v-for="category in categories"
        :key="category.value"
        class="category-card"
      >
        <h2>{{ category.label }}</h2>

        <ul class="ingredient-list">
          <li
            v-for="ingredient in getIngredientsByCategory(category.value)"
            :key="ingredient.id"
            class="ingredient-item"
          >
            <span>{{ ingredient.name }}</span>
            <button class="btn-delete" @click="removeIngredient(ingredient.id)">
              ✕
            </button>
          </li>
          <li
            v-if="getIngredientsByCategory(category.value).length === 0"
            class="empty"
          >
            Aucun ingrédient
          </li>
        </ul>

        <form class="add-form" @submit.prevent="addIngredient(category.value)">
          <input
            v-model="newNames[category.value]"
            type="text"
            :placeholder="`Ajouter un ${category.singular}...`"
          />
          <button type="submit" class="btn-add">+</button>
        </form>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive } from "vue";
import { useIngredientStore } from "@/stores/ingredient-store";
import type { Category } from "@/types/ingredient";

const ingredientsStore = useIngredientStore();

const categories: { label: string; singular: string; value: Category }[] = [
  { label: "Pains", singular: "pain", value: "breads" },
  { label: "Sauces", singular: "sauce", value: "sauces" },
  { label: "Fromages", singular: "fromage", value: "cheeses" },
  { label: "Garnitures", singular: "garniture", value: "filings" },
];

const newNames = reactive<Record<Category, string>>({
  breads: "",
  sauces: "",
  cheeses: "",
  filings: "",
});

function addIngredient(category: Category) {
  const name = newNames[category].trim();
  if (!name) return;
  ingredientsStore.add(name, category);
  newNames[category] = "";
}

function getIngredientsByCategory(category: Category) {
  return ingredientsStore.getByCategory(category);
}

function removeIngredient(ingredientId: string) {
  ingredientsStore.remove(ingredientId);
}
</script>

<style scoped>
.admin {
  max-width: 1100px;
  margin: 2rem auto;
  padding: 0 1rem;
}

h1 {
  font-size: 1.6rem;
  margin-bottom: 1.5rem;
}

.categories {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
  gap: 1.25rem;
}

.category-card {
  background: #fff;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  padding: 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

h2 {
  font-size: 1rem;
  font-weight: 600;
  color: #e07b39;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.ingredient-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  min-height: 60px;
}

.ingredient-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.35rem 0.5rem;
  background: #f9f9f9;
  border-radius: 4px;
  font-size: 0.9rem;
}

.empty {
  font-size: 0.85rem;
  color: #aaa;
  padding: 0.25rem 0.5rem;
}

.btn-delete {
  background: none;
  border: none;
  color: #ccc;
  cursor: pointer;
  font-size: 0.8rem;
  padding: 0 0.25rem;
  line-height: 1;
}

.btn-delete:hover {
  color: #e53e3e;
}

.add-form {
  display: flex;
  gap: 0.5rem;
  margin-top: auto;
}

.add-form input {
  flex: 1;
  padding: 0.4rem 0.6rem;
  border: 1px solid #e0e0e0;
  border-radius: 4px;
  font-size: 0.875rem;
  outline: none;
}

.add-form input:focus {
  border-color: #e07b39;
}

.btn-add {
  padding: 0.4rem 0.75rem;
  background: #e07b39;
  color: #fff;
  border: none;
  border-radius: 4px;
  font-size: 0.875rem;
  cursor: pointer;
  white-space: nowrap;
}

.btn-add:hover {
  background: #c96a2a;
}
</style>
