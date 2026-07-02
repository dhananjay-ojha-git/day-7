const express = require('express');

const app = express();
const noteModel = require('./models/notes.model');
app.use(express.json()); //ye middleware hai jo request body ko json format me convert karta hai.

//POST API create kre h

app.post('/notes', async (req, res) => {
    const { title, description,age } = req.body;

    await noteModel.create({ title, description,age }); //ye noteModel ka use karke ek naya note create kar raha hai jisme title aur description hai.
    title, description,age

    res.status(201).json({ message: 'Note created successfully' }); //ye response bhej raha hai ki note successfully create ho gaya hai.
    note
});


module.exports = app;