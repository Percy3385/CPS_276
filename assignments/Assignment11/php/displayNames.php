<?php
require_once "../classes/Pdo_methods.php";
header("Content-Type: application/json");
// Create an object to use the database methods.
$pdo = new PdoMethods();
// Questions 4 and 5:
// Get the current names from MySQL instead of relying
// on a temporary list stored in JavaScript.
// Sort the names alphabetically.
$sql = "SELECT name FROM names ORDER BY name ASC";
// Execute the query and store the returned records.
$records = $pdo->selectNotBinded($sql);
// Check if there was a database error.
if ($records == "error") {
    echo json_encode([
        "masterstatus" => "error",
        "msg" => "There was an error retrieving the names.",
        "names" => ""
    ]);
    exit;
}
// Create an empty string for the name list.
$names = "";
// Check if there are any names in the database.
if (count($records) == 0) {
    $names = "No names to display";
} else {
    // Loop through the database records.
    foreach ($records as $row) {
        // Add each name to the HTML output.
        $names .= "<p>" .
            htmlspecialchars($row["name"]) .
            "</p>";
    }
}
// Questions 1 and 2:
// Send the result back as JSON.
// JavaScript reads the response and updates displayNames.
// Use consistent JSON keys so JavaScript can read them.
echo json_encode([
    "masterstatus" => "success",
    "msg" => "",
    "names" => $names
]);
