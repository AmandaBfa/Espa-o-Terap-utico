import React from 'react';
import { Head, Link } from '@inertiajs/react';

export default function Index({ services }) {
    return (
        <div className="min-h-screen bg-gray-50">
            <Head title="Serviços" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-bold text-gray-900">Nossos Serviços</h1>
                    <p className="mt-4 text-xl text-gray-600">Acompanhamento especializado para o desenvolvimento do seu filho.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service) => (
                        <div key={service.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                            <div className="p-6">
                                <h3 className="text-2xl font-bold text-brand-orange mb-2">{service.name}</h3>
                                <p className="text-gray-600 mb-4 h-20 overflow-hidden">{service.description}</p>
                                <div className="flex justify-between items-center text-sm text-gray-500 mb-6">
                                    <span>⏱ {service.duration_minutes} min</span>
                                    <span className="font-bold text-lg text-brand-blue">R$ {service.price}</span>
                                </div>
                                <Link
                                    href={route('booking.create')}
                                    className="block w-full text-center bg-brand-orange text-white font-bold py-3 px-4 rounded hover:bg-orange-600 transition"
                                >
                                    Agendar Agora
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-12 text-center">
                    <Link href="/" className="text-brand-blue hover:underline">
                        &larr; Voltar para Home
                    </Link>
                </div>
            </div>
        </div>
    );
}
