<?php

namespace App\Http\Controllers;

use App\Models\User;
use App\Models\Paciente;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rules;
use Inertia\Inertia;

class AuthController extends Controller
{
    public function create()
    {
        return Inertia::render('Auth/Register');
    }

    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:users',
            'cpf' => 'required|string|max:14|unique:users',
            'phone' => 'required|string|max:20',
            'password' => ['required', 'confirmed', Rules\Password::defaults()],
            'child_name' => 'nullable|string|max:255',
            'child_birth_date' => 'nullable|required_with:child_name|date',
            'child_observations' => 'nullable|string',
        ]);

        $cleanCpf = preg_replace('/\D/', '', $request->cpf);

        $user = User::create([
            'name' => $request->name,
            'email' => $request->email,
            'cpf' => $cleanCpf,
            'phone' => $request->phone,
            'password' => Hash::make($request->password),
        ]);

        if ($request->child_name) {
            Paciente::create([
                'user_id' => $user->id,
                'nome' => $request->child_name,
                'data_nascimento' => $request->child_birth_date,
                'observacoes' => $request->child_observations,
            ]);
        }

        Auth::login($user);

        return redirect()->route('home');
    }

    public function createLogin()
    {
        return Inertia::render('Auth/Login');
    }

    public function storeLogin(Request $request)
    {
        $request->validate([
            'login' => ['required', 'string'],
            'password' => ['required'],
        ]);

        $loginType = filter_var($request->login, FILTER_VALIDATE_EMAIL) ? 'email' : 'cpf';

        $login = $request->login;
        if ($loginType === 'cpf') {
            $login = preg_replace('/\D/', '', $login);
        }

        $credentials = [
            $loginType => $login,
            'password' => $request->password,
        ];

        $user = User::where($loginType, $login)->first();

        if (!$user) {
            return back()->withErrors([
                'login' => 'Usuário não encontrado.',
            ])->onlyInput('login');
        }

        if (!Auth::attempt($credentials, $request->remember)) {
            return back()->withErrors([
                'login' => 'Usuário ou senha incorretos.',
            ])->onlyInput('login');
        }

        $request->session()->regenerate();

        return redirect()->intended(route('home'));
    }

    public function destroy(Request $request)
    {
        Auth::logout();

        $request->session()->invalidate();

        $request->session()->regenerateToken();

        return redirect('/');
    }
}
