<?php

namespace App\Http\Controllers\Cms;

use App\Http\Controllers\Controller;

use App\Models\Cms\User;
use App\Models\Cms\Company;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\ValidationException;

class UserController extends Controller
{
    public function index(Request $request)
    {
        $user = $request->user();
        if ($user->role === 'admin') {
            return User::with('company')->latest('id')->get();
        }

        if ($user->company_id) {
            return User::where('company_id', $user->company_id)->with('company')->latest('id')->get();
        }

        return response()->json([$user]);
    }

    public function store(Request $request)
    {
        $currentUser = $request->user();
        if ($currentUser && in_array($currentUser->role, ['viewer', 'editor', 'user'])) {
            return response()->json(['message' => 'Unauthorized. Only admins and managers can create users.'], 403);
        }
        $currentUser = $request->user();

        $rules = [
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|unique:users,email',
            'password' => 'required|string|min:4',
        ];

        if ($currentUser->role === 'admin') {
            $rules['role'] = 'required|string|in:admin,user,customer,manager,viewer,editor';
            $rules['company_id'] = 'nullable|exists:companies,id';
        }

        $validated = $request->validate($rules);

        $companyId = $currentUser->role === 'admin' 
            ? ($request->company_id ?: null) 
            : $currentUser->company_id;

        $role = $currentUser->role === 'admin' 
            ? $request->role 
            : 'user';

        if ($companyId) {
            $company = Company::findOrFail($companyId);
            $existingUsersCount = User::where('company_id', $companyId)->count();
            $maxLimit = $company->max_users ?: 5;

            if ($existingUsersCount >= $maxLimit) {
                return response()->json([
                    'message' => "Maximum user limit of {$maxLimit} reached for this company."
                ], 422);
            }
        }

        $newUser = User::create([
            'name' => $validated['name'],
            'email' => $validated['email'],
            'password' => $validated['password'],
            'role' => $role,
            'company_id' => $companyId,
        ]);

        return response()->json($newUser->load('company'), 201);
    }

    public function show(Request $request, $id)
    {
        $currentUser = $request->user();
        $user = User::with('company')->findOrFail($id);

        if ($currentUser->role !== 'admin' && $user->company_id !== $currentUser->company_id) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        return response()->json($user);
    }

    public function update(Request $request, $id)
    {
        $currentUser = $request->user();
        if ($currentUser && in_array($currentUser->role, ['viewer'])) {
            return response()->json(['message' => 'Unauthorized.'], 403);
        }

        if ($currentUser && in_array($currentUser->role, ['editor', 'user']) && (int)$currentUser->id !== (int)$id) {
            return response()->json(['message' => 'Unauthorized. You can only edit your own profile.'], 403);
        }

        $user = User::findOrFail($id);
        if ($currentUser->role !== 'admin' && $user->company_id !== $currentUser->company_id) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        $rules = [
            'name' => 'sometimes|required|string|max:255',
            'email' => 'sometimes|required|string|email|unique:users,email,' . $user->id,
            'password' => 'nullable|string|min:4',
            'avatar' => 'nullable',
        ];

        if ($currentUser->role === 'admin') {
            $rules['role'] = 'sometimes|required|string|in:admin,user,customer,manager,viewer,editor';
            $rules['company_id'] = 'nullable|exists:companies,id';
        }

        $validated = $request->validate($rules);

        if (isset($validated['name'])) $user->name = $validated['name'];
        if (isset($validated['email'])) $user->email = $validated['email'];
        if (!empty($validated['password'])) $user->password = $validated['password'];
        
        if ($request->hasFile('avatar')) {
            $file = $request->file('avatar');
            $filename = time() . '_' . preg_replace('/[^A-Za-z0-9_.-]/', '_', $file->getClientOriginalName());
            $destinationPath = public_path('uploads/avatars');
            if (!file_exists($destinationPath)) {
                mkdir($destinationPath, 0777, true);
            }
            $file->move($destinationPath, $filename);
            $user->avatar = '/uploads/avatars/' . $filename;
        } elseif ($request->filled('avatar') && strpos($request->avatar, 'data:image/') === 0) {
            $data = $request->avatar;
            list($type, $data) = explode(';', $data);
            list(, $data)      = explode(',', $data);
            $data = base64_decode($data);
            $filename = time() . '_avatar.png';
            $destinationPath = public_path('uploads/avatars');
            if (!file_exists($destinationPath)) {
                mkdir($destinationPath, 0777, true);
            }
            file_put_contents($destinationPath . '/' . $filename, $data);
            $user->avatar = '/uploads/avatars/' . $filename;
        }

        if ($currentUser->role === 'admin') {
            if (isset($validated['role'])) $user->role = $validated['role'];
            if (array_key_exists('company_id', $validated)) $user->company_id = $validated['company_id'];
        }

        $user->save();

        return response()->json($user->load('company'));
    }

    public function destroy(Request $request, $id)
    {
        $currentUser = $request->user();
        if ($currentUser && in_array($currentUser->role, ['viewer', 'editor', 'user'])) {
            return response()->json(['message' => 'Unauthorized.'], 403);
        }

        $user = User::findOrFail($id);
        if ($currentUser->role !== 'admin' && $user->company_id !== $currentUser->company_id) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        // Prevent self deletion
        if ($currentUser->id === $user->id) {
            return response()->json(['message' => 'Cannot delete currently logged-in user'], 422);
        }

        $user->delete();
        return response()->json(['message' => 'User deleted successfully']);
    }
}
