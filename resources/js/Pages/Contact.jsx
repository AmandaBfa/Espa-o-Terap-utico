import React from 'react';
import { Head, Link } from '@inertiajs/react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export default function Contact() {
    return (
        <div className="min-h-screen bg-gray-50">
            <Head title="Contato" />

            {/* Navbar */}
            <nav className="bg-white border-b border-gray-100 h-20 flex items-center shadow-sm">
                <div className="max-w-7xl mx-auto px-4 w-full flex justify-between">
                    <Link href="/" className="font-bold text-2xl text-brand-orange">Espaço Terapêutico</Link>
                    <Link href="/" className="text-gray-600 hover:text-brand-blue">Voltar ao Início</Link>
                </div>
            </nav>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                <div className="text-center mb-16">
                    <h1 className="text-4xl font-bold text-gray-900">Entre em Contato</h1>
                    <p className="mt-4 text-xl text-gray-600">Estamos prontos para acolher sua família.</p>
                </div>

                <div className="grid md:grid-cols-2 gap-12">
                    {/* Contact Info */}
                    <div className="space-y-8">
                        <div className="bg-white p-8 rounded-xl shadow-lg flex items-start space-x-6">
                            <div className="p-3 bg-orange-100 text-brand-orange rounded-lg">
                                <Phone size={24} />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-gray-900 mb-2">Telefone & WhatsApp</h3>
                                <p className="text-gray-600">(11) 99999-9999</p>
                                <p className="text-sm text-gray-400 mt-1">Atendimento de Seg a Sex, 09h às 18h</p>
                            </div>
                        </div>

                        <div className="bg-white p-8 rounded-xl shadow-lg flex items-start space-x-6">
                            <div className="p-3 bg-blue-100 text-brand-blue rounded-lg">
                                <Mail size={24} />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-gray-900 mb-2">E-mail</h3>
                                <p className="text-gray-600">contato@espacoterapeutico.com</p>
                            </div>
                        </div>

                        <div className="bg-white p-8 rounded-xl shadow-lg flex items-start space-x-6">
                            <div className="p-3 bg-green-100 text-green-600 rounded-lg">
                                <MapPin size={24} />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-gray-900 mb-2">Localização</h3>
                                <p className="text-gray-600">Rua das Flores, 123 - Centro<br />São Paulo - SP</p>
                            </div>
                        </div>
                    </div>

                    {/* Simple Form or Map */}
                    <div className="bg-white p-8 rounded-xl shadow-lg">
                        <h3 className="text-2xl font-bold text-gray-900 mb-6">Envie uma mensagem</h3>
                        <form className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Nome</label>
                                <input type="text" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-brand-orange focus:ring-brand-orange" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Email</label>
                                <input type="email" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-brand-orange focus:ring-brand-orange" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Mensagem</label>
                                <textarea rows="4" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-brand-orange focus:ring-brand-orange"></textarea>
                            </div>
                            <button type="button" className="w-full bg-brand-blue text-white py-3 rounded-md font-bold hover:bg-blue-600 transition">
                                Enviar Mensagem
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}
