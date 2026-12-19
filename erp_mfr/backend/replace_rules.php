<?php
$files = [
    'app/Http/Controllers/Masters/ItemCategoryController.php',
    'app/Http/Controllers/Masters/AccountController.php',
    'app/Http/Controllers/Masters/AccountTypeController.php',
    'app/Http/Controllers/Masters/ColorController.php'
];

foreach ($files as $file) {
    $content = file_get_contents($file);
    // Replace update rules (with ignore)
    $content = preg_replace('/Rule::unique\((.*?)\)->ignore\((.*?)\)->where\(fn \(\$query\).*?\)/', '\\App\\Models\\Company::uniqueRule($1, $2)', $content);
    // Replace store rules (without ignore)
    $content = preg_replace('/Rule::unique\((.*?)\)->where\(fn \(\$query\).*?\)/', '\\App\\Models\\Company::uniqueRule($1)', $content);
    file_put_contents($file, $content);
    echo "Replaced in $file\n";
}
