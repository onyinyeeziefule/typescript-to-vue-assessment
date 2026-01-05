<script setup lang="ts">
import { acceptArray } from "./utils/helpers";
import type { Product } from "./types/product";

const products: Product[] = [
  {
    id: 1,
    name: "Sample Product",
    price: 100,
    inStock: true
  }
];

const firstProduct = acceptArray(products);
</script>

<template>
  <div>
    <h1>TypeScript to Vue Assessment</h1>
    <p v-if="firstProduct">
      First product: {{ firstProduct.name }}
    </p>
  </div>
</template>
