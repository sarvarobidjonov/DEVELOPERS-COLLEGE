<?php

$host = "sql107.infinityfree.com";
$username = "if0_43645718";
$password = "sara701";
$database = "if0_43645718_developers";

$conn = new mysqli($host, $username, $password, $database);

if ($conn->connect_error) {
    die("Bazaga ulanishda xatolik: " . $conn->connect_error);
}

$conn->set_charset("utf8mb4");

?>