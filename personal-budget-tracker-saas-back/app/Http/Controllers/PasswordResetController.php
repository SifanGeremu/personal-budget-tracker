<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Auth\Events\PasswordReset;
use Illuminate\Support\Str;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Password;
use Illuminate\Validation\ValidationException;

class PasswordResetController extends Controller
{
    public function sendResetLinkEmail(Request $request){
        $request->validate(['email'=> 'required|email']);
        $status = Password::sendResetLink(
            $request->only('email')
        );
        if($status === Password::RESET_LINK_SENT) {
            return response()->json(['message' => __($status)]);
        } 

        throw ValidationException::withMessages([
                'email' => [__($status)],
        ]);
    }

    public function reset(Request $request) {
        $request-> validate([
            'password' => 'required|min:6|confirmed',
        ]);

        $credentials = [
            'email' => $request->query('email'),
            'token' => $request->query('token'),
            'password' => $request->password,
            'password_confirmation'=> $request->password_confirmation,
        ];


        $status = Password::reset(
            $credentials,
            function (User $user, string $password) {
                $user->forceFill([
                    'password' => Hash::make($password),
                    'remember_token' => Str::random(16),
                ])->save();

                event(new PasswordReset($user));
            }
        );

        if ($status === Password::PASSWORD_RESET) {
            return response()->json(['message' => __($status)]);
        }

        throw ValidationException::withMessages([
            'email' => [__($status)],
        ]);

    }
}
