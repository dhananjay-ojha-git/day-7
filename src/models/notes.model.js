const mongoose = require('mongoose');

const noteSchema = new mongoose.Schema({
    title: String,
    description: String,
});

const noteModel =mongoose.model('Note', noteSchema); //ye ek model create kar raha hai jiska naam 'Note' hai aur uska schema noteSchema hai.

module.exports = noteModel; //ye model ko export kar raha hai taki use dusre files me use kiya ja sake.