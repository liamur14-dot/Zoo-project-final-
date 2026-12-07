require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const Animal = require('./models/Animal');

const app = express();
app.use(cors());
app.use(express.json());

app.get(['/api', '/api/animals'], async (req, res) => {
  try {
    const animals = await Animal.find()
      .collation({ locale: 'en', strength: 2 })
      .sort({ animalName: 1, animalSpecies: 1 });
    res.json(animals);
  } catch (err) { res.status(500).json({ error: 'Failed to load animals' }); }
});

app.post('/api/animals', async (req, res) => {
  try {
    const { animalName, animalSpecies, age, weight, height, coloration, gender_Male} = req.body;
    const animal = await Animal.create({ animalName, animalSpecies, age, weight, height, coloration, gender_Male });
    res.status(201).json(animal);
  } catch (err) { res.status(400).json({ error: err.message }); }
});

app.put('/api/animals/:id', async (req, res) => {
  try {
    const { animalName, animalSpecies, age, weight, height, coloration, gender_Male} = req.body;
    const animal = await Animal.findByIdAndUpdate(
      req.params.id,
      {animalName, animalSpecies, age, weight, height, coloration, gender_Male},
      { new: true, runValidators: true, omitUndefined: true }
    );
    if (!animal) return res.status(404).json({ error: 'Animal not found' })
    res.json(animal);
  } catch (err) { res.status(400).json({ error: err.message }); }
});

app.delete('/api/animals/:id', async (req, res) => {
  try {
    const animal = await Animal.findByIdAndDelete(req.params.id);
    if (!animal) return res.status(404).json({ error: 'Animal not found' });
    res.json({ message: 'Deleted', id: req.params.id });
  } catch (err) {
    res.status(400).json({ error: 'Invalid id' });
  }
});

mongoose.connect(process.env.MONGODB_URI)
  .then(() => {
    console.log('Connected to MongoDB');
    app.listen(process.env.PORT || 3000, () => console.log('Server running'));
  })
  .catch(err => console.error('Connection failed:', err.message));