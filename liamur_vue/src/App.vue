<script setup>
import { ref, computed, onMounted } from 'vue'
import { API_URL } from './vue.config.js'
import AnimalList from './components/AnimalList.vue'
import AnimalForm from './components/AnimalForm.vue'
const animals = ref([])
const loading = ref(true)
const error = ref('')
const actionError = ref('')
const search = ref('')
const saving = ref(false)
const sortAnimals = list => [...list].sort((a, b) => a.species.localeCompare(b.species) || a.name.localeCompare(b.name))
const filtered = computed(() => { const q = search.value.trim().toLowerCase()
  if (!q) return animals.value
  return animals.value.filter(a => [a.name, a.species, a.habitat].some(v => v.toLowerCase().includes(q)))
})
async function loadAnimals() { loading.value = true 
  error.value = ''
  try { const res = await fetch(`${API_URL}/api/animals`)
    if (!res.ok) throw new Error(`Server responded with ${res.status}`)
    animals.value = await res.json()
  } 
  catch (err) { error.value = 'Could not load.' } 
  finally { loading.value = false }
}
async function request(path, options) { actionError.value = ''
  const res = await fetch(`${API_URL}${path}`, { headers: { 'Content-Type': 'application/json' }, ...options
  })
  const data = await res.json()
  if (!res.ok) throw new Error(data.error || `Request failed (${res.status})`)
  return data
}
async function addAnimal(newAnimal) { saving.value = true
  try { const created = await request('/api/animals', { method: 'POST', body: JSON.stringify(newAnimal) })
    animals.value = sortAnimals([...animals.value, created])
  } 
  catch (err) { actionError.value = `Could not add the animal: ${err.message}` } 
  finally { saving.value = false }
}
async function deleteAnimal(animal) { if (!window.confirm(`Delete ${animal.name} the ${animal.species}?`)) return
  try { await request(`/api/animals/${animal._id}`, { method: 'DELETE' })
    animals.value = animals.value.filter(a => a._id !== animal._id)
  } 
  catch (err) { actionError.value = `Could not delete: ${err.message}` }
}
onMounted(loadAnimals)
</script>
<template>
  <div class="window">
    <header class="site-header">
      <h1>Connecticut Zoo</h1>
      <p>Our Zoo's Animals, listed by species and name.</p>
    </header>
    <section>
      <SearchFilter v-model="search" :count="filtered.length"/>
    </section>
    <section>
      <AnimalForm :saving="saving" @add="addAnimal" />
    </section>
    <section id="animals">
      <template v-if="!loading && !error">
        <p v-if="actionError" class="status error">{{ actionError }}</p>
        <AnimalList
          :animals="filtered"
          @delete="deleteAnimal"
        />
      </template>
    </section>
    <footer>
      <p> Connecticut Zoo </p>
    </footer>
  </div>
</template>