<script>
import { API_URL } from './config'
import AnimalForm from './components/AnimalForm.vue'
import AnimalList from './components/AnimalList.vue'

export default {
  name: 'App',
  components: { AnimalForm, AnimalList },
  data() {
    return {
      animals: [],
      editingAnimal: null,
      loading: true,
      error: '',
      notice: '',
      noticeTimer: null,
    }
  },
  computed: {
    animalCount() {
      return this.animals.length
    },
  },
  methods: {
    showNotice(message) {
      this.notice = message
      clearTimeout(this.noticeTimer)
      this.noticeTimer = setTimeout(() => (this.notice = ''), 3000)
    },
    async request(path, options = {}) {
      const res = await fetch(`${API_URL}${path}`, {
        headers: { 'Content-Type': 'application/json' },
        ...options,
      })
      if (!res.ok) throw new Error(`Server responded with ${res.status}`)
      return res.status === 204 ? null : res.json()
    },
    async loadAnimals() {
      this.loading = true
      this.error = ''
      try {
        this.animals = await this.request('/api')
      } catch (err) {
        this.error = 'Could not load the animals. The server may be waking up, so try again in a moment.'
      } finally {
        this.loading = false
      }
    },
    async saveAnimal(animal) {
      this.error = ''
      try {
        if (animal._id == null) {
          const created = await this.request('/api', {
            method: 'POST',
            body: JSON.stringify(animal),
          })
          this.animals.push(created)
          this.showNotice('Animal added')
        } else {
          const updated = await this.request(`/api/${animal._id}`, {
            method: 'PUT',
            body: JSON.stringify(animal),
          })
          const i = this.animals.findIndex((a) => a._id === animal._id)
          if (i !== -1) this.animals.splice(i, 1, updated)
          this.showNotice('Animal updated')
        }
        this.editingAnimal = null
      } catch (err) {
        this.error = 'Could not save the animal. Please try again.'
      }
    },
    editAnimal(id) {
      const selected = this.animals.find((a) => a._id === id)
      if (selected) this.editingAnimal = { ...selected }
    },
    async deleteAnimal(id) {
      this.error = ''
      try {
        await this.request(`/api/${id}`, { method: 'DELETE' })
        this.animals = this.animals.filter((a) => a._id !== id)
        if (this.editingAnimal && this.editingAnimal._id === id) this.editingAnimal = null
        this.showNotice('Animal deleted')
      } catch (err) {
        this.error = 'Could not delete the animal. Please try again.'
      }
    },
    cancelEdit() {
      this.editingAnimal = null
    },
  },
  mounted() {
    this.loadAnimals()
  },
  beforeUnmount() {
    clearTimeout(this.noticeTimer)
  },
}
</script>

<template> <div class="window">
    <div class="content">
        <header>
            <h1 class="sectionTitle1">Connecticut Zoo</h1>
        </header>
        <section>
            <p v-if="notice" class="notice">{{ notice }}</p>
            <p v-if="error" class="error">
                {{ error }}
                <button class="primary" @click="loadAnimals">Retry</button>
            </p>
            <AnimalForm
                :animal="editingAnimal"
                @save="saveAnimal"
                @cancel="cancelEdit"
            />
        </section>
        <section>
            <div class="list-header">
                <h2 class="sectionTitle3">Animals ({{ animalCount }})</h2>
            </div>
            <p v-if="loading">Loading animals...</p>
            <p v-else-if="!animals.length && !error" class="empty">
                No animals yet. Add one above.
            </p>
            <AnimalList
                v-else
                :animals="animals"
                @edit="editAnimal"
                @delete="deleteAnimal"
            />
        </section>
        <footer>Connecticut Zoo</footer>
    </div>
</div> </template>

<style>
body {
   margin: 0;
   padding: 0;
   font-family: Arial, sans-serif;
   font-size: small;
}
.window {
  width: 100%;
  max-width: 2000px;
  height: auto;
  border: 2px solid #000000;
  background: #4ed15b;
}
.content {
   padding: 2px;
}
.grid-container-1 {
   display: flex;
   flex-wrap: wrap;
   justify-content: space-evenly;
   gap: 10px 10px;
   background: #ffffff;
   color: rgb(0, 0, 0);
}
.grid-container-2 {
   display: grid;
   grid-template-columns: 250px 1fr;
   grid-template-rows: auto;
   row-gap: 20px;
   column-gap: 50px;
   background: #ffffff;
   color: rgb(0, 0, 0);
}
.grid-container-3 {
   display: grid;
   grid-template-columns: 1fr;
   row-gap: 10px;
   background: #ffffff;
   color: rgb(0, 0, 0);
}
.grid-container-4 {
   display: grid;
   grid-template-columns: repeat(5, 1fr);
   row-gap: 10px;
   column-gap: 10px;
   background: #ffffff;
   color: rgb(0, 0, 0);
}
header {
   background: #ffffff;
   color: rgb(0, 0, 0);
   padding: 10px;
   min-height: 30px;
   font-size: medium;
}
section {
   background: #ffffff;
   color: #000;
   padding: 10px;
   font-size: medium;
   margin-top: 15px;
}
article {
   font-family: Arial, sans-serif;
   font-size: medium;
}
.sectionTitle1 {
   grid-column: 1 / -1;
   text-align: center;
   margin-bottom: 10px;
}
.sectionTitle2 {
   grid-column: 1 / -1;
   margin-bottom: 10px;
   font-size: medium;
}
.sectionTitle3 {
   text-align: left;
   font-size: large;
}
aside {
   width: auto;
}
img {
   max-width: 100%;
   height: auto;
   max-height: 300px;
}
div {
 color: #000;
}
form {
   border: 1px solid var(--line);
   border-radius: 8px;
   background: #919292;
   display: grid;
   padding: 25px;
}
label {
   border: 1px solid var(--line);
   border-radius: 1px;
   display: grid;
   padding: 5px;
}
input {
   border: 1px solid var(--line);
   border-radius: 8px;
   color: #000;
   background: #ffffff;
}
textarea {
   border: 1px solid var(--line);
   border-radius: 8px;
   color: #000;
   background: #ffffff;
   width: 100%;
}
.submit {
   cursor: pointer;
   background: #919292;
   color: #000;
   border: solid #000;
   padding: 10px;
   justify-self: left;
}
.empty {
   background: #ffffff;
}
.entry {
   width: 100%;
   text-align: left;
   padding: 10px;
   cursor: pointer;
   background: #ffffff;
   border: 1px solid #000;
}
.backdrop {
   position: fixed;
   display: none;
   inset: 0;
   background: rgba(0, 0, 0, 0.5);
   align-items: center;
   justify-content: center;
}
.backdrop.open {
   display: flex;
}
.modal {
   width: 100%;
   max-width: 700px;
   max-height: 700px;
   overflow-y: auto;
   background: #ffffff;
}
.modal-content {
   white-space: pre-wrap;
   overflow-wrap: anywhere;
}
footer {
   background: #ffffff;
   color: #000000;
   padding: 10px;
   font-size: medium;
   overflow-wrap: anywhere;
}
.add-form, .list-header, .filter-area {
  display: flex;
  gap: 10px;
  align-items: center;
}
.add-form input { flex: 1; min-width: 0; }
.list-header { justify-content: space-between; margin-bottom: 12px; }
.hint { margin: 6px 0 0; }
.notice { min-height: 1.1rem; color: #175f44; }
.error { color: #a11919; }
input, select, button { font: inherit; padding: 8px; }
input, select { border: 1px solid #ccc; border-radius: 4px; }
button { border: 1px solid #bbb; border-radius: 4px; background: white; cursor: pointer; }
button:hover { background: #eee; }
button.primary { color: white; background: #2763b0; border-color: #2763b0; }
button.danger { color: #a22; }
</style>