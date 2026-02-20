import React from 'react';
import { Head, Link } from '@inertiajs/react';
import { ChevronLeft } from 'lucide-react';

export default function Show({ appointment }) {
    if (!appointment) return <div>Carregando...</div>;

    const formattedDate = new Date(appointment.data_hora).toLocaleDateString('pt-BR');
    const formattedTime = new Date(appointment.data_hora).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col items-center py-12 px-4 sm:px-6 lg:px-8">
            <Head title="Detalhes do Agendamento" />

            <div className="max-w-md w-full space-y-8">
                <div className="flex items-center mb-6">
                    <Link href={route('dashboard')} className="flex items-center text-gray-600 hover:text-brand-orange transition">
                        <ChevronLeft className="w-5 h-5 mr-1" />
                        Voltar
                    </Link>
                </div>

                <div className="bg-white p-8 rounded-xl shadow-lg border-t-4 border-brand-orange">
                    <div className="text-center mb-8">
                        <h2 className="text-2xl font-bold text-gray-900">Detalhes do Agendamento</h2>
                        <p className="text-sm text-gray-500 mt-2">ID: #{appointment.id}</p>
                    </div>

                    <div className="space-y-4">
                        <div className="flex justify-between border-b border-gray-100 pb-3">
                            <span className="text-gray-600">Serviço:</span>
                            <span className="font-semibold text-right">{appointment.service?.name}</span>
                        </div>
                        <div className="flex justify-between border-b border-gray-100 pb-3">
                            <span className="text-gray-600">Data e Hora:</span>
                            <span className="font-semibold text-right">{formattedDate} às {formattedTime}</span>
                        </div>
                        <div className="flex justify-between border-b border-gray-100 pb-3">
                            <span className="text-gray-600">Paciente:</span>
                            <span className="font-semibold text-right">
                                {appointment.paciente ? appointment.paciente.nome : 'Eu mesmo / Outro'}
                            </span>
                        </div>
                        <div className="flex justify-between border-b border-gray-100 pb-3">
                            <span className="text-gray-600">Status:</span>
                            <span className={`px-2 py-0.5 rounded text-sm font-semibold capitalize
                                ${appointment.status === 'confirmado' ? 'bg-green-100 text-green-800' :
                                    appointment.status === 'pendente' ? 'bg-yellow-100 text-yellow-800' :
                                        appointment.status === 'cancelado' ? 'bg-red-100 text-red-800' : 'bg-gray-100 text-gray-800'}`
                            }>
                                {appointment.status === 'pendente' ? 'Pendente' :
                                    appointment.status === 'confirmado' ? 'Confirmado' :
                                        appointment.status === 'cancelado' ? 'Cancelado' : appointment.status}
                            </span>
                        </div>
                        <div className="flex justify-between pt-2">
                            <span className="text-gray-600">Valor:</span>
                            <span className="font-bold text-brand-blue text-lg">R$ {appointment.service?.price}</span>
                        </div>
                    </div>

                    {appointment.notas && (
                        <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                            <h4 className="text-sm font-semibold text-gray-700 mb-2">Observações:</h4>
                            <p className="text-sm text-gray-600 italic">"{appointment.notas}"</p>
                        </div>
                    )}
                </div>

                <div className="space-y-3">
                    <Link
                        href="/"
                        className="block w-full py-3 px-4 bg-white border border-gray-300 text-gray-700 text-center rounded-lg font-medium hover:bg-gray-50 transition"
                    >
                        Voltar ao Menu Inicial
                    </Link>
                </div>
            </div>
        </div>
    );
}
