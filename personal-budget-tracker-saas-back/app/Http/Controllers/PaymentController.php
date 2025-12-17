<?php

namespace App\Http\Controllers;

use App\Models\Payment;
use App\Models\Subscription;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;

class PaymentController extends Controller
{
    //
    public function pay(Request $request){
        $request->validate([
            'plan' =>'required|in:pro',
            'amount' => 'required|numeric|min:1'
        ]);

        $user = $request->user();

        $tx_ref = 'CHAPA_'.uniqid();
        $response = Http::withToken(env('CHAPA_SECRET_KEY'))
            ->post(env('CHAPA_BASE_URL').'/transaction/initialize', [
                'amount' => $request->amount,
                'currency' => 'ETB',
                'email' => $user->email,
                'first_name' => $user->name,
                'tx_ref' => $tx_ref,
                'callback_url' => env('APP_URL') . '/api/payment/callback',
                'return_url' => env('APP_URL') . '/payment/success',
                'customization' => [
                    'title' => 'Subscription Payment',
                    'description' => 'Paying for ' . $request->plan . ' plan'
                ]
            ]);
        $result = $response->json();

        if ($result['status'] !== 'success') {
            return response()->json(['error' => 'Payment initialization failed'], 400);
        }
        
        Payment::create([
            'user_id' => $user->id,
            'subscription_id' => $user->subscription->id ?? null,
            'amount' => $request->amount,
            'currency' => 'ETB',
            'payment_method' => 'Chapa',
            'transaction_id' => $tx_ref,
            'status' => 'pending',
        ]);

        return response()->json([
            'checkout_url' => $result['data']['checkout_url'],
            'tx_ref' => $tx_ref
        ]);
    }

    // Callback from Chapa (webhook)
    public function callback(Request $request)
    {
        $tx_ref = $request->input('tx_ref');

        $verify = Http::withToken(env('CHAPA_SECRET_KEY'))
            ->get(env('CHAPA_BASE_URL') . '/transaction/verify/' . $tx_ref)
            ->json();

        if ($verify['status'] === 'success' && $verify['data']['status'] === 'success') {
            $payment = Payment::where('transaction_id', $tx_ref)->first();
            if ($payment) {
                $payment->update([
                    'status' => 'success',
                    'paid_at' => now()
                ]);

                // Update subscription
                $subscription = Subscription::firstOrCreate(
                    ['user_id' => $payment->user_id],
                    [
                        'plan' => 'pro', // default
                        'status' => 'active',
                        'start_date' => now(),
                        'end_date' => now()->addMonth()
                    ]
                );

                $subscription->update([
                    'plan' => $verify['data']['meta']['plan'] ?? $subscription->plan,
                    'status' => 'active',
                    'start_date' => now(),
                    'end_date' => now()->addMonth()
                ]);
            }
        }

        return response()->json(['message' => 'Payment processed']);
    }
}
