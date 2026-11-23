
/*
  Assignment 10 - JavaScript Part 2
  CPS276 Gradebook
*/

// Original student data
const students = [
  { name: "Ava Chen", email: "  Ava.Chen@WCCNet.edu ", score: 94 },
  { name: "Ben Ortiz", email: "BEN.ORTIZ@wccnet.edu", score: 81 },
  { name: "Cara Singh", email: "  cara.singh@WCCNET.EDU", score: 73 },
  { name: "Drew Patel", email: " drew.patel@wccnet.edu ", score: 66 },
  { name: "Elena Brooks", email: "ELENA.BROOKS@WCCNet.edu", score: 88 }
];

// Find the HTML elements by their IDs
// The HTML provides the Bootstrap layout, and app.js handles the functionality.
const studentForm = document.querySelector("#studentForm");
const nameInput = document.querySelector("#nameInput");
const emailInput = document.querySelector("#emailInput");
const scoreInput = document.querySelector("#scoreInput");
const formError = document.querySelector("#formError");
const filterSelect = document.querySelector("#filterSelect");
const studentTableBody = document.querySelector("#studentTableBody");
const averageDisplay = document.querySelector("#averageDisplay");
const passedDisplay = document.querySelector("#passedDisplay");
const failedDisplay = document.querySelector("#failedDisplay");
const jsonPreview = document.querySelector("#jsonPreview");


// Function 1 - Clean email addresses
function cleanEmail(rawEmail) {
  // Remove extra spaces and change to lowercase
  return rawEmail.trim().toLowerCase();
}


// Function 2 - Find the letter grade
function letterGrade(score) {
  // Return A, B, C, or F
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
function statusLabel(score) {
  // A score of 70 or higher means pass
  if (score >= 70) {
    return "pass";
  } else {
    return "fail";
  }
}


// Function 4 - Calculate the class average
function classAverage(list) {
  let total = 0;

  // Add up all student scores
  for (let i = 0; i < list.length; i++) {
    total = total + list[i].score;
  }

  // Divide the total by the number of students
  // The average is calculated instead of being hard-coded.
  return total / list.length;
}


// Function 5 - Filter students
function getFilteredStudents(list, filterValue) {

  // Show only passing students
  if (filterValue === "pass") {
    return list.filter(student => student.score >= 70);

    // Show only failing students
  } else if (filterValue === "fail") {
    return list.filter(student => student.score < 70);

    // Otherwise show everyone
  } else {
    return list;
  }
}


// Function 6 - Add a student row to the table
function addStudentRow(student) {

  // Create a table row
  const row = document.createElement("tr");

  // Create the name cell
  const nameCell = document.createElement("td");
  nameCell.textContent = student.name;
  row.appendChild(nameCell);

  // Create the email cell
  const emailCell = document.createElement("td");
  emailCell.textContent = cleanEmail(student.email);
  row.appendChild(emailCell);

  // Create the score cell
  const scoreCell = document.createElement("td");
  scoreCell.textContent = student.score;
  row.appendChild(scoreCell);

  // Create the letter grade badge
  const gradeCell = document.createElement("td");
  const gradeBadge = document.createElement("span");

  const grade = letterGrade(student.score);
  gradeBadge.textContent = grade;

  // Choose the Bootstrap badge color
  if (grade === "A") {
    gradeBadge.className = "badge text-bg-success";
  } else if (grade === "B") {
    gradeBadge.className = "badge text-bg-primary";
  } else if (grade === "C") {
    gradeBadge.className = "badge text-bg-warning";
  } else {
    gradeBadge.className = "badge text-bg-danger";
  }

  gradeCell.appendChild(gradeBadge);
  row.appendChild(gradeCell);

  // Create the pass/fail badge
  const statusCell = document.createElement("td");
  const statusBadge = document.createElement("span");

  const status = statusLabel(student.score);
  statusBadge.textContent = status;

  if (status === "pass") {
    statusBadge.className = "badge text-bg-success";
  } else {
    statusBadge.className = "badge text-bg-danger";
  }

  statusCell.appendChild(statusBadge);
  row.appendChild(statusCell);

  // Add the finished row to the table
  studentTableBody.appendChild(row);

  /*
    Question 2:
    Why use textContent instead of innerHTML?

    I used textContent because it displays user input
    as regular text instead of interpreting it as HTML.

    For example, if someone entered <b>Scott</b>,
    textContent would show those characters, while
    innerHTML would display Scott in bold.

    Using innerHTML with user input could also
    create security problems.

    createElement() makes the table rows and cells,
    and appendChild() attaches them to the table.

    Bootstrap handles the styling without custom CSS.
    A is green, B is blue, C is yellow, and F is red.
    Pass is green and fail is red.

    The HTML also uses table-striped, table-bordered,
    and table-hover to style the table.
  */
}


// Function 7 - Update the class summary
function updateSummary(list) {

  // Calculate and display the average
  const average = classAverage(list);
  averageDisplay.textContent = average.toFixed(1);

  // Count passing and failing students
  let passed = 0;
  let failed = 0;

  for (let i = 0; i < list.length; i++) {
    if (statusLabel(list[i].score) === "pass") {
      passed++;
    } else {
      failed++;
    }
  }

  // Display the counts
  passedDisplay.textContent = passed;
  failedDisplay.textContent = failed;
}


// Function 8 - Show the roster as JSON
function updateJson(list) {

  // Convert the student array into JSON text
  jsonPreview.textContent = JSON.stringify(list, null, 2);

  /*
    Question 5:
    What does JSON.stringify do, and why display JSON?

    JSON.stringify() converts the student array
    into JSON text.

    The null means no special replacer is used,
    and the 2 adds spaces to make it easier to read.

    The JSON appears in a <pre> element in the HTML,
    which preserves spacing and line breaks.

    I used textContent so the JSON is displayed
    as text instead of being interpreted as HTML.

    Showing JSON lets me see the actual student data
    and confirm that new students are being added.

    index.html provides the Bootstrap webpage,
    while app.js contains the JavaScript functions.
    The script tag in HTML loads app.js.

    Real grades should not be stored only in
    browser JavaScript because users can view or
    change the data, and it isn't permanently saved.

    A real gradebook would need a secure backend,
    authentication, authorization, and a database
    to protect and save student grades.
  */
}


// Function 9 - Display the gradebook
function renderGradebook() {

  // Clear the old rows from the table
  studentTableBody.replaceChildren();

  /*
    Question 3:
    Why clear the table and rebuild it?

    I clear the table so old rows don't remain
    or get duplicated when the page updates.

    replaceChildren() removes the existing rows.

    getFilteredStudents() selects the students
    based on All, Passing, or Failing.

    A for loop then calls addStudentRow() for
    each student that should appear.

    Without clearing the table, changing filters
    could leave incorrect rows or create duplicates.

    The summary always uses the full roster,
    so filtering doesn't change the class average
    or the total passing and failing counts.

    Bootstrap classes make the table easier to read.
  */

  // Read the selected filter
  const filterValue = filterSelect.value;

  // Get students that match the filter
  const filteredStudents = getFilteredStudents(students, filterValue);

  // Add a row for each matching student
  for (let i = 0; i < filteredStudents.length; i++) {
    addStudentRow(filteredStudents[i]);
  }

  // Update the summary using all students
  updateSummary(students);

  // Update the JSON using all students
  updateJson(students);

  /*
    Question 4:
    Why is the students array the source of truth?

    The students array stores all the student data.
    The table, summary, and JSON are created from it.

    When a student is added, students.push()
    adds the new object to the array.

    renderGradebook() then updates the webpage.

    Filtering only changes which students are shown.
    It doesn't remove anyone from the original array.

    On page load, renderGradebook() shows five students
    with an average of 80.4, four passing and one failing.

    If I add Scott Shaper with a score of 100,
    the average changes to 83.7, with five passing
    and one failing.

    These numbers are calculated automatically
    instead of being hard-coded.

    Using the array keeps everything consistent,
    even when the displayed table is filtered.
  */
}


// Event Listener 1 - Add a student
studentForm.addEventListener("submit", function (event) {

  // Stop the form from reloading the page
  event.preventDefault();

  /*
    Question 1:
    Why use event.preventDefault()?

    Normally, submitting an HTML form makes the
    browser submit it and potentially reload the page.

    preventDefault() stops the normal submission
    so JavaScript can handle the form instead.

    Without it, the browser would submit the form.
    With our starter HTML, the page would reload
    and the array would reset to the original
    five students, losing newly added students.

    addEventListener() detects the form submission.

    The program checks that the name isn't empty,
    the email includes @, and the score is
    a number between 0 and 100.

    Invalid entries display an error using
    formError.textContent and are not added.

    Valid entries are added with students.push().
    Then the inputs are cleared, and renderGradebook()
    refreshes the table, summary, and JSON.

    The form uses Bootstrap classes for styling.
    The HTML labels use matching for and id
    attributes for accessibility.
  */

  // Clear any previous error
  formError.textContent = "";

  // Get the information entered
  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const scoreText = scoreInput.value.trim();

  // Change the score from text into a number
  const score = Number(scoreText);

  // Check if the name is missing
  if (name === "") {
    formError.textContent = "Please enter a name.";
    return;
  }

  // Check if the email is missing or invalid
  if (email === "" || !email.includes("@")) {
    formError.textContent = "Please enter an email that includes @.";
    return;
  }

  // Check if the score is valid
  if (scoreText === "" || !Number.isFinite(score) ||
    score < 0 || score > 100) {
    formError.textContent = "Please enter a score from 0 to 100.";
    return;
  }

  // Create the new student object
  const newStudent = {
    name: name,
    email: email,
    score: score
  };

  // Add the new student to the array
  students.push(newStudent);

  // Clear the form inputs
  nameInput.value = "";
  emailInput.value = "";
  scoreInput.value = "";

  // Update the table, summary, and JSON
  renderGradebook();
});


// Event Listener 2 - Filter students
filterSelect.addEventListener("change", function () {

  // Redraw the table when the filter changes
  renderGradebook();
});


// Display the original students when the page loads
renderGradebook();
