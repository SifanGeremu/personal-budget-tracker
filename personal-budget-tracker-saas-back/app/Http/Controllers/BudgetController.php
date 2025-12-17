<?php

namespace App\Http\Controllers;

use App\Models\Budget;
use App\Models\Transaction;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class BudgetController extends Controller
{
    //

    public function store(Request $request) {
        $budget = Budget::create([
            'user_id' => Auth::id(),
            'category_id' => $request->category_id,
            'amount_limit' => $request->amount_limit,
            'start_date' => $request->start_date,
            'end_date' => $request->end_date
        ]);
        return response()->json($budget, 201);
    }

    public function index() {
        return Budget::where('user_id',Auth::id())->get();
    }

    public function progress($id) {
        $budget = Budget::where('user_id', Auth::id())->findOrFail($id);
        $spent = Transaction::where('user_id', Auth::id())
            ->where('category_id', $budget->category_id)
            ->whereBetween('transaction_date', [$budget->start_date, $budget->end_date])
            ->sum('amount');

        return response()->json([
            'budget' => $budget,
            'spent' => $spent,
            'remaining' => $budget->amount_limit - $spent,
        ]);
    }

    public function destroy($id) {
        $budget = Budget::where('user_id', Auth::id())->findOrFail($id);
        $budget->delete();
        return response()->json(['message' => 'Budget deleted successfully.']);
    }
}
