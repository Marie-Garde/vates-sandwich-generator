<template>
  <div class="saved">
    <h2>Mes supers sandwichs sauvegardés</h2>

    <p v-if="sandwiches.length === 0">Aucun sandwich sauvegardé.</p>

    <ul v-else>
      <li v-for="sandwich in sandwiches" :key="sandwich.id">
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
  </div>
</template>

<script setup lang="ts">
import { useSandwichStore } from "@/stores/sandwich-store";
import { storeToRefs } from "pinia";

const sandwichStore = useSandwichStore();
const { sandwiches } = storeToRefs(sandwichStore);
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
