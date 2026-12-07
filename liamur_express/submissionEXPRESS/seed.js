require('dotenv').config();
const mongoose = require('mongoose');
const Animal = require('./models/Animal');

const animals = [
  {"animalName": "Bobby", "animalSpecies": "Chameleon", "age": "10", "weight": "1.1", "height": "0.1", "coloration": "green", "gender_Male": true },
  {"animalName": "Matt", "animalSpecies": "Monkey", "age": "7", "weight": "45", "height": "3", "coloration": "brown", "gender_Male": true },
  {"animalName": "Jane", "animalSpecies": "Monkey", "age": "9", "weight": "45", "height": "3", "coloration": "brown", "gender_Male": false },
  {"animalName": "Henry", "animalSpecies": "Penguin", "age": "5", "weight":"17", "height": "1.5", "coloration": "black and white", "gender_Male": true },
  {"animalName": "Cilla", "animalSpecies": "Penguin", "age": "8", "weight": "21", "height": "1.7", "coloration": "black and white", "gender_Male": false },
  {"animalName": "Harambe", "animalSpecies": "Gorilla", "age": "16", "weight":"600", "height": "8", "coloration": "silver", "gender_Male": true }
];
async function seed() {
  await mongoose.connect(process.env.MONGODB_URI);
  await Animal.deleteMany({});
  await Animal.insertMany(animals);
  await mongoose.disconnect();
  console.log("seeded 6 Animals")
}
seed().catch(err => { console.error(err.message); process.exit(1); });