<script>
export default {
    name: "AnimalForm",
    props: { animal: {type: Object, default: null } },
    emits: ["save-animal", "cancel-edit"],
    data() {
        return { species: "", name: "", age: "", habitat: "", diet: "", error: ""};
    },
    computed: {
        isEditing() { 
        return this.animal !== null;
        },
    },
    watch: {
        animal: {
            immediate: true,
            handler(value) {
                ((this.species = value ? value.species : ""),
                (this.name = value ? value.name : ""),
                (this.age = value ? String(value.age) : ""),
                (this.habitat = value ? value.habitat : ""),
                (this.diet = value ? value.diet : ""),
                (this.error = "") );
            },
        },
    },
    methods: {
        submitForm() {
            const species = this.species.trim();
            const name = this.name.trim();
            const habitat = this.habitat.trim();
            const diet = this.diet.trim();
            const age = Number(this.age);
            if (!species || !name || !habitat || !diet || !Number.isInteger(age)) {
                this.error = "Enter a species, name, age, habitat, and diet.";
                return;
            }
            this.$emit("save-animal", {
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
                ((this.species = ""), (this.name = ""), (this.age = ""), (this.habitat = ""), (this.diet = ""));
            }
            this.error = "";
        },
        cancel() {
            this.$emit("cancel-edit");
        },
    },
};
</script>
<template>
    <section class="pannel">
        <h2> {{ isEditing ? "Edit animal" : "Add Animal" }} </h2>
        <form @submit.prevent="submitForm">
            <label>animalName<input v-model="animalName" required/></label>
            <label>animalSpecies<input v-model="animalSpecies" required/></label>
            <label>Age<input v-model="age" type="Int32" required/></label>
            <label>weight<input v-model="weight" type="double" required/></label>
            <label>height<input v-model="height" type="double" required/></label>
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