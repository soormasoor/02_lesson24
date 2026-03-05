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

function getRecordsBCourse(arr, courseId) {
  return arr.filter((record) => record.courseId === courseId);
}

function getAverageCourseEval(arr, courseId) {
  const records = getRecordsBCourse(arr, courseId);
  const totalScore = records.reduce(
    (sum, currRecord) => sum + currRecord.score,
    0,
  );
  return totalScore / records.length;
}

function getCourses(arr) {
  return arr.reduce((acc, currRecord) => {
    if (!acc.some((record) => record.courseId === currRecord.courseId)) {
      acc.push({
        courseName: currRecord.courseName,
        courseId: currRecord.courseId,
        averageEval: +getAverageCourseEval(arr, currRecord.courseId).toFixed(2),
      });
    }
    return acc;
  }, []);
}

console.log(getCourses(evaluations));
