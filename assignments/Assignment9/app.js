/*
Assignment 9 - JavaScript Part 1
CPS276 Gradebook

Write the functions below. Do not change the students array.
Open index.html, then press F12 and use the Console tab.
Do not use the DOM, events, forms, Fetch, or PHP.

This program takes a list of students, cleans their email
addresses, figures out their grades, and prints a report
in the browser console.
*/

const course = "CPS276";
const students = [
  { name: "Ava Chen", email: "  Ava.Chen@WCCNet.edu ", score: 94 },
  { name: "Ben Ortiz", email: "BEN.ORTIZ@wccnet.edu", score: 81 },
  { name: "Cara Singh", email: "  cara.singh@WCCNET.EDU", score: 73 },
  { name: "Drew Patel", email: " drew.patel@wccnet.edu ", score: 66 },
  { name: "Elena Brooks", email: "ELENA.BROOKS@WCCNet.edu", score: 88 }
];

// Function 1 - Clean up email addresses
// return the email after trim() and toLowerCase()
function cleanEmail(rawEmail) {
  return rawEmail.trim().toLowerCase();
}

// Function 2 - Figure out the letter grade
// return "A", "B", "C", or "F"

function letterGrade(score) {
  if (score >= 90) {
    return "A";
  } else if (score >= 80) {
    return "B";
  } else if (score >= 70) {
    return "C";
  } else {
    return "F";
  }
}

// Function 3 - Check if a student passed
// return "pass" or "fail"

function statusLabel(score) {
  if (score >= 70) {
    return "pass";
  } else {
    return "fail";
  }
}

// Function 4 - Calculate the class average
// return the average score as a number (do not hard-code 80.4)

function classAverage(list) {
  let total = 0;
  for (let i = 0; i < list.length; i++) {
    total = total + list[i].score;
  }
  return total / list.length;
}

// Function 5 - Get the names of students who passed
// filter passing students, map to names, join with ", "

function passingNames(list) {
  const passed = list.filter(student => student.score >= 70);
  const names = passed.map(student => student.name);
  const result = names.join(", ");
  return result;
}

// Function 6 - Print everything to the console
function printReport(list) {
  console.log(`=== ${course} Gradebook ===`);
  console.log("");

  // Loop through list
  for (let i = 0; i < list.length; i++) {
    const student = list[i];

    const email = cleanEmail(student.email);
    const grade = letterGrade(student.score);
    const status = statusLabel(student.score);

    // Log each student: name | cleaned email | score | letter | pass/fail
    console.log(`${student.name} | ${email} | ${student.score} | ${grade} | ${status}`);
  }

  console.log("");

  // Log class average
  const average = classAverage(list);
  console.log(`Class average: ${average}`);

  // Log passing students as one comma-separated string
  const names = passingNames(list);
  console.log(`Passing students: ${names}`);

  // Log how many passed and how many failed
  let passed = 0;
  let failed = 0;

  for (let i = 0; i < list.length; i++) {
    if (statusLabel(list[i].score) === "pass") {
      passed++;
    } else {
      failed++;
    }
  }

  console.log(`Passed: ${passed} | Failed: ${failed}`);
}

// Run the program
printReport(students);
