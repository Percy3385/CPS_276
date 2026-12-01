<?php
require_once "../classes/Pdo_methods.php";
header("Content-Type: application/json");
// Create an object to use the database methods.
$pdo = new PdoMethods();
// Question 5:
// Delete the names from the database, not just the webpage.
// This makes sure the names stay deleted after a refresh.
$sql = "DELETE FROM names";
// Execute the SQL statement.
// No bindings are needed because there is no user input.
$result = $pdo->otherNotBinded($sql);
// Question 2:
// Return the same JSON keys for success and error
// so JavaScript knows how to read the response.
if ($result == "error") {
echo json_encode([
        "masterstatus" => "error",
        "msg" => "There was an error clearing the names."
    ]);
} else {
// Question 4:
    // JavaScript fetches the list again so the webpage
    // matches what is actually stored in the database.
echo json_encode([
        "masterstatus" => "success",
        "msg" => ""
    ]);
}
