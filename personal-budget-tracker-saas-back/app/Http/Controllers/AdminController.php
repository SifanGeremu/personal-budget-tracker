<?php

namespace App\Http\Controllers;

use App\Models\Payment;
use App\Models\Subscription;
use App\Models\User;
use App\Models\SystemLog;

use Exception;
use Illuminate\Support\Facades\Auth;

class AdminController extends Controller
{
   
    public function users() {
        return response()->json(User::with('subscription')->get());
    }

    
    public function getUserById($id) {
        try {
            $user = User::find($id);

            if (!$user) {
                return response()->json(['message' => "User not found"], 404);
            }

            return response()->json($user);
        } catch (Exception $e) {
            return response()->json(['error' => 'Failed to fetch user', 'details' => $e->getMessage()], 500);
        }
    }

    public function changeRole($id) {
        try {
            $user = User::find($id);

            if (!$user) {
                return response()->json(['message' => 'User not found'], 404);
            }

            // Toggle role: if admin, demote to user; if user, promote to admin
            $newRole = $user->role === 'admin' ? 'user' : 'admin';
            $user->role = $newRole;
            $user->save();

            // Log the action
            SystemLog::create([
                'admin_id' => Auth::id(),
                'action' => 'Changed User Role',
                'details' => json_encode(['user_id' => $user->id, 'new_role' => $newRole]),
            ]);

            return response()->json([
                'message' => "User role changed to {$newRole} successfully",
                'user' => $user
            ]);
        } catch (Exception $e) {
            return response()->json(['error' => 'Failed to change user role', 'details' => $e->getMessage()], 500);
        }
    }

    
    public function adminDestroy($id) {
        try {
            $user = User::find($id);
            if (!$user) return response()->json(['message' => 'User not found'], 404);

            $user->delete();

            // Log the action
            SystemLog::create([
                'admin_id' => Auth::id(),
                'action' => 'Deleted User',
                'details' => json_encode(['user_id' => $id]),
            ]);

            return response()->json(['message' => 'User deleted successfully']);
        } catch (Exception $e) {
            return response()->json(['error' => 'Failed to delete user', 'details' => $e->getMessage()], 500);
        }
    }

    
    public function subscriptions()
    {
        return response()->json(Subscription::with('user')->get());
    }

  
    public function revenue()
    {
        $totalRevenue = Payment::where('status', 'success')->sum('amount');
        $monthlyRevenue = Payment::where('status', 'success')
            ->whereMonth('paid_at', now()->month)
            ->sum('amount');

        $activeSubs = Subscription::where('status', 'active')->count();
        $canceledSubs = Subscription::where('status', 'canceled')->count();

        $totalUsers = User::count();
        $activeUsers = User::whereHas('subscription', function ($q) {
            $q->where('status', 'active');
        })->count();

        return response()->json([
            'total_revenue' => $totalRevenue,
            'monthly_revenue' => $monthlyRevenue,
            'active_subscriptions' => $activeSubs,
            'canceled_subscriptions' => $canceledSubs,
            'total_users' => $totalUsers,
            'active_users' => $activeUsers,
        ]);
    }

    public function logs()
    {
        $logs = SystemLog::with('admin:id,name,email')->latest()->get();
        return response()->json($logs);
    }
}
