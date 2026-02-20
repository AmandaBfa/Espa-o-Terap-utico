import React, { useState, useEffect } from 'react';
import { Head, useForm, usePage, Link } from '@inertiajs/react';
import axios from 'axios';

export default function Wizard({ services = [], pacientes = [] }) {
    const { auth } = usePage().props;
    const [step, setStep] = useState(1);
    const [availableSlots, setAvailableSlots] = useState([]);
    const [loadingSlots, setLoadingSlots] = useState(false);

    const { data, setData, post, processing, errors } = useForm({
        service_id: '',
        paciente_id: '',
        date: '',
        time: '',
        scheduled_at: '', // Combined date + time for submission
        notes: '',
    });

    const selectedService = services.find(s => s.id === parseInt(data.service_id));

    useEffect(() => {
        if (data.service_id && data.date) {
            fetchAvailability();
        }
    }, [data.service_id, data.date]);

    const fetchAvailability = async () => {
        setLoadingSlots(true);
        try {
            const response = await axios.get(route('api.availability'), {
                params: {
                    date: data.date,
                    service_id: data.service_id
                }
            });
            setAvailableSlots(response.data);
        } catch (error) {
            console.error("Error fetching slots", error);
            setAvailableSlots([]);
        } finally {
            setLoadingSlots(false);
        }
    };

    const handleDateChange = (e) => {
        setData('date', e.target.value);
        setData('time', ''); // Reset time when date changes
    };

    const handleTimeSelect = (slot) => {
        setData('time', slot);
    };

    const nextStep = () => {
        if (step === 1 && !data.service_id) return;
        if (step === 2 && (!data.date || !data.time)) return;

        if (step === 2) {
            // Combine date and time
            const scheduledAt = `${data.date} ${data.time}:00`;
            setData('scheduled_at', scheduledAt);
        }

        setStep(step + 1);
    };

    const prevStep = () => setStep(step - 1);

    const submit = (e) => {
        e.preventDefault();
        post(route('booking.store'));
    };

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            <Head title="Agendar Consulta" />

            <nav className="bg-white border-b border-gray-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-16">
                        <div className="flex items-center">
                            <span className="font-bold text-brand-orange text-xl">Agendamento Online</span>
                        </div>
                    </div>
                </div>
            </nav>

            <div className="flex-grow flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
                <div className="max-w-3xl w-full space-y-8 bg-white p-10 rounded-xl shadow-lg">

                    {/* Progress Bar */}
                    <div className="relative pt-1">
                        <div className="flex mb-2 items-center justify-between">
                            <div className="text-xs font-semibold inline-block py-1 px-2 uppercase rounded-full text-brand-orange bg-orange-200">
                                Passo {step} de 3
                            </div>
                        </div>
                        <div className="overflow-hidden h-2 mb-4 text-xs flex rounded bg-orange-100">
                            <div style={{ width: `${(step / 3) * 100}%` }} className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-brand-orange transition-all duration-500"></div>
                        </div>
                    </div>

                    <form onSubmit={submit}>
                        {/* Step 1: Select Service & Patient */}
                        {step === 1 && (
                            <div className="space-y-6">
                                <h2 className="text-2xl font-bold text-gray-900">Selecione o Serviço</h2>

                                <div className="grid gap-4 md:grid-cols-2">
                                    {services.map((service) => (
                                        <div
                                            key={service.id}
                                            onClick={() => setData('service_id', service.id)}
                                            className={`cursor-pointer border rounded-lg p-4 transition-all ${data.service_id === service.id ? 'border-brand-orange bg-orange-50 ring-2 ring-brand-orange' : 'hover:border-gray-400'}`}
                                        >
                                            <h3 className="font-bold text-lg">{service.name}</h3>
                                            <p className="text-sm text-gray-600 mb-2">{service.duration_minutes} min • R$ {service.price}</p>
                                            <p className="text-sm text-gray-500">{service.description}</p>
                                        </div>
                                    ))}
                                </div>
                                {errors.service_id && <div className="text-red-500 text-sm">{errors.service_id}</div>}

                                <h2 className="text-2xl font-bold text-gray-900 mt-8">Quem será atendido?</h2>
                                <select
                                    value={data.paciente_id}
                                    onChange={(e) => setData('paciente_id', e.target.value)}
                                    className="block w-full rounded-md border-gray-300 shadow-sm focus:border-brand-orange focus:ring-brand-orange"
                                >
                                    <option value="">Eu mesmo / Outro</option>
                                    {pacientes.map(paciente => (
                                        <option key={paciente.id} value={paciente.id}>{paciente.nome}</option>
                                    ))}
                                </select>
                            </div>
                        )}

                        {/* Step 2: Date & Time */}
                        {step === 2 && (
                            <div className="space-y-6">
                                <h2 className="text-2xl font-bold text-gray-900">Escolha o Horário</h2>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Data</label>
                                    <input
                                        type="date"
                                        value={data.date}
                                        onChange={handleDateChange}
                                        min={new Date().toISOString().split('T')[0]}
                                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-brand-orange focus:ring-brand-orange"
                                    />
                                </div>

                                {data.date && (
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">Horários Disponíveis</label>
                                        {loadingSlots ? (
                                            <div className="text-gray-500">Carregando horários...</div>
                                        ) : availableSlots.length > 0 ? (
                                            <div className="grid grid-cols-4 gap-2">
                                                {availableSlots.map(slot => (
                                                    <button
                                                        key={slot}
                                                        type="button"
                                                        onClick={() => handleTimeSelect(slot)}
                                                        className={`py-2 px-4 rounded border text-sm font-medium transition-colors ${data.time === slot ? 'bg-brand-blue text-white border-brand-blue' : 'bg-white text-gray-700 hover:bg-gray-50'}`}
                                                    >
                                                        {slot}
                                                    </button>
                                                ))}
                                            </div>
                                        ) : (
                                            <div className="text-red-500">Não há horários disponíveis para esta data.</div>
                                        )}
                                    </div>
                                )}
                            </div>
                        )}

                        {/* Step 3: Confirmation */}
                        {step === 3 && (
                            <div className="space-y-6">
                                <h2 className="text-2xl font-bold text-gray-900">Confirmar Agendamento</h2>

                                <div className="bg-gray-50 p-6 rounded-lg space-y-4">
                                    <div className="flex justify-between border-b pb-2">
                                        <span className="text-gray-600">Serviço:</span>
                                        <span className="font-semibold">{selectedService?.name}</span>
                                    </div>
                                    <div className="flex justify-between border-b pb-2">
                                        <span className="text-gray-600">Data e Hora:</span>
                                        <span className="font-semibold">{new Date(data.date + 'T' + data.time).toLocaleDateString()} às {data.time}</span>
                                    </div>
                                    <div className="flex justify-between border-b pb-2">
                                        <span className="text-gray-600">Paciente:</span>
                                        <span className="font-semibold">
                                            {data.paciente_id ? pacientes.find(p => p.id == data.paciente_id)?.nome : 'Eu mesmo / Outro'}
                                        </span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-gray-600">Valor:</span>
                                        <span className="font-bold text-brand-blue text-lg">R$ {selectedService?.price}</span>
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Observações Extras (Opcional)</label>
                                    <textarea
                                        value={data.notes}
                                        onChange={(e) => setData('notes', e.target.value)}
                                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-brand-orange focus:ring-brand-orange"
                                        rows="3"
                                    ></textarea>
                                </div>
                            </div>
                        )}

                        {/* Navigation Buttons */}
                        <div className="mt-8 flex justify-between">
                            {step > 1 ? (
                                <button
                                    type="button"
                                    onClick={prevStep}
                                    className="px-6 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 font-medium"
                                >
                                    Voltar
                                </button>
                            ) : (
                                <Link
                                    href={route('home')}
                                    className="px-6 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 font-medium"
                                >
                                    Cancelar / Voltar ao Início
                                </Link>
                            )}

                            {step < 3 ? (
                                <button
                                    type="button"
                                    onClick={nextStep}
                                    disabled={
                                        (step === 1 && !data.service_id) ||
                                        (step === 2 && (!data.date || !data.time))
                                    }
                                    className="px-6 py-2 bg-brand-orange text-white rounded-md hover:bg-orange-600 font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    Próximo
                                </button>
                            ) : (
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="px-6 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 font-bold shadow-lg disabled:opacity-50"
                                >
                                    {processing ? 'Confirmando...' : 'Confirmar Agendamento'}
                                </button>
                            )}
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}
