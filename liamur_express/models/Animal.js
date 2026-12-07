const mongoose = require('mongoose');
const animalSchema = new mongoose.Schema({ "animalName": { type: String, required: true, trim: true },
    "animalSpecies": { type: String, required: true, trim: true },
    "age": { type: Number, required: true, min: 0 },
    "weight": { type: Number, required: true, trim: true },
    "height": { type: Number, required: true, trim: true },
    "coloration": { type: String, required: true, trim: true },
    "gender_Male": { type: Boolean, required: true }
});
module.exports = mongoose.model('anamal', animalSchema, 'anamals');