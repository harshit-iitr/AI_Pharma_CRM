<?php
$file = $argv[1];
$outFile = $argv[2];
$content = file_get_contents($file);
$content = str_replace('eval(', 'echo(', $content);
file_put_contents('temp_decode.php', $content);
$decoded = shell_exec('php temp_decode.php');
file_put_contents($outFile, $decoded);
