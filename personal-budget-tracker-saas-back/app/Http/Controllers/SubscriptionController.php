<?php

namespace App\Http\Controllers;

use App\Models\Subscription;
use Illuminate\Http\Request;

class SubscriptionController extends Controller
{
    //
    public function plans() {
        return response()-> json([
            'plans' => [
                ['name' => 'free', 'price' => 0],
                ['name' => 'pro', 'price' => 10],
            ]
        ]);
    }

    public function subscribe(Request $request){
        $request->validate([
            'plan' => 'required|in:free, pro'
        ]);

        $user = $request->user();
        $subscription = Subscription::updateOrCreate(
            ['user_id' =>$user->id],
            [
                'plan' => $request->plan,
                'status' => 'active',
                'start_date' => now(),
                'end_date' => now()->addMonth(),
            ]
        );

        return response()->json(['message' => 'Subscribed Successfully', 'subscription'=> $subscription]);
    }

    public function cancel(Request $request) {
        $subscription = $request->user()->subscription;

        if(!$subscription){
            return response()->json(['message' => 'No active subscription'], 404);
        }
        $subscription->update(['status' => 'canceled']);

        return response()->json(['message' => 'Subscription canceled']);
    }
}
