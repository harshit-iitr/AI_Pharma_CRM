<?php

namespace App\Http\Controllers;

use App\Models\Organization;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class OrganizationController extends Controller
{
    public function register(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'org_name' => 'required|string|max:255',
            'portal_name' => 'required|string|max:255|unique:organizations',
            'contact_number' => 'required|string|max:20',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'status' => 'error',
                'errors' => $validator->errors()
            ], 422);
        }

        $organization = new Organization();
        $organization->org_name = $request->org_name;
        $organization->portal_name = $request->portal_name;
        $organization->contact_number = $request->contact_number;
        $organization->save();

        return response()->json([
            'status' => 'success',
            'message' => 'Organization created successfully',
            'data' => $organization
        ], 201);
    }
}
