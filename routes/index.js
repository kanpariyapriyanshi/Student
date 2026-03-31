var express = require('express');
var router = express.Router();
var Student = require('../model/Student');

/* Home */
router.get('/', (req, res) => {
  res.send("Student API Running");
});


/* ADD STUDENT */
router.post('/add', (req, res) => {

  const { name, sub1, sub2, sub3, sub4, sub5 } = req.body;

  if (!name || sub1 === undefined || sub2 === undefined || sub3 === undefined || sub4 === undefined || sub5 === undefined) {
    return res.send({ message: "All fields are required" });
  }

  const nSub1 = Number(sub1);
  const nSub2 = Number(sub2);
  const nSub3 = Number(sub3);
  const nSub4 = Number(sub4);
  const nSub5 = Number(sub5);

  const total = nSub1 + nSub2 + nSub3 + nSub4 + nSub5;
  const percentage = total / 5;
  const result = percentage >= 35 ? "Pass" : "Fail";

  const student = new Student({
    name,
    marks: {
      sub1: nSub1,
      sub2: nSub2,
      sub3: nSub3,
      sub4: nSub4,
      sub5: nSub5
    },
    total,
    percentage,
    result
  });

  student.save().then((data) => {
    res.send({ message: "Student Added", data: data });
  });

});


/* GET ALL STUDENTS */
router.get('/students', (req, res) => {
  Student.find().then((students) => {
    res.send(students);
  });
});


/* GET RESULT BY NAME */
router.get('/result', (req, res) => {
  Student.findOne({ name: req.query.name }).then((student) => {

    if (!student) {
      return res.send({ message: "Student not found" });
    }

    res.send({
      name: student.name,
      marks: student.marks,
      total: student.total,
      percentage: student.percentage,
      result: student.result
    });

  });
});

/* DELETE STUDENT */
router.get('/delete/:id', (req, res) => {
  Student.findByIdAndDelete(req.params.id).then(() => {
    res.send({ message: "Student Deleted" });
  });
});

module.exports = router;
