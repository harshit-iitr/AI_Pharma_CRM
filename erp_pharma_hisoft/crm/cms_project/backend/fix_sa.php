<?php
try {
    // Connect using Windows Authentication (Integrated Security)
    $conn = new PDO("sqlsrv:Server=127.0.0.1\SQLEXPRESS;Database=master");
    $conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    
    echo "Connected via Windows Auth.\n";
    
    // Check sa account status
    $stmt = $conn->query("SELECT name, is_disabled FROM sys.sql_logins WHERE name = 'sa'");
    $row = $stmt->fetch(PDO::FETCH_ASSOC);
    if ($row) {
        echo "sa account is_disabled: " . $row['is_disabled'] . "\n";
    } else {
        echo "sa account not found.\n";
    }
    
    // Enable sa and reset password to 1712
    $conn->exec("ALTER LOGIN sa WITH PASSWORD = '1712'");
    $conn->exec("ALTER LOGIN sa ENABLE");
    
    echo "sa account enabled and password reset to 1712 successfully.\n";
    
} catch(PDOException $e) {
    echo "Connection failed: " . $e->getMessage() . "\n";
}
