import React from 'react';
import { Head, Link } from '@inertiajs/react';
import { CheckCircle } from 'lucide-react';

export default function Success({ appointment }) {
    return (
        <div className="min-h-screen bg-gray-50 flex flex-col justify-center items-center px-4">
            <Head title="Agendamento Confirmado" />

            <div className="bg-white p-8 rounded-xl shadow-lg max-w-md w-full text-center">
                <div className="flex justify-center mb-6">
                    <div className="rounded-full bg-green-100 p-4">
                        <CheckCircle className="w-16 h-16 text-green-600" />
                    </div>
                </div>

                <h1 className="text-2xl font-bold text-gray-900 mb-2">Agendamento Solicitado!</h1>
                <p className="text-gray-600 mb-6">
                    Seu pedido foi enviado com sucesso. Aguarde a confirmação.
                </p>

                {appointment && (
                    <div className="bg-gray-50 p-4 rounded-lg text-left mb-8 border border-gray-100">
                        <h3 className="font-bold text-gray-800 mb-2 border-b pb-1">Resumo do Agendamento</h3>
                        <div className="space-y-1 text-sm text-gray-600">
                            <p><span className="font-semibold">Serviço:</span> {appointment.service?.name}</p>
                            <p><span className="font-semibold">Data:</span> {new Date(appointment.data_hora).toLocaleDateString('pt-BR')}</p>
                            <p><span className="font-semibold">Horário:</span> {new Date(appointment.data_hora).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}</p>
                            {appointment.paciente && (
                                <p><span className="font-semibold">Paciente:</span> {appointment.paciente.nome}</p>
                            )}
                        </div>
                    </div>
                )}

                <div className="space-y-3">
                    <Link
                        href="/"
                        className="block w-full py-3 px-4 bg-brand-orange text-white rounded-lg font-bold hover:bg-orange-600 transition shadow-md"
                    >
                        Voltar ao Menu Inicial
                    </Link>

                    <Link
                        href={route('booking.show', appointment.id)}
                        className="block w-full py-3 px-4 border-2 border-brand-blue text-brand-blue rounded-lg font-bold hover:bg-blue-50 transition"
                    >
                        Visualizar Agendamento
                    </Link>
                </div>
            </div>
        </div>
    );
}
