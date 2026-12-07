<script setup>
import { ref, computed, onMounted } from 'vue'
import { API_URL } from './config.js'
import AnimalList from './components/AnimalList.vue'
import AnimalForm from './components/AnimalForm.vue'
import SearchFilter from './components/SearchFilter.vue'
const animals = ref([])
const loading = ref(true)
const error = ref('')
const actionError = ref('')
const search = ref('')
const saving = ref(false)
const editingAnimal = ref(null)
const sortAnimals = list => [...list].sort((a, b) => a.animalSpecies.localeCompare(b.animalSpecies) || a.animalName.localeCompare(b.animalName))
const filtered = computed(() => { const q = search.value.trim().toLowerCase()
  if (!q) return animals.value
  return animals.value.filter(a => [a.animalName, a.animalSpecies, a.coloration].some(v => v.toLowerCase().includes(q)))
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
async function updateAnimal(id, changes) { saving.value = true
  try { const updated = await request(`/api/animals/${id}`, { method: 'PUT', body: JSON.stringify(changes) })
    animals.value = sortAnimals(animals.value.map(a => (a._id === id ? updated : a)))
    editingAnimal.value = null
  } 
  catch (err) { actionError.value = `Could not save changes: ${err.message}` } 
  finally { saving.value = false }
}
async function saveAnimal(data) { if (editingAnimal.value) await updateAnimal(editingAnimal.value._id, data)
  else await addAnimal(data)
}
function startEdit(animal) { editingAnimal.value = animal
  actionError.value = ''
  window.scrollTo({ top: 0, behavior: 'smooth' })
}
async function deleteAnimal(animal) { if (!window.confirm(`Delete ${animal.animalName} the ${animal.animalSpecies}?`)) return
  try { await request(`/api/animals/${animal._id}`, { method: 'DELETE' })
    animals.value = animals.value.filter(a => a._id !== animal._id)
    if (editingAnimal.value?._id === animal._id) editingAnimal.value = null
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
      <p v-if="loading">Loading animals…</p>
      <p v-else-if="error" class="status error">{{ error }} <button type="button" @click="loadAnimals">Retry</button></p>
    </section>
    <section>
       <AnimalForm :animal="editingAnimal" :saving="saving" @add="saveAnimal" @cancel-edit="editingAnimal = null" />
    </section>
    <section id="animals">
      <template v-if="!loading && !error">
        <p v-if="actionError" class="status error">{{ actionError }}</p>
        <AnimalList
          :animals="filtered"
          @edit="startEdit"
          @delete="deleteAnimal"
        />
      </template>
    </section>
    <footer>
      <p> Connecticut Zoo </p>
    </footer>
  </div>
</template>