const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
  name: String,
  marks: {
    sub1: Number,
    sub2: Number,
    sub3: Number,
    sub4: Number,
    sub5: Number
  },
  total: Number,
  percentage: Number,
  result: String
});

module.exports = mongoose.model('Student', studentSchema, 'result');
