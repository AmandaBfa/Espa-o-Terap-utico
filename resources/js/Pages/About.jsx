import React from 'react';
import { Head, Link } from '@inertiajs/react';

export default function About() {
    return (
        <div className="min-h-screen bg-white">
            <Head title="Sobre a Karla Niano" />

            {/* Simple Navbar (Reuse component logic later) */}
            <nav className="bg-white border-b border-gray-100 h-20 flex items-center shadow-sm">
                <div className="max-w-7xl mx-auto px-4 w-full flex justify-between">
                    <Link href="/" className="font-bold text-2xl text-brand-orange">Espaço Terapêutico</Link>
                    <Link href="/" className="text-gray-600 hover:text-brand-blue">Voltar ao Início</Link>
                </div>
            </nav>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                <div className="flex flex-col md:flex-row gap-12 items-center">
                    <div className="w-full md:w-1/3">
                        <div className="aspect-square bg-gray-200 rounded-2xl overflow-hidden shadow-xl">
                            {/* Placeholder for Photo */}
                            <div className="w-full h-full flex items-center justify-center bg-gray-100 text-gray-400">
                                Foto Profissional
                            </div>
                        </div>
                    </div>
                    <div className="w-full md:w-2/3">
                        <h1 className="text-4xl font-bold text-gray-900 mb-6">Karla Niano</h1>
                        <h2 className="text-xl text-brand-blue font-semibold mb-6">Psicóloga Infantil | CRP 00/00000</h2>

                        <div className="prose text-gray-600 space-y-4 leading-relaxed text-lg">
                            <p>
                                Olá! Sou Karla Niano, psicóloga apaixonada pelo universo infantil e pelo desenvolvimento humano.
                                Minha trajetória é dedicada a compreender e acolher as singularidades de cada criança, oferecendo
                                suporte especializado para famílias que buscam caminhos mais leves e funcionais.
                            </p>
                            <p>
                                Com especialização em Terapia Cognitivo-Comportamental (TCC) e Análise do Comportamento Aplicada (ABA),
                                foco meu trabalho no atendimento de crianças com TDAH, Autismo e outros transtornos do neurodesenvolvimento.
                            </p>
                            <p>
                                Acredito que a terapia deve ser um espaço de descoberta, brincadeira e crescimento. No Espaço Terapêutico,
                                cada detalhe é pensado para que seu filho se sinta seguro para expressar suas emoções e superar desafios.
                            </p>
                        </div>

                        <div className="mt-8 flex gap-4">
                            <Link href={route('services.index')} className="px-6 py-3 bg-brand-orange text-white rounded-lg font-bold hover:bg-orange-600 transition">
                                Conheça meus serviços
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
