<?php
$c = file_get_contents('app/Http/Controllers/Manufacturing/StockChallanController.php');
$target = <<<EOT
    public function lookupCuttingNumbersForChallan(Request \$request)
    {
        \$challan_number = \$request->get('challan_number');
        if (empty(\$challan_number)) {
            return response()->json([]);
        }

        \$cuttingNumbers = StockChallan::where('type', StockChallan::TYPE_CUTTING)
            ->where('lot_number', \$challan_number)
            ->whereNotNull('purchase_number')
            ->distinct()
            ->orderBy('purchase_number')
            ->pluck('purchase_number');

        return response()->json(\$cuttingNumbers);
    }
EOT;

$rep = <<<EOT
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

        \$cuttingNumbers = StockChallan::where('type', StockChallan::TYPE_CUTTING)
            ->where('lot_number', \$challan_number)
            ->whereNotNull('purchase_number')
            ->whereHas('items', function (\$q) use (\$recCuttingBarcodes) {
                \$q->whereNotNull('barcode')
                  ->where('barcode', '!=', '');
                if (!empty(\$recCuttingBarcodes)) {
                    \$q->whereNotIn('barcode', \$recCuttingBarcodes);
                }
            })
            ->distinct()
            ->orderBy('purchase_number')
            ->pluck('purchase_number');

        return response()->json(\$cuttingNumbers);
    }
EOT;

$c = str_replace(str_replace("\n", "\r\n", $target), str_replace("\n", "\r\n", $rep), $c);
file_put_contents('app/Http/Controllers/Manufacturing/StockChallanController.php', $c);
echo "Patched successfully.\n";
