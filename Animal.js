const { Int32, Double, } = require('mongodb');
const mongoose = require('mongoose');

const animalSchema = new mongoose.Schema({
    "animalName": { type: String, required: true, trim: true },
    "animalSpecies": { type: String, required: true, trim: true },
    "age": { type: Int32, required: true, min: 0 },
    "weight": { type: Double, required: true, trim: true },
    "height": { type: Double, required: true, trim: true },
    "coloration": { type: String, required: true, trim: true },
    "gender-Male": { type: Boolean, required: true }
});

module.exports = mongoose.model('anamal', animalSchema, 'anamals');