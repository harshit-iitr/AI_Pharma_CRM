<?php

function check_encoded_file($path) {
    $content = file_get_contents($path);
    if (preg_match('/eval\(\\$c\(\\$b\(\\$a\(\'(.*?)\'\)\)\)\);/', $content, $m)) {
        $decoded = str_rot13(gzinflate(base64_decode($m[1])));
        if (strpos($decoded, '?>') === 0) {
            echo "WARNING: File $path starts with ?>\n";
            // print the first 20 chars
            echo substr($decoded, 0, 30) . "\n\n";
        }
    }
}

function process_directory($dir) {
    $files = scandir($dir);
    foreach ($files as $file) {
        if ($file === '.' || $file === '..') {
            continue;
        }
        $path = $dir . DIRECTORY_SEPARATOR . $file;
        if (is_dir($path)) {
            process_directory($path);
        } else if (pathinfo($path, PATHINFO_EXTENSION) === 'php') {
            check_encoded_file($path);
        }
    }
}

$folders = ['app', 'routes'];
foreach ($folders as $folder) {
    $path = __DIR__ . DIRECTORY_SEPARATOR . $folder;
    if (is_dir($path)) {
        process_directory($path);
    }
}
echo "Check complete.\n";
