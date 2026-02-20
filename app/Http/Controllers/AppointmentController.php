<?php

namespace App\Http\Controllers;

use App\Models\Agendamento;
use App\Models\Availability;
use App\Models\Service;
use App\Models\Paciente;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class AppointmentController extends Controller
{
    public function create()
    {
        \Illuminate\Support\Facades\Log::info('Booking accessed by user: ' . Auth::id());
        $services = Service::where('is_active', true)->get();
        \Illuminate\Support\Facades\Log::info('Services found: ' . $services->count());

        return Inertia::render('Booking/Wizard', [
            'services' => $services,
            'pacientes' => Auth::user()->pacientes,
        ]);
    }

    public function getAvailability(Request $request)
    {
        // Simple mock availability for now to ensure endpoint works
        // Real implementation requires complex date math intersection

        $request->validate([
            'date' => 'required|date',
            'service_id' => 'required|exists:services,id',
        ]);

        $date = Carbon::parse($request->date);

        // Mock slots: 09:00, 10:00, 11:00, 14:00, 15:00, 16:00
        $slots = ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00'];

        // Filter out booked slots
        $booked = Agendamento::whereDate('data_hora', $date)
            ->whereIn('status', ['confirmado', 'pendente'])
            ->get()
            ->map(function ($agendamento) {
            return $agendamento->data_hora->format('H:i');
        })
            ->toArray();

        $available = array_diff($slots, $booked);

        return response()->json(array_values($available));
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'service_id' => 'required|exists:services,id',
            'paciente_id' => 'nullable|exists:pacientes,id',
            'scheduled_at' => 'required|date|after:now',
            'notes' => 'nullable|string',
        ]);

        $agendamento = Agendamento::create([
            'user_id' => Auth::id(),
            'service_id' => $validated['service_id'],
            'paciente_id' => $validated['paciente_id'] ?? null,
            'data_hora' => Carbon::parse($validated['scheduled_at']),
            'status' => 'pendente',
            'notas' => $validated['notes'] ?? null,
        ]);

        return redirect()->route('booking.success', ['id' => $agendamento->id]);
    }

    public function success(Request $request)
    {
        $appointment = null;
        if ($request->id) {
            $appointment = Agendamento::with(['service', 'paciente'])->find($request->id);
        }

        return Inertia::render('Booking/Success', [
            'appointment' => $appointment
        ]);
    }

    public function show($id)
    {
        $appointment = Agendamento::with(['service', 'paciente'])
            ->where('user_id', Auth::id())
            ->findOrFail($id);

        return Inertia::render('Booking/Show', [
            'appointment' => $appointment
        ]);
    }
}
