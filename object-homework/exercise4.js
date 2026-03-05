"use strict";

const evaluations = [
  {
    studentId: 1, // Unique identifier for each student
    studentName: "John Doe",
    courseId: 1, // Unique identifier for each course
    courseName: "JS Bootcamp",
    score: 70,
  },
  {
    studentId: 1, // Unique identifier for each student
    studentName: "John Doe",
    courseId: 2, // Unique identifier for each course
    courseName: "JS Level 0",
    score: 60,
  },
  {
    studentId: 1, // Unique identifier for each student
    studentName: "John Doe",
    courseId: 3, // Unique identifier for each course
    courseName: "JS Level 1",
    score: 50,
  },
  {
    studentId: 2, // Unique identifier for each student
    studentName: "Tom Colins",
    courseId: 1, // Unique identifier for each course
    courseName: "JS Bootcamp",

    score: 60,
  },
  {
    studentId: 2, // Unique identifier for each student
    studentName: "Tom Colins",
    courseId: 2, // Unique identifier for each course
    courseName: "JS Level 0",
    score: 50,
  },
  {
    studentId: 2, // Unique identifier for each student
    studentName: "Tom Colins",
    courseId: 3, // Unique identifier for each course
    courseName: "JS Level 1",
    score: 40,
  },
  {
    studentId: 3, // Unique identifier for each student
    studentName: "Sarah Conor",
    courseId: 1, // Unique identifier for each course
    courseName: "JS Bootcamp",
    score: 45,
  },
  {
    studentId: 3, // Unique identifier for each student
    studentName: "Sarah Conor",
    courseId: 2, // Unique identifier for each course
    courseName: "JS Level 0",
    score: 35,
  },
  {
    studentId: 3, // Unique identifier for each student
    studentName: "Sarah Conor",
    courseId: 3, // Unique identifier for each course

    courseName: "JS Level 1",
    score: 25,
  },
];

function isUnique(value, idx, arr) {
  return arr.indexOf(value) === idx;
}

function filterRecordsById(arr, id) {
  return arr.filter((record) => record.studentId === id);
}

function getStudentAverage(arr, id) {
  const records = filterRecordsById(arr, id);
  const totalScore = records.reduce(
    (sum, currStudent) => sum + currStudent.score,
    0,
  );
  return totalScore / records.length;
}

// console.log(getStudentAverage(evaluations, 1));

function getAveragesBelow(arr, avg) {
  return arr
    .filter((record) => getStudentAverage(arr, record.studentId) < avg)
    .map((record) => record.studentName)
    .filter(isUnique);
}

console.log(getAveragesBelow(evaluations, 40));
