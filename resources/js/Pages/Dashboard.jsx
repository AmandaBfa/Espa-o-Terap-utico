import React from 'react';
import { Head, Link, usePage } from '@inertiajs/react';
import GuestLayout from '@/Layouts/GuestLayout'; // Or AuthenticatedLayout if we had one

export default function Dashboard({ appointments = [] }) {
    const { auth } = usePage().props;

    const safeRoute = (name, params) => {
        return (typeof route === 'function') ? route(name, params) : '#';
    };

    return (
        <div className="min-h-screen bg-gray-100">
            <Head title="Dashboard" />

            <nav className="bg-white border-b border-gray-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-16">
                        <div className="flex">
                            <div className="shrink-0 flex items-center">
                                <Link href="/" className="font-bold text-brand-orange text-xl">
                                    Espaço Terapêutico
                                </Link>
                            </div>
                        </div>
                        <div className="flex items-center">
                            <span className="mr-4 text-gray-600 font-medium">Olá, {auth?.user?.name ? auth.user.name.split(' ')[0] : 'Visitante'}</span>
                            <Link href={safeRoute('logout')} method="post" as="button" className="text-gray-500 hover:text-gray-700">
                                Sair
                            </Link>
                        </div>
                    </div>
                </div>
            </nav>

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg">
                        <div className="p-6 text-gray-900">
                            <h2 className="text-2xl font-semibold mb-6">Meus Agendamentos</h2>

                            <div className="flex justify-end mb-4">
                                <Link
                                    href={safeRoute('booking.create')}
                                    className="px-4 py-2 bg-brand-blue text-white rounded hover:bg-blue-600 transition"
                                >
                                    Novo Agendamento
                                </Link>
                            </div>

                            {!appointments || appointments.length === 0 ? (
                                <p className="text-gray-500">Você ainda não possui agendamentos.</p>
                            ) : (
                                <div className="space-y-8">
                                    <div>
                                        <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                                            <span className="w-3 h-3 rounded-full bg-green-500"></span>
                                            Próximas Consultas
                                        </h3>
                                        {appointments.filter(apt => new Date(apt.data_hora) >= new Date()).length > 0 ? (
                                            <div className="space-y-4">
                                                {appointments.filter(apt => new Date(apt.data_hora) >= new Date()).map((apt) => (
                                                    <div key={apt.id} className="border p-4 rounded-lg flex justify-between items-center bg-white shadow-sm hover:shadow-md transition">
                                                        <div>
                                                            <h3 className="font-bold text-lg text-brand-blue">{apt.service?.name || 'Serviço Indisponível'}</h3>
                                                            <p className="text-gray-600 font-medium">
                                                                {new Date(apt.data_hora).toLocaleDateString('pt-BR')} às {new Date(apt.data_hora).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
                                                            </p>
                                                            {apt.paciente && (
                                                                <p className="text-sm text-gray-500 mt-1">Paciente: <span className="font-semibold">{apt.paciente.nome}</span></p>
                                                            )}
                                                        </div>
                                                        <div className="text-right">
                                                            <span className={`px-3 py-1 rounded-full text-sm font-semibold capitalize inline-block mb-2
                                                                ${apt.status === 'confirmado' ? 'bg-green-100 text-green-800' :
                                                                    apt.status === 'pendente' ? 'bg-yellow-100 text-yellow-800' :
                                                                        apt.status === 'cancelado' ? 'bg-red-100 text-red-800' : 'bg-gray-100 text-gray-800'}`
                                                            }>
                                                                {apt.status === 'pendente' ? 'Pendente' :
                                                                    apt.status === 'confirmado' ? 'Confirmado' :
                                                                        apt.status === 'cancelado' ? 'Cancelado' : apt.status}
                                                            </span>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        ) : (
                                            <p className="text-gray-500 italic">Nenhuma consulta agendada.</p>
                                        )}
                                    </div>

                                    <div>
                                        <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                                            <span className="w-3 h-3 rounded-full bg-gray-400"></span>
                                            Histórico
                                        </h3>
                                        {appointments.filter(apt => new Date(apt.data_hora) < new Date()).length > 0 ? (
                                            <div className="space-y-4 opacity-75">
                                                {appointments.filter(apt => new Date(apt.data_hora) < new Date()).map((apt) => (
                                                    <div key={apt.id} className="border p-4 rounded-lg flex justify-between items-center bg-gray-50">
                                                        <div>
                                                            <h3 className="font-bold text-lg text-gray-700">{apt.service?.name || 'Serviço Arquivado'}</h3>
                                                            <p className="text-gray-600">
                                                                {new Date(apt.data_hora).toLocaleDateString('pt-BR')} às {new Date(apt.data_hora).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
                                                            </p>
                                                            {apt.paciente && (
                                                                <p className="text-sm text-gray-500">Paciente: {apt.paciente.nome}</p>
                                                            )}
                                                        </div>
                                                        <div>
                                                            <span className={`px-3 py-1 rounded-full text-sm font-semibold capitalize
                                                                ${apt.status === 'confirmado' ? 'bg-green-100 text-green-800' :
                                                                    apt.status === 'pendente' ? 'bg-yellow-100 text-yellow-800' :
                                                                        apt.status === 'cancelado' ? 'bg-red-100 text-red-800' : 'bg-gray-100 text-gray-800'}`
                                                            }>
                                                                {apt.status === 'pendente' ? 'Pendente' :
                                                                    apt.status === 'confirmado' ? 'Confirmado' :
                                                                        apt.status === 'cancelado' ? 'Concluído/Cancelado' : apt.status}
                                                            </span>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        ) : (
                                            <p className="text-gray-500 italic">Nenhum histórico disponível.</p>
                                        )}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div >
    );
}
