<?php

use Illuminate\Support\Facades\Route;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Home');
})->name('home');

Route::middleware('guest')->group(function () {
    Route::get('register', [App\Http\Controllers\AuthController::class , 'create'])->name('register');
    Route::post('register', [App\Http\Controllers\AuthController::class , 'store']);
    Route::get('login', [App\Http\Controllers\AuthController::class , 'createLogin'])->name('login');
    Route::post('login', [App\Http\Controllers\AuthController::class , 'storeLogin']);
});

Route::post('logout', [App\Http\Controllers\AuthController::class , 'destroy'])
    ->middleware('auth')
    ->name('logout');

Route::get('/services', [App\Http\Controllers\ServiceController::class , 'index'])->name('services.index');
Route::get('/about', function () {
    return Inertia::render('About');
})->name('about');
Route::get('/contact', function () {
    return Inertia::render('Contact');
})->name('contact');

Route::get('/blog', [App\Http\Controllers\PostController::class , 'index'])->name('blog.index');
Route::get('/blog/{slug}', [App\Http\Controllers\PostController::class , 'show'])->name('blog.show');

Route::middleware(['auth'])->group(function () {
    Route::get('/dashboard', function () {
            return Inertia::render('Dashboard', [
            'appointments' => \App\Models\Agendamento::with('service', 'paciente')
            ->where('user_id', Auth::id())
            ->latest()
            ->get()
            ]);
        }
        )->name('dashboard');

        Route::get('/booking', [App\Http\Controllers\AppointmentController::class , 'create'])->name('booking.create');
        Route::get('/booking/success', [App\Http\Controllers\AppointmentController::class , 'success'])->name('booking.success');
        Route::get('/booking/{id}', [App\Http\Controllers\AppointmentController::class , 'show'])->name('booking.show');
        Route::post('/booking', [App\Http\Controllers\AppointmentController::class , 'store'])->name('booking.store');
        Route::get('/api/availability', [App\Http\Controllers\AppointmentController::class , 'getAvailability'])->name('api.availability');
    });
