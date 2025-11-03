const mongoose = require('mongoose');

var userImageSchema = mongoose.Schema({
    User_id: String,
    avatar: String,
});

module.exports = mongoose.model('userImage', userImageSchema);

