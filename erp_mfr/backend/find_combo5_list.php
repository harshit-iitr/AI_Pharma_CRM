<?php
$content = file_get_contents('../Entissue_sch.frm');
$lines = explode("\n", $content);

$found = [];
foreach ($lines as $i => $line) {
    if (stripos($line, "Combo5") !== false) {
        $found[] = ($i + 1) . ": " . trim($line);
    }
}
print_r($found);
