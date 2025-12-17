<?php

namespace App\Http\Controllers;

use App\Models\Bill;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class BillController extends Controller
{

    public function store(Request $request) {
        $bill = Bill::create([
            'user_id' => Auth::id(),
            'category_id' => $request->category_id,
            'name' => $request->name,
            'amount' => $request->amount,
            'due_date' => $request->due_date,
            'status' => 'pending'
        ]);
        return response()->json($bill, 201);
    }

    public function index() {
        $bills = Bill::where('user_id', Auth::id())->get();

        foreach ($bills as $bill) {
            if ($bill->status === 'pending' && $bill->is_overdue) {
                $bill->update(['status' => 'overdue']);
            }
        }

        return response()->json($bills);
    }

    public function markPaid($id) {
        $bill = Bill::where('user_id', Auth::id())->findOrFail($id);
        $bill->update(['status' => 'paid']);
        return response()->json($bill);
    }

    public function destroy($id) {
        $bill = Bill::where('user_id', Auth::id())->findOrFail($id);
        $bill->delete();
        return response()->json(['message' => 'Bill deleted successfully.']);
    }
}
