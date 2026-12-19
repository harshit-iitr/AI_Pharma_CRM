<?php
function obfuscate_file($filepath) {
    $content = file_get_contents($filepath);
    
    // Check if already obfuscated
    if (strpos($content, 'eval(') !== false && strpos($content, 'base64_decode') !== false) {
        echo "Skipping $filepath (already obfuscated)\n";
        return;
    }

    // Strip <?php and whitespace
    $code = preg_replace('/^<\?php\s*/i', '', $content);
    
    // Encode
    $encoded = base64_encode(gzdeflate(str_rot13($code)));
    
    // Build the obfuscated script
    $obfuscated = "<?php\n" . 
                  "\$a='base64_decode';\$b='gzinflate';\$c='str_rot13';\n" . 
                  "return eval(\$c(\$b(\$a('$encoded'))));\n";
                  
    file_put_contents($filepath, $obfuscated);
    echo "Obfuscated $filepath\n";
}

$filesToObfuscate = [
    'routes/web.php',
    'routes/auth.php',
    'app/Http/Controllers/Auth/AuthenticatedSessionController.php',
    'app/Models/Company.php',
    'app/Http/Controllers/Masters/AccountController.php',
    'app/Http/Controllers/Masters/AccountTypeController.php',
    'app/Http/Controllers/Masters/ColorController.php',
    'app/Http/Controllers/Masters/ItemCategoryController.php',
    'app/Http/Controllers/Masters/ItemController.php',
    'app/Http/Controllers/Reports/ReportController.php'
];

foreach ($filesToObfuscate as $file) {
    if (file_exists($file)) {
        obfuscate_file($file);
    } else {
        echo "File not found: $file\n";
    }
}
