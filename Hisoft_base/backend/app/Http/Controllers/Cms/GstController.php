<?php

namespace App\Http\Controllers\Cms;

use App\Http\Controllers\Controller;

use App\Models\Cms\GstAnnuPort;
use Illuminate\Http\Request;

class GstController extends Controller
{
    public function storeOrUpdate(Request $request)
    {
        $currentUser = $request->user();
        if (!$currentUser || $currentUser->role !== 'admin') {
            return response()->json(['message' => 'Unauthorized. Only admins can manage GST.'], 403);
        }

        $data = $request->validate([
            'mth' => 'required',
            'yr' => 'required',
            'taxable' => 'required|numeric',
            'igst' => 'required|numeric',
            'sgst' => 'required|numeric',
            'cgst' => 'required|numeric',
            'bill_amount' => 'required|numeric',
        ]);

        $record = GstAnnuPort::where('mth', $data['mth'])
                    ->where('yr', $data['yr'])
                    ->first();

        if ($record) {
            $record->update($data);
            return response()->json(['message' => 'Updated', 'data' => $record]);
        } else {
            $new = GstAnnuPort::create($data);
            return response()->json(['message' => 'Inserted', 'data' => $new]);
        }
    }

    public function index(Request $request)
    {
        $currentUser = $request->user();
        if (!$currentUser || $currentUser->role !== 'admin') {
            return response()->json(['message' => 'Unauthorized. Only admins can view GST.'], 403);
        }

        return GstAnnuPort::latest()->get();
    }
}