<?php

namespace App\Http\Controllers;

use App\Models\Category;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Validation\Rule;

class CategoryController extends Controller
{
    // List all categories for the user + system defaults
    public function index()
    {
        $userId = Auth::id();

        $categories = Category::where(function($q) use ($userId) {
            $q->where('user_id', $userId)
              ->orWhere('is_default', true);
        })->get();

        return response()->json($categories);
    }

    // Create a new category
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'nullable|string|max:500',
        'color' => 'nullable|string|max:50',
        'icon' => 'nullable|string|max:100',
        ]);

        $category = Category::create([
            'name' => $validated['name'],
            'user_id' => Auth::id(),
            'is_default' => false,
        ]);

        return response()->json($category, 201);
    }

    // Update a category
   public function update(Request $request, Category $category)
{
    if ($category->user_id !== auth()->id()) {
        return response()->json(['message' => 'Not found.'], 404);
    }

    $validated = $request->validate([
        'name' => 'required|string|max:255',
        'description' => 'nullable|string|max:500',
        'color' => 'nullable|string|max:50',
        'icon' => 'nullable|string|max:100',
    ]);

    $category->update($validated);

    return response()->json($category, 200);
}


    // Delete a category
    public function destroy($id)
    {
        $category = Category::where('id', $id)
            ->where('user_id', Auth::id()) // Only user-owned categories
            ->firstOrFail();

        //check if category has transactions
        if ($category->transactions()->exists()) {
            return response()->json([
                'message' => 'Cannot delete category with transactions.'
            ], 400);
        }

        $category->delete();

        return response()->json(['message' => 'Category deleted successfully.']);
    }
}
