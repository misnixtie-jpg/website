<?php

$host = "localhost";
$username = "root";
$password = "";
$database = "liberty_power_works";

$conn = mysqli_connect($host, $username, $password, $database);

if (!$conn) {
    die("Connection Failed: " . mysqli_connect_error());
}

?>