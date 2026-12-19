<?php
$content = file_get_contents('../Entissue_sch.frm');
$lines = explode("\n", $content);

// Let's find all occurrences of TextX.Text where X is 1 to 40
for ($x = 1; $x <= 40; $x++) {
    $found = [];
    foreach ($lines as $i => $line) {
        if (stripos($line, "Text" . $x . ".Text") !== false) {
            $found[] = ($i + 1) . ": " . trim($line);
        }
    }
    if (!empty($found)) {
        echo "=== Text{$x}.Text references ===\n";
        print_r(array_slice($found, 0, 15));
        echo "\n";
    }
}
