<?php
$tables = ['items', 'item_categories', 'colors', 'account_types', 'accounts'];
foreach($tables as $t) {
    echo $t . ': ';
    echo json_encode(DB::table($t)->where('company_id', 9)->get());
    echo "\n";
}
