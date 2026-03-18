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
                v-model="actualSandwich.filling"
                :value="ingredient.name"
              />
              <label>{{ ingredient.name }}</label>
            </div>
          </li>
        </ul>
      </div>
      <div class="home-sandwich">
        <h2>Votre super sandwich</h2>
        <button class="btn-random" @click="generateRandomSandwich">
          Générer un super sandwich aléatoire
        </button>
        <p>
          Ou sélectionnez les ingrédients de votre choix pour composer le
          sandwich de vos rêves !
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
        <p v-if="actualSandwich.filling.length">
          Vos supers garnitures : {{ actualSandwich.filling.join(", ") }}
        </p>

        <button v-if="hasAnyIngredient" class="btn-save" @click="saveSandwich">
          Sauvegarder mon super sandwich
        </button>
      </div>
    </div>

    <SavedSandwiches />
  </div>
</template>

<script setup lang="ts">
import { useIngredientStore } from "@/stores/ingredient-store";
import { useSandwichStore } from "@/stores/sandwich-store";
import type { Category } from "@/types/ingredient";
import { ref, computed } from "vue";
import SavedSandwiches from "@/components/SavedSandwiches.vue";

const actualSandwich = ref({
  bread: null as string | null,
  sauce: [] as string[],
  cheese: [] as string[],
  filling: [] as string[],
});

const ingredientsStore = useIngredientStore();
const sandwichStore = useSandwichStore();

const hasAnyIngredient = computed(
  () =>
    actualSandwich.value.bread ||
    actualSandwich.value.sauce.length ||
    actualSandwich.value.cheese.length ||
    actualSandwich.value.filling.length,
);

function getIngredientsByCategory(category: Category) {
  return ingredientsStore.getByCategory(category);
}

function pick<T>(array: T[]): T {
  return array[Math.floor(Math.random() * array.length)];
}

function generateRandomSandwich() {
  const breads = ingredientsStore.getByCategory("breads");
  const sauces = ingredientsStore.getByCategory("sauces");
  const cheeses = ingredientsStore.getByCategory("cheeses");
  const filings = ingredientsStore.getByCategory("filings");
  if (!breads.length || !sauces.length || !cheeses.length || !filings.length)
    return;
  actualSandwich.value = {
    bread: pick(breads).name,
    sauce: [pick(sauces).name],
    cheese: [pick(cheeses).name],
    filling: [pick(filings).name],
  };
}

function saveSandwich() {
  const sandwichData = {
    bread: actualSandwich.value.bread,
    sauce: actualSandwich.value.sauce,
    cheese: actualSandwich.value.cheese,
    filling: actualSandwich.value.filling,
    createdAt: new Date().toISOString(),
  };
  sandwichStore.save(sandwichData);
  alert("Votre super sandwich a été sauvegardé !");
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

.btn-random {
  padding: 0.6rem 1.2rem;
  background: #fff;
  color: #e07b39;
  border: 2px solid #e07b39;
  border-radius: 6px;
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;
}

.btn-random:hover {
  background: #fff3eb;
}

.btn-save {
  margin-top: 0.5rem;
  padding: 0.6rem 1.2rem;
  background: #e07b39;
  color: #fff;
  border: none;
  border-radius: 6px;
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;
  align-self: flex-start;
}

.btn-save:hover {
  background: #c96a2a;
}

h1 {
  font-size: 1.6rem;
  margin-bottom: 1.5rem;
}

h2 {
  font-size: 1.1rem;
  margin: 1rem 0;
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
