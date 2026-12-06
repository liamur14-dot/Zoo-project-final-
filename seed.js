require('dotenv').config();
const mongoose = require('mongoose');
const Animal = require('./models/Animal');

const anamals = [
    {"animalName": "Bobby", "animalSpecies": "chamelion", "age": "10", "birthday": "1/1/2000", "weight": "1.1", "height": "0.1", "coloration": "green", "gender-Male": true },
    {"animalName": "Matt", "animalSpecies": "monkey", "age": "7", "birthday": "2/2/2002", "weight": "45", "height": "3", "coloration": "brown", "gender-Male": true },
    {"animalName": "Jane", "animalSpecies": "monkey", "age": "9", "birthday": "3/3/2004", "weight": "45", "height": "3", "coloration": "brown", "gender-Male": false },
    {"animalName": "Henry", "animalSpecies": "penguin", "age": "5", "birthday": "4/4/2006", "weight":"17", "height": "1.5", "coloration": "black and white", "gender-Male": true },
    {"animalName": "Cilla", "animalSpecies": "penguin", "age": "8", "birthday": "5/5/2008", "weight": "21", "height": "1.7", "coloration": "black and white", "gender-Male": false },
    {"animalName": "Harambe", "animalSpecies": "Gorilla", "age": "16", "birthday": "6/6/2010", "weight":"600", "height": "8", "coloration": "silver", "gender-Male": true }

];

async function seed() {
  await mongoose.connect(process.env.MONGODB_URI);
  //"await Animal.deleteMany({});"
  //"await Animal.insertMany(anamals);"
  await mongoose.disconnect();
  console.log("seeded 8 Anamals")
}

seed().catch(err => { console.error(err.message); process.exit(1); });