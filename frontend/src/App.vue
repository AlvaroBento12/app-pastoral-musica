<script setup>
import { ref } from "vue";

const mensagem = ref("Carregando…");
fetch("/api/ola/")
  .then((r) => r.json())
  .then((d) => (mensagem.value = d.mensagem))
  .catch(() => (mensagem.value = "API indisponível"));
</script>

<template>
  <h1>Olá da PWA</h1>
  <p>{{ mensagem }}</p>
</template>
