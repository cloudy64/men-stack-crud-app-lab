const mongoose = require('mongoose');

const clothSchema = new mongoose.Schema({
    name: String,
    Size: String,
    inStock: Boolean
});

module.exports = mongoose.model('Cloth', clothSchema);