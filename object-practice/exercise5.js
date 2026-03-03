"use strict";

const payments = [
  {
    studentId: 1, // Unique identifier for each student
    studentName: "John Doe", // Name of the student
    payedAmount: 1600, // Amount payed with this transaction
    year: 2020, // The payment year
  },
  {
    studentId: 1, // Unique for each student
    studentName: "John Doe",
    payedAmount: 1500,
    year: 2021,
  },
  {
    studentId: 1, // Unique for each student
    studentName: "John Doe",
    payedAmount: 1400,
    year: 2022,
  },
  {
    studentId: 1, // Unique for each student
    studentName: "John Doe",
    payedAmount: 1300,
    year: 2023,
  },
  {
    studentId: 2, // Unique for each student
    studentName: "Lu Kang",
    payedAmount: 1500,

    year: 2020,
  },
  {
    studentId: 2, // Unique for each student
    studentName: "Lu Kang",
    payedAmount: 1400,
    year: 2021,
  },
  {
    studentId: 2, // Unique for each student
    studentName: "Lu Kang",
    payedAmount: 1300,
    year: 2023,
  },
  {
    studentId: 2, // Unique for each student
    studentName: "Lu Kang",
    payedAmount: 1200,
    year: 2023,
  },
];

function calculatePaymentsById(arr, id) {
  return arr.reduce((sum, currStudent) => {
    if (currStudent.studentId === id) {
      sum += currStudent.payedAmount;
    }
    return sum;
  }, 0);
}

function calculateTotalPayments(arr) {
  const result = [];
  for (const user of arr) {
    if (!result.some((u) => u.studentId === user.studentId)) {
      result.push({
        studentId: user.studentId,
        studentName: user.studentName,
        totalPayedAmount: calculatePaymentsById(arr, user.studentId),
      });
    }
  }
  return result;
}

console.log(calculateTotalPayments(payments));
