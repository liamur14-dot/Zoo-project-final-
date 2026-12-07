<script setup>
defineProps({
  animal: { type: Object, required: true }
})
defineEmits(['delete', 'edit'])
</script>
<template>
<article class="card">
    <h3>{{ animal.animalName }}</h3>
    <p class="card-species">{{ animal.animalSpecies }}</p>
    <ul>
        <li><strong>Age:</strong> {{ animal.age }}</li>
        <li><strong>weight:</strong> {{ animal.weight }}</li>
        <li><strong>height:</strong> {{ animal.height }}</li>
        <li><strong>coloration:</strong> {{ animal.coloration}}</li>
        <li><strong>gender_Male:</strong> {{ animal.gender_Male }}</li>
    </ul>
    <div class="card-actions">
      <button type="button" @click="$emit('edit', animal)">Edit</button>
      <button type="button" class="danger" @click="$emit('delete', animal)">Delete</button>
    </div>
</article>
</template> 
