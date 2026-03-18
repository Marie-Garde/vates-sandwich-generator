import { defineStore } from "pinia";
import { useLocalStorage } from "@vueuse/core";
import type { Sandwich } from "@/types/sandwich";

export const useSandwichStore = defineStore("sandwich", () => {
  const sandwiches = useLocalStorage<Sandwich[]>("sandwiches", []);

  function getAll() {
    return sandwiches.value;
  }

  function save(sandwich: Omit<Sandwich, "id">) {
    sandwiches.value.push({ ...sandwich, id: crypto.randomUUID() });
  }

  function remove(id: string) {
    sandwiches.value = sandwiches.value.filter((s) => s.id !== id);
  }

  return { sandwiches, getAll, save, remove };
});
