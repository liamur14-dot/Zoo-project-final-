<script>
export default {
    name: "AnimalForm",
    props: { animal: {type: Object, default: null }, saving: Boolean },
    emits: ["add", "cancel-edit"],
    data() {
       return { animalName: "", animalSpecies: "", age: "", weight: "", height: "", coloration: "", gender_Male: false, error: ""}
    },
    computed: {
        isEditing() { 
        return this.animal !== null;
        },
    },
    watch: { animal: { immediate: true,
        handler(value) {
            ((this.animalName = value ? value.animalName : ""),
            (this.animalSpecies = value ? value.animalSpecies : ""),
            (this.age = value ? value.age : ""),
            (this.weight = value ? value.weight : ""),
            (this.height = value ? value.height : ""),
            (this.coloration = value ? value.coloration : ""),
            (this.gender_Male = value ? value.gender_Male : false),
            (this.error = "") );
        },
    },},
    methods: { submitForm() { const animalName = this.animalName.trim();
        const animalSpecies = this.animalSpecies.trim();
        const coloration = this.coloration.trim();
        if (!animalName || !animalSpecies || !coloration || this.age === "" || this.weight === "" || this.height === "") { 
            this.error = "Enter a name, species, age, weight, height, and coloration.";
            return;
        }
        this.$emit("add", { animalName, animalSpecies, coloration,
            age: this.age, weight: this.weight, height: this.height, gender_Male: this.gender_Male
        });
        if (!this.isEditing) { this.animalName = ""; this.animalSpecies = ""; this.age = "";
            this.weight = ""; this.height = ""; this.coloration = ""; this.gender_Male = false;
        }
        this.error = "";
    },
    cancel() { this.$emit("cancel-edit"); },
},};
</script> 
<template>
    <section class="pannel">
        <h2> {{ isEditing ? "Edit animal" : "Add Animal" }} </h2>
        <form class="animal-form" @submit.prevent="submitForm">
            <label>animalName<input v-model="animalName" required/></label>
            <label>animalSpecies<input v-model="animalSpecies" required/></label>
            <label>Age<input v-model.number="age" type="number" min="0" required/></label>
            <label>weight<input v-model.number="weight" type="number" step="any" min="0" required/></label>
            <label>height<input v-model.number="height" type="number" step="any" min="0" required/></label>
            <label>coloration<input v-model="coloration" required/></label>
            <label>Is_Male<input v-model="gender_Male" type="checkbox"/></label>
            <p v-if="error" class="error" role="alert">{{ error }}</p>
            <div>
                <button type="submit" :disabled="saving">
                    {{ isEditing ? "Save changes" : "Add animal" }}
                </button>
                <button v-if="isEditing" type="button" @click="cancel">Cancel</button>
            </div>
        </form>           
    </section>
</template>