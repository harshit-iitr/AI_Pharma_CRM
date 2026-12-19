<?php
$content = file_get_contents('../Entissue_sch.frm');

function search($pattern) {
    global $content;
    echo "Searching for: $pattern\n";
    $lines = explode("\n", $content);
    $found = 0;
    foreach ($lines as $i => $line) {
        if (stripos($line, $pattern) !== false) {
            echo "Line " . ($i + 1) . ": " . trim($line) . "\n";
            $found++;
            if ($found > 30) {
                echo "... too many results ...\n";
                break;
            }
        }
    }
    if ($found === 0) {
        echo "Not found.\n";
    }
    echo "\n";
}

search("TextMatrix");
search("val(");
search("cost");
search("avg");
search("rate");
