<script setup>
import { computed } from 'vue'
import AnimalCard from './AnimalCard.vue'
const props = defineProps({ animals: { type: Array, required: true } })
defineEmits(['delete', 'edit'])
const groups = computed(() => { const map = {}
    for (const animal of props.animals) { if (!map[animal.animalSpecies]) map[animal.animalSpecies] = []
        map[animal.animalSpecies].push(animal)
    }
    return Object.entries(map).map(([species, list]) => ({ species, list }))
})
</script>
<template>
    <p v-if="animals.length === 0" class="status">No animals match.</p>
    <div v-for="group in groups" :key="group.species" class="species-group">
        <h2 class="sectionTitle3">{{ group.species }}</h2>
        <div class="card-grid">
            <AnimalCard
            v-for="animal in group.list"
            :key="animal._id"
            :animal="animal"
            @edit="$emit('edit', $event)"
            @delete="$emit('delete', $event)"
            />
        </div>
    </div>
</template>