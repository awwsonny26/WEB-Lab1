import express, { json } from "express";

const app = express();
const PORT = 3000;

app.use(json());

let students = [
  { id: 1, name: "Andrii Savchenko", group: "IO-35" },
  { id: 2, name: "Olena Marchenko", group: "IO-35" },
  { id: 3, name: "Maksym Bondarenko", group: "IO-35" },
];

app.get("/", (_req, res) => {
  res.send("Hello from Node.js server");
});

app.get("/students", (_req, res) => {
  res.json(students);
});

app.post("/students", (req, res) => {
  const { id, name, group } = req.body;

  if (id === undefined || !name || !group) {
    return res.status(400).json({
      message: "Fields id, name and group are required.",
    });
  }

  const studentId = Number(id);

  if (Number.isNaN(studentId)) {
    return res.status(400).json({
      message: "Field id must be a number.",
    });
  }

  const existingStudent = students.find((student) => student.id === studentId);

  if (existingStudent) {
    return res.status(409).json({
      message: "Student with this id already exists.",
    });
  }

  const newStudent = { id: studentId, name, group };
  students.push(newStudent);

  return res.status(201).json({
    message: "Student added successfully.",
    student: newStudent,
  });
});

app.put("/students/:id", (req, res) => {
  const id = Number(req.params.id);
  const { name, group } = req.body;

  if (Number.isNaN(id)) {
    return res.status(400).json({
      message: "Student id must be a number.",
    });
  }

  const student = students.find((item) => item.id === id);

  if (!student) {
    return res.status(404).json({
      message: "Student not found.",
    });
  }

  if (!name || !group) {
    return res.status(400).json({
      message: "Fields name and group are required.",
    });
  }

  student.name = name;
  student.group = group;

  return res.json({
    message: "Student updated successfully.",
    student,
  });
});

app.delete("/students/:id", (req, res) => {
  const id = Number(req.params.id);

  if (Number.isNaN(id)) {
    return res.status(400).json({
      message: "Student id must be a number.",
    });
  }

  const studentIndex = students.findIndex((student) => student.id === id);

  if (studentIndex === -1) {
    return res.status(404).json({
      message: "Student not found.",
    });
  }

  const deletedStudent = students[studentIndex];
  students.splice(studentIndex, 1);

  return res.json({
    message: "Student deleted successfully.",
    student: deletedStudent,
  });
});

app.listen(PORT, () => {
  console.log(`Server started on port ${PORT}`);
});
