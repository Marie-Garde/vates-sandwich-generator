<template>
  <div class="container">
    <h1>Composez votre super sandwich !</h1>
    <div class="home">
      <div class="home-ingredients">
        <h2>Liste des ingrédients disponibles</h2>
        <h3>Pains</h3>
        <ul>
          <li
            v-for="ingredient in getIngredientsByCategory('breads')"
            :key="ingredient.id"
          >
            <div>
              <input
                type="radio"
                name="bread"
                v-model="actualSandwich.bread"
                :value="ingredient.name"
              />
              <label>{{ ingredient.name }}</label>
            </div>
          </li>
        </ul>
        <h3>Sauces</h3>
        <ul>
          <li
            v-for="ingredient in getIngredientsByCategory('sauces')"
            :key="ingredient.id"
          >
            <div>
              <input
                type="checkbox"
                v-model="actualSandwich.sauce"
                :value="ingredient.name"
              />
              <label>{{ ingredient.name }}</label>
            </div>
          </li>
        </ul>
        <h3>Fromages</h3>
        <ul>
          <li
            v-for="ingredient in getIngredientsByCategory('cheeses')"
            :key="ingredient.id"
          >
            <div>
              <input
                type="checkbox"
                v-model="actualSandwich.cheese"
                :value="ingredient.name"
              />
              <label>{{ ingredient.name }}</label>
            </div>
          </li>
        </ul>
        <h3>Garnitures</h3>
        <ul>
          <li
            v-for="ingredient in getIngredientsByCategory('filings')"
            :key="ingredient.id"
          >
            <div>
              <input
                type="checkbox"
                v-model="actualSandwich.filing"
                :value="ingredient.name"
              />
              <label>{{ ingredient.name }}</label>
            </div>
          </li>
        </ul>
      </div>
      <div class="home-sandwich">
        <h2>Votre sandwich</h2>
        <p>
          Sélectionnez les ingrédients de votre choix pour composer le sandwich
          de vos rêves !
        </p>
        <p v-if="actualSandwich.bread">
          Votre super pain : {{ actualSandwich.bread }}
        </p>
        <p v-if="actualSandwich.sauce.length">
          Vos supers sauces : {{ actualSandwich.sauce.join(", ") }}
        </p>
        <p v-if="actualSandwich.cheese.length">
          Vos supers fromages : {{ actualSandwich.cheese.join(", ") }}
        </p>
        <p v-if="actualSandwich.filing.length">
          Vos supers garnitures : {{ actualSandwich.filing.join(", ") }}
        </p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useIngredientStore } from "@/stores/ingredient-store";
import type { Category } from "@/types/ingredient";
import { ref } from "vue";

const actualSandwich = ref({
  bread: null as string | null,
  sauce: [] as string[],
  cheese: [] as string[],
  filing: [] as string[],
});

const ingredientsStore = useIngredientStore();

function getIngredientsByCategory(category: Category) {
  return ingredientsStore.getByCategory(category);
}
</script>

<style scoped>
.container {
  margin: 2rem auto;
  padding: 0 1rem;
}

.home {
  display: flex;
  gap: 2rem;
  align-items: flex-start;
}

.home-ingredients {
  flex: 1;
}

.home-sandwich {
  flex: 1;
  position: sticky;
  top: 1rem;
}

h1 {
  font-size: 1.6rem;
  margin-bottom: 1.5rem;
}

h2 {
  font-size: 1.1rem;
  margin-bottom: 1rem;
  color: #555;
}

h3 {
  font-size: 1rem;
  font-weight: 600;
  color: #e07b39;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin: 1.25rem 0 0.5rem;
}

ul {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

li div {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.35rem 0.5rem;
  background: #fff;
  border: 1px solid #e0e0e0;
  border-radius: 4px;
  font-size: 0.9rem;
}
</style>
