<?php
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\Manufacturing\StockChallanController;
use App\Http\Controllers\Masters\AccountController;
use App\Http\Controllers\Masters\ItemController;
use App\Http\Controllers\Masters\ColorController;
use App\Http\Controllers\Masters\ItemCategoryController;
use App\Http\Controllers\Masters\AccountTypeController;
use App\Http\Controllers\Masters\SizeController;
use App\Http\Controllers\Sales\SalesChallanController;
use App\Http\Controllers\Transactions\VoucherController;
use App\Http\Controllers\Admin\UserController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

// Root HIS Website (React SPA) — fallback to ERP login when frontend/dist is hosted separately
Route::get('/', function () {
    $indexPath = base_path('../frontend/dist/index.html');
    if (file_exists($indexPath)) {
        return response()->file($indexPath, ['Content-Type' => 'text/html; charset=UTF-8']);
    }
    return redirect()->route('login');
});

// ERP Manufacturing Application under /erp prefix
Route::prefix('erp')->group(function () {
    Route::get('/', function () {
        return redirect()->route('login');
    });

Route::middleware('auth')->group(function () {
    Route::get('/dashboard', function (\Illuminate\Http\Request $request) {
        return Inertia::render('Dashboard');
    })->name('dashboard');

    Route::get('/pending-approval', function () {
        return Inertia::render('PendingApproval');
    })->name('pending.approval');

    Route::middleware('approved')->group(function () {
        
        // Admin active company switch
        Route::post('/set-active-company', function (\Illuminate\Http\Request $request) {
            $request->validate(['company_id' => 'nullable|exists:companies,id']);
            session(['active_company_id' => $request->company_id]);
            return back();
        })->name('set-active-company');

        // Admin Routes
        Route::get('/admin/users', [UserController::class, 'index'])->name('admin.users.index');
        Route::put('/admin/users/{user}', [UserController::class, 'update'])->name('admin.users.update');
        Route::delete('/admin/users/{user}', [UserController::class, 'destroy'])->name('admin.users.destroy');
        
        Route::resource('/admin/companies', App\Http\Controllers\Admin\CompanyController::class)
             ->except(['create', 'show', 'edit'])
             ->names('admin.companies');

        Route::get('/admin/menu-permissions', [App\Http\Controllers\Admin\MenuPermissionController::class, 'index'])->name('admin.menu-permissions.index');
        Route::post('/admin/menu-permissions', [App\Http\Controllers\Admin\MenuPermissionController::class, 'store'])->name('admin.menu-permissions.store');

        Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');

    // Manufacturing
    Route::get('manufacturing/stock-challans/lookup/ready-finished', [StockChallanController::class, 'lookupReadyFinished'])->name('manufacturing.stock-challans.lookup.ready-finished');
    Route::get('manufacturing/stock-challans/lookup/cloth-stock', [StockChallanController::class, 'lookupClothStock'])->name('manufacturing.stock-challans.lookup.cloth-stock');
    Route::get('manufacturing/stock-challans/lookup/cloth-stock-for-cutting', [StockChallanController::class, 'lookupClothStockForCutting'])->name('manufacturing.stock-challans.lookup.cloth-stock-for-cutting');
    Route::get('manufacturing/stock-challans/lookup/cutting-numbers', [StockChallanController::class, 'lookupCuttingNumbersForChallan'])->name('manufacturing.stock-challans.lookup.cutting-numbers');
    Route::get('manufacturing/stock-challans/lookup/cutting-stock-for-stitching', [StockChallanController::class, 'lookupCuttingStockForStitching'])->name('manufacturing.stock-challans.lookup.cutting-stock-for-stitching');
    Route::get('manufacturing/stock-challans/lookup/stitching-numbers', [StockChallanController::class, 'lookupStitchingNumbersForChallan'])->name('manufacturing.stock-challans.lookup.stitching-numbers');
    Route::get('manufacturing/stock-challans/lookup/stitching-items', [StockChallanController::class, 'lookupStitchingItemsForReady'])->name('manufacturing.stock-challans.lookup.stitching-items');
    Route::get('manufacturing/stock-challans/lookup/design-barcodes', [StockChallanController::class, 'lookupDesignBarcodes'])->name('manufacturing.stock-challans.lookup.design-barcodes');
    Route::get('manufacturing/stock-challans/lookup/rec-cutting-numbers', [StockChallanController::class, 'lookupRecCuttingNumbersForChallan'])->name('manufacturing.stock-challans.lookup.rec-cutting-numbers');
    Route::get('manufacturing/stock-challans/lookup/rec-cutting-stock-for-stitching', [StockChallanController::class, 'lookupRecCuttingStockForStitching'])->name('manufacturing.stock-challans.lookup.rec-cutting-stock-for-stitching');
    Route::get('manufacturing/stock-challans/lookup/cutting-stock-for-rec-cutting', [StockChallanController::class, 'lookupCuttingStockForRecCutting'])->name('manufacturing.stock-challans.lookup.cutting-stock-for-rec-cutting');
    Route::get('manufacturing/stock-challans/lookup/stitching-stock-for-rec-stitching', [StockChallanController::class, 'lookupStitchingStockForRecStitching'])->name('manufacturing.stock-challans.lookup.stitching-stock-for-rec-stitching');
    Route::get('manufacturing/stock-challans/lookup/rec-stitching-numbers', [StockChallanController::class, 'lookupRecStitchingNumbersForChallan'])->name('manufacturing.stock-challans.lookup.rec-stitching-numbers');
    Route::get('manufacturing/stock-challans/lookup/rec-stitching-stock-for-pressing', [StockChallanController::class, 'lookupRecStitchingStockForPressing'])->name('manufacturing.stock-challans.lookup.rec-stitching-stock-for-pressing');
    Route::get('manufacturing/stock-challans/lookup/pressing-numbers', [StockChallanController::class, 'lookupPressingNumbersForChallan'])->name('manufacturing.stock-challans.lookup.pressing-numbers');
    Route::get('manufacturing/stock-challans/lookup/pressing-stock-for-rec-pressing', [StockChallanController::class, 'lookupPressingStockForRecPressing'])->name('manufacturing.stock-challans.lookup.pressing-stock-for-rec-pressing');
    Route::get('manufacturing/stock-challans/lookup/rec-pressing-numbers', [StockChallanController::class, 'lookupRecPressingNumbersForChallan'])->name('manufacturing.stock-challans.lookup.rec-pressing-numbers');
    Route::get('manufacturing/stock-challans/lookup/rec-pressing-stock-for-packing', [StockChallanController::class, 'lookupRecPressingStockForPacking'])->name('manufacturing.stock-challans.lookup.rec-pressing-stock-for-packing');
    Route::get('manufacturing/stock-challans/lookup/packing-numbers', [StockChallanController::class, 'lookupPackingNumbersForChallan'])->name('manufacturing.stock-challans.lookup.packing-numbers');
    Route::get('manufacturing/stock-challans/lookup/packing-stock-for-rec-packing', [StockChallanController::class, 'lookupPackingStockForRecPacking'])->name('manufacturing.stock-challans.lookup.packing-stock-for-rec-packing');
    Route::get('manufacturing/stock-challans/lookup/rec-packing-numbers', [StockChallanController::class, 'lookupRecPackingNumbersForChallan'])->name('manufacturing.stock-challans.lookup.rec-packing-numbers');

    Route::get('manufacturing/stock-challans/export-pending', [StockChallanController::class, 'exportPending'])->name('manufacturing.stock-challans.export-pending');

    Route::resource('manufacturing/stock-challans', StockChallanController::class)
        ->names('manufacturing.stock-challans');


    // Masters
    Route::group(['prefix' => 'masters', 'as' => 'masters.'], function () {
        Route::resource('accounts', AccountController::class);
        Route::resource('items', ItemController::class);
        Route::resource('colors', ColorController::class);
        Route::resource('sizes', SizeController::class);
        Route::resource('categories', ItemCategoryController::class);
        Route::resource('account-types', AccountTypeController::class);
    });

    // Sales
    Route::get('sales/challans/lr-entry', [SalesChallanController::class, 'lrEntryIndex'])->name('sales.challans.lr-entry');
    Route::post('sales/challans/{challan}/lr-entry', [SalesChallanController::class, 'lrEntryUpdate'])->name('sales.challans.lr-entry.update');
    Route::resource('sales/challans', SalesChallanController::class)
        ->names('sales.challans');
    Route::resource('sales/invoices', App\Http\Controllers\Sales\SalesBillController::class)
        ->names('sales.invoices');
    Route::resource('sales/returns', App\Http\Controllers\Sales\SalesReturnController::class)
        ->names('sales.returns');

    // Transactions (Cash & Bank Vouchers)
    Route::resource('transactions/vouchers', VoucherController::class)
        ->names('transactions.vouchers');
    Route::resource('transactions/journals', App\Http\Controllers\Transactions\JournalVoucherController::class)
        ->names('transactions.journals');

    // Reports
    Route::group(['prefix' => 'reports', 'as' => 'reports.'], function () {
        Route::get('sales-register', [App\Http\Controllers\Reports\ReportController::class, 'salesRegister'])->name('sales-register');
        Route::get('cloth-stock', [App\Http\Controllers\Reports\ReportController::class, 'clothStock'])->name('cloth-stock');
        Route::get('finished-goods-stock', [App\Http\Controllers\Reports\ReportController::class, 'finishedGoodsStock'])->name('finished-goods-stock');
        Route::get('accounts', [App\Http\Controllers\Reports\ReportController::class, 'accountsList'])->name('accounts');
        Route::get('ledger/{account}', [App\Http\Controllers\Reports\ReportController::class, 'ledger'])->name('ledger');
        Route::get('manufacturing-accounts', [App\Http\Controllers\Reports\ReportController::class, 'manufacturingAccountsList'])->name('manufacturing-accounts');
        Route::get('manufacturing-ledger/{account}', [App\Http\Controllers\Reports\ReportController::class, 'manufacturingLedger'])->name('manufacturing-ledger');
        
        // New Reports
        Route::get('gst-report', [App\Http\Controllers\Reports\GstReportController::class, 'index'])->name('gst-report');
        Route::get('gst-report/export', [App\Http\Controllers\Reports\GstReportController::class, 'export'])->name('gst-report.export');
        Route::get('commissions', [App\Http\Controllers\Reports\CommissionReportController::class, 'index'])->name('commissions');
        
        // Financial Reports
        Route::get('trial-balance', [App\Http\Controllers\Reports\FinancialReportController::class, 'trialBalance'])->name('trial-balance');
        Route::get('profit-and-loss', [App\Http\Controllers\Reports\FinancialReportController::class, 'profitAndLoss'])->name('profit-and-loss');
        Route::get('balance-sheet', [App\Http\Controllers\Reports\FinancialReportController::class, 'balanceSheet'])->name('balance-sheet');
    });

    // Purchases
    Route::resource('purchases/bills', App\Http\Controllers\Purchases\PurchaseBillController::class)
        ->names('purchases');

    Route::get('clear-all-caches-shared', function () {
        \Illuminate\Support\Facades\Artisan::call('route:clear');
        \Illuminate\Support\Facades\Artisan::call('config:clear');
        \Illuminate\Support\Facades\Artisan::call('cache:clear');
        \Illuminate\Support\Facades\Artisan::call('view:clear');
        return "All caches cleared successfully!";
    })->name('clear-caches');

        Route::get('debug-accounts-500', function (\Illuminate\Http\Request $request) {
            abort_unless(app()->environment('local'), 403);
            try {
                $controller = app()->make(\App\Http\Controllers\Manufacturing\StockChallanController::class);
                // Simulate the request for create?type=stitching
                $request->merge(['type' => 'stitching']);
                return $controller->create($request);
            } catch (\Throwable $e) {
                return "ERROR: " . $e->getMessage() . "<br>FILE: " . $e->getFile() . "<br>LINE: " . $e->getLine();
            }
        });
    });
});

    require __DIR__.'/auth.php';
});

// Fallback for HIS Website client-side routes (excluding api/, erp/, up, sanctum/)
Route::get('/{any}', function () {
    $indexPath = base_path('../frontend/dist/index.html');
    if (file_exists($indexPath)) {
        return response()->file($indexPath, ['Content-Type' => 'text/html; charset=UTF-8']);
    }
    return redirect()->route('login');
})->where('any', '^(?!api/|erp(?:/|$)|up$|sanctum/).*$');
