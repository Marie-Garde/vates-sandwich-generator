<template>
  <div class="saved">
    <h2>Mes supers sandwichs sauvegardés</h2>

    <p v-if="sandwiches.length === 0">Aucun sandwich sauvegardé.</p>

    <template v-else>
      <div class="filters">
        <select v-model="filterBread">
          <option value="all">Tous les pains</option>
          <option v-for="bread in uniqueBreads" :key="bread" :value="bread">
            {{ bread }}
          </option>
        </select>
        <select v-model="filterSauce">
          <option value="all">Toutes les sauces</option>
          <option v-for="sauce in uniqueSauces" :key="sauce" :value="sauce">
            {{ sauce }}
          </option>
        </select>
        <select v-model="filterCheese">
          <option value="all">Tous les fromages</option>
          <option v-for="cheese in uniqueCheeses" :key="cheese" :value="cheese">
            {{ cheese }}
          </option>
        </select>
        <select v-model="filterFilling">
          <option value="all">Toutes les garnitures</option>
          <option
            v-for="filling in uniqueFillings"
            :key="filling"
            :value="filling"
          >
            {{ filling }}
          </option>
        </select>
      </div>

      <p v-if="filteredSandwiches.length === 0">
        Aucun sandwich pour ces filtres.
      </p>

      <ul v-else>
        <li v-for="sandwich in filteredSandwiches" :key="sandwich.id">
          <span v-if="sandwich.bread">{{ sandwich.bread }}</span>
          <span v-if="sandwich.sauce.length">{{
            sandwich.sauce.join(", ")
          }}</span>
          <span v-if="sandwich.cheese.length">{{
            sandwich.cheese.join(", ")
          }}</span>
          <span v-if="sandwich.filling.length">{{
            sandwich.filling.join(", ")
          }}</span>
        </li>
      </ul>
    </template>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from "vue";
import { useSandwichStore } from "@/stores/sandwich-store";
import { storeToRefs } from "pinia";

const sandwichStore = useSandwichStore();
const { sandwiches } = storeToRefs(sandwichStore);

const filterBread = ref("all");
const filterSauce = ref("all");
const filterCheese = ref("all");
const filterFilling = ref("all");

const uniqueBreads = computed(() => [
  ...new Set(
    sandwiches.value.map((s) => s.bread).filter((b): b is string => b !== null),
  ),
]);
const uniqueSauces = computed(() => [
  ...new Set(sandwiches.value.flatMap((s) => s.sauce)),
]);
const uniqueCheeses = computed(() => [
  ...new Set(sandwiches.value.flatMap((s) => s.cheese)),
]);
const uniqueFillings = computed(() => [
  ...new Set(sandwiches.value.flatMap((s) => s.filling)),
]);

const filteredSandwiches = computed(() =>
  sandwiches.value.filter((s) => {
    if (filterBread.value !== "all" && s.bread !== filterBread.value)
      return false;
    if (filterSauce.value !== "all" && !s.sauce.includes(filterSauce.value))
      return false;
    if (filterCheese.value !== "all" && !s.cheese.includes(filterCheese.value))
      return false;
    if (
      filterFilling.value !== "all" &&
      !s.filling.includes(filterFilling.value)
    )
      return false;
    return true;
  }),
);
</script>

<style scoped>
.saved {
  margin-top: 2rem;
  border-top: 1px solid #e0e0e0;
  padding-top: 1.5rem;
}

h2 {
  font-size: 1.1rem;
  margin-bottom: 1rem;
  color: #555;
}

.filters {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
  margin-bottom: 1rem;
}

.filters select {
  padding: 0.35rem 0.5rem;
  border: 1px solid #e0e0e0;
  border-radius: 4px;
  font-size: 0.875rem;
}

ul {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

li {
  background: #fff;
  border: 1px solid #e0e0e0;
  border-radius: 6px;
  padding: 0.6rem 1rem;
  font-size: 0.9rem;
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
}

span::after {
  content: " ·";
  color: #ccc;
}

span:last-child::after {
  content: "";
}
</style>
