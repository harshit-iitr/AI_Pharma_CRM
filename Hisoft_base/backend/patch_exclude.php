<?php
$c = file_get_contents('app/Http/Controllers/Manufacturing/StockChallanController.php');
$target = <<<EOT
    public function lookupCuttingNumbersForChallan(Request \$request)
    {
        \$challan_number = \$request->get('challan_number');
        if (empty(\$challan_number)) {
            return response()->json([]);
        }

        \$recCuttingBarcodes = \App\Models\StockChallanItem::whereHas('stockChallan', function (\$q) {
            \$q->where('type', 'rec_cutting');
        })
        ->whereNotNull('barcode')
        ->where('barcode', '!=', '')
        ->pluck('barcode')
        ->toArray();
EOT;

$rep = <<<EOT
    public function lookupCuttingNumbersForChallan(Request \$request)
    {
        \$challan_number = \$request->get('challan_number');
        \$exclude_challan_id = \$request->get('exclude_challan_id');
        if (empty(\$challan_number)) {
            return response()->json([]);
        }

        \$recCuttingBarcodes = \App\Models\StockChallanItem::whereHas('stockChallan', function (\$q) use (\$exclude_challan_id) {
            \$q->where('type', 'rec_cutting');
            if (\$exclude_challan_id) {
                \$q->where('id', '!=', \$exclude_challan_id);
            }
        })
        ->whereNotNull('barcode')
        ->where('barcode', '!=', '')
        ->pluck('barcode')
        ->toArray();
EOT;

$c = str_replace(str_replace("\n", "\r\n", $target), str_replace("\n", "\r\n", $rep), $c);
file_put_contents('app/Http/Controllers/Manufacturing/StockChallanController.php', $c);
echo "Patched successfully.\n";
