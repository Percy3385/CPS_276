<?php
require_once "../classes/Pdo_methods.php";
header("Content-Type: application/json");
// Questions 1 and 3:
// JavaScript sends the name as JSON.
// Since the data is JSON, we use php://input instead of $_POST.
// json_decode converts the JSON into a PHP array.
$data = json_decode(file_get_contents("php://input"), true);
// Get the name and remove extra spaces from the ends.
$name = trim($data["name"] ?? "");
// Separate the first and last name.
$nameParts = preg_split('/\s+/', $name);
// Make sure the user entered two names.
if (count($nameParts) != 2) {
    echo json_encode([
        "masterstatus" => "error",
        "msg" => "Please enter a first and last name."
    ]);
    exit;
}
// Store the first and last names in separate variables.
$firstName = $nameParts[0];
$lastName = $nameParts[1];
// Put the last name first.
$fullName = $lastName . ", " . $firstName;
// Create an object to use the database methods.
$pdo = new PdoMethods();
// Question 5:
// Store the name in MySQL so it is not lost
// when the user refreshes or closes the webpage.
$sql = "INSERT INTO names (name) VALUES (:name)";
// Bind the name to the SQL statement.
$bindings = [
    [":name", $fullName, "str"]
];
// Execute the SQL statement.
$result = $pdo->otherBinded($sql, $bindings);
// Question 2:
// Both responses use masterstatus and msg.
// This allows JavaScript to handle them the same way.
if ($result == "error") {
    echo json_encode([
        "masterstatus" => "error",
        "msg" => "There was an error adding the name."
    ]);
} else {
    // Question 4:
    // JavaScript will fetch the updated name list
    // after receiving a successful response.
    echo json_encode([
        "masterstatus" => "success",
        "msg" => ""
    ]);
}
