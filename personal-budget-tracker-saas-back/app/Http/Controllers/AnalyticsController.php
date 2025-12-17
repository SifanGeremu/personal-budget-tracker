<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Transaction;
use App\Models\Category;
use Barryvdh\DomPDF\Facade\Pdf;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Response;

class AnalyticsController extends Controller
{

    public function monthlySummary(Request $request)
    {
        $month = $request->query('month', now()->month);
        $year = $request->query('year', now()->year);

        $transactions = Transaction::whereYear('transaction_date', $year)
            ->whereMonth('transaction_date', $month)
            ->get();

        $income = $transactions->where('type', 'income')->sum('amount');
        $expenses = $transactions->where('type', 'expense')->sum('amount');

        return response()->json([
            'month' => "$year-$month",
            'income' => $income,
            'expenses' => $expenses,
            'net' => $income - $expenses,
        ]);
    }

    /**
     * Spending Trends by Category (for charts)
     */
    public function spendingTrends(Request $request)
    {
        $year = $request->query('year', now()->year);

        $trends = DB::table('transactions')
            ->join('categories', 'transactions.category_id', '=', 'categories.id')
            ->select(
                'categories.name as category_name',
                DB::raw('EXTRACT(MONTH FROM transactions.transaction_date) as month'),
                DB::raw('SUM(transactions.amount) as total')
            )
            ->whereYear('transactions.transaction_date', $year)
            ->where('transactions.type', 'expense')
            ->groupBy('categories.name', 'month')
            ->orderBy('month')
            ->get();

        return response()->json($trends);
    }

    /**
     * Export Transactions as CSV
     */
    public function exportCsv()
    {
        $transactions = Transaction::with(['user', 'category'])->get();

        $filename = 'transactions.csv';
        $handle = fopen('php://memory', 'w');
        fputcsv($handle, ['ID', 'User', 'Category', 'Type', 'Amount', 'Date']);

        foreach ($transactions as $t) {
            fputcsv($handle, [
                $t->id,
                $t->user->name ?? 'Unknown',
                $t->category->name ?? 'Uncategorized',
                $t->type,
                $t->amount,
                $t->transaction_date,
            ]);
        }

        rewind($handle);

        $headers = [
            'Content-Type' => 'text/csv; charset=UTF-8',
            'Content-Disposition' => "attachment; filename=\"$filename\"",
        ];

        return Response::stream(function () use ($handle) {
            fpassthru($handle);
        }, 200, $headers);
    }

    public function exportPdf()
    {
        $transactions = Transaction::with(['user', 'category'])->get();
        $pdf = Pdf::loadView('reports.transactions', compact('transactions'));
        return $pdf->download('transactions.pdf');
    }
}
