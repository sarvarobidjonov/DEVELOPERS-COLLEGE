<?php

if ($_SERVER["REQUEST_METHOD"] === "POST") {
    echo "
    <div style='
        text-align: center;
        margin-top: 100px;
        font-family: Arial;
    '>
        <h1 style='color: green;'>
            Muvaffaqiyatli!
        </h1>

        <h2>
            Ro'yxatdan muvaffaqiyatli o'tdingiz!
        </h2>

        <a href='index.php'>Bosh sahifaga qaytish</a>
    </div>
    ";
} else {
    header("Location: index.php");
    exit;
}

?>