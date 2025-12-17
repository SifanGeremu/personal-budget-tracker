<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\BillController;
use App\Http\Controllers\UserController;
use App\Http\Controllers\AdminController;
use App\Http\Controllers\BudgetController;
use App\Http\Controllers\PaymentController;
use App\Http\Controllers\CategoryController;
use App\Http\Controllers\AnalyticsController;
use App\Http\Controllers\TransactionController;
use App\Http\Controllers\SubscriptionController;
use App\Http\Controllers\PasswordResetController;

// Public routes
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);
Route::post('/forgot-password', [PasswordResetController::class, 'sendResetLinkEmail']);
Route::post('/reset-password', [PasswordResetController::class, 'reset']);

// Analytics routes 
Route::prefix('analytics')->middleware('auth:sanctum')->group(function () {
    Route::get('/monthly-summary', [AnalyticsController::class, 'monthlySummary']);
    Route::get('/spending-trends', [AnalyticsController::class, 'spendingTrends']);
    Route::get('/export/csv', [AnalyticsController::class, 'exportCsv']);
    Route::get('/export/pdf', [AnalyticsController::class, 'exportPdf']);
});

// Authenticated routes
Route::middleware('auth:sanctum')->group(function() {

    // User auth actions
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/user', [UserController::class, 'profile']);
    Route::patch('/user', [UserController::class, 'update']);
    Route::delete('/user', [UserController::class, 'destroy']);

    // Categories 
    Route::apiResource('categories', CategoryController::class);

    // Transactions 
    Route::apiResource('transactions', TransactionController::class);

    // Bills
    Route::get('/bills', [BillController::class, 'index']);
    Route::post('/bills', [BillController::class, 'store']);
    Route::patch('/bills/{id}/mark-paid', [BillController::class, 'markPaid']);

    // Budgets
    Route::get('/budgets', [BudgetController::class, 'index']);
    Route::post('/budgets', [BudgetController::class, 'store']);
    Route::get('/budgets/{id}/progress', [BudgetController::class, 'progress']);


    // Admin actions
    Route::middleware('role:admin')->prefix('admin')->group(function () {
        Route::get('/users', [AdminController::class, 'users']);
        Route::get('/users/{id}', [AdminController::class, 'getUserById']);
        Route::post('/users/{id}/role', [AdminController::class, 'changeRole']);
        Route::delete('/users/{id}', [AdminController::class, 'adminDestroy']);
        Route::get('/subscriptions', [AdminController::class, 'subscriptions']);
        Route::get('/revenue', [AdminController::class, 'revenue']);
        Route::get('/log', [AdminController::class, 'logs']);
    });
});
//subscription routes
Route::middleware('auth:sanctum')->prefix('subscriptions')->group(function () {
    Route::get('/plans',[SubscriptionController::class, 'plans']);
    Route::post('/subscribe', [SubscriptionController::class, 'subscribe']);
    Route::post('/cancel', [SubscriptionController::class, 'cancel']);
});

//Payment Routes
Route::middleware('auth:sanctum')->group(function () {
    Route::post('/payment/pay', [PaymentController::class, 'pay']);
});
Route::post('/payment/callback', [PaymentController::class, 'callback']);

