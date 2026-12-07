<script>
export default {
    name: "AnimalForm",
    props: { animal: {type: Object, default: null } },
    emits: ["save-animal", "cancel-edit"],
    data() {
        return { animalName: "", animalSpecies: "", age: "", weight: "", height: "", coloration: "", gender_Male: "", error: ""};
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
            (this.age = value ? String(value.age) : ""),
            (this.weight = value ? value.weight : ""),
            (this.height = value ? value.height : ""),
            (this.coloration = value ? value.coloration : ""),
            (this.gender_Male = value ? value.gender_Male : ""),
            (this.error = "") );
        },
    },},
    methods: { submitForm() {  const animalName = this.animalName.trim();
        const animalSpecies = this.animalSpecies.trim();
        const age = Number(this.age);
        const weight = this.weight.trim();
        const height = this.height.trim();
        const coloration = this.coloration.trim();
        const gender_Male = this.gender_Male === true || this.gender_Male === "true";
        if (!animalSpecies || !animalName || !weight || !height || !coloration || !gender_Male|| !Number.isInteger(age)) {
            this.error = "Enter a species, name, age, weight, height, coloration, and if it's Male.";
            return;
        }
        this.$emit("add", {
            _id: this.isEditing ? this.animal._id : null,
            animalName: this.isEditing ? this.animal.animalName : null,
            animalSpecies: this.isEditing ? this.animal.animalSpecies : null,
            age: this.isEditing ? this.animal.age : null,
            weight: this.isEditing ? this.animal.weight : null,
            height: this.isEditing ? this.animal.height : null,
            coloration: this.isEditing ? this.animal.coloration : null,
            gender_Male: this.isEditing ? this.animal.gender_Male : null,
        });
        if (!this.isEditing) {
            ((this.animalName = ""), 
            (this.animalSpecies = ""), 
            (this.age = ""), 
            (this.weight = ""), 
            (this.height = ""),
            (this.coloration = ""),
            (this.gender_Male = ""));
        }
        this.error = "";
    },
    cancel() { this.$emit("cancel-edit"); },
},};
</script> 
<template>
    <section class="pannel">
        <h2> {{ isEditing ? "Edit animal" : "Add Animal" }} </h2>
        <form @submit.prevent="submitForm">
            <label>animalName<input v-model="animalName" required/></label>
            <label>animalSpecies<input v-model="animalSpecies" required/></label>
            <label>Age<input v-model="age" type="Number" required/></label>
            <label>weight<input v-model="weight" type="Number" required/></label>
            <label>height<input v-model="height" type="Number" required/></label>
            <label>coloration<input v-model="coloration" required/></label>
            <label>gender_Male<input v-model="gender_Male" type="boolean" required/></label>
            <p v-if="error" class="error" role="alert">{{ error }}</p>
            <div>
                <button type="submit">
                    {{ isEditing ? "Save changes" : "Add animal" }}
                </button>
                <button v-if="isEditing" type="button" @click="cancel">Cancel</button>
            </div>
        </form>           
    </section>
</template>