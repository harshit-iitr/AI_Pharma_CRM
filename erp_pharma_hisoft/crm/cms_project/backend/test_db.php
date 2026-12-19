<?php
try {
    $conn = new PDO("sqlsrv:Server=127.0.0.1\\SQLEXPRESS;Database=synchem", "sa", "1712");
    $conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    $tables = ['pharma_divisions', 'pharma_specialities', 'pharma_products', 'pharma_territories', 'pharma_doctors', 'pharma_chemists'];
    foreach ($tables as $t) {
        $count = $conn->query("SELECT COUNT(*) as c FROM $t")->fetch(PDO::FETCH_ASSOC)['c'];
        echo "$t: $count rows\n";
    }
} catch(PDOException $e) {
    echo "Connection failed: " . $e->getMessage() . "\n";
}
