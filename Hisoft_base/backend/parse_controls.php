<?php
$content = file_get_contents('../Entissue_sch.frm');
$lines = explode("\n", $content);

// Let's print out lines around the definition of Textboxes and Labels
$currentControl = "";
$controlDef = [];
foreach ($lines as $i => $line) {
    $trimmed = trim($line);
    if (preg_match('/^Begin VB\.(\w+)\s+(\w+)/i', $trimmed, $m)) {
        $currentControl = $m[1] . " " . $m[2];
        $controlDef[$currentControl] = ['line' => $i + 1, 'props' => []];
    } elseif (preg_match('/^End$/i', $trimmed)) {
        // control end, not pop
    } elseif ($currentControl != "" && preg_match('/^(\w+)\s*=\s*(.*)$/i', $trimmed, $m)) {
        $controlDef[$currentControl]['props'][$m[1]] = trim($m[2], '" ');
    }
}

// Let's find labels
foreach ($controlDef as $name => $info) {
    if (strpos($name, "Label") !== false && isset($info['props']['Caption'])) {
        echo "Label $name: Caption = " . $info['props']['Caption'] . "\n";
    }
    if (strpos($name, "TextBox") !== false || strpos($name, "ComboBox") !== false) {
        echo "Input $name\n";
    }
}
