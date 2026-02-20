import React from 'react';
import { Head, Link } from '@inertiajs/react';
import { User, Calendar, Heart, BookOpen } from 'lucide-react';

export default function Home({ auth }) {
    const [showUserMenu, setShowUserMenu] = React.useState(false);
    const safeRoute = (name, params) => {
        return (typeof route === 'function') ? route(name, params) : '#';
    };

    return (
        <div className="min-h-screen bg-white">
            <Head title="Espaço Terapêutico" />

            {/* Navigation */}
            <nav className="bg-white/80 backdrop-blur-md fixed w-full z-50 border-b border-gray-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-20">
                        <div className="flex items-center">
                            <span className="font-bold text-2xl text-brand-orange">Espaço Terapêutico</span>
                        </div>
                        <div className="hidden md:flex space-x-8 items-center">
                            <Link href="/" className="text-gray-600 hover:text-brand-blue transition">Início</Link>
                            <Link href="/about" className="text-gray-600 hover:text-brand-blue transition">Sobre</Link>
                            <Link href={safeRoute('services.index')} className="text-gray-600 hover:text-brand-blue transition">Serviços</Link>
                            <Link href="/blog" className="text-gray-600 hover:text-brand-blue transition">Blog</Link>
                            <Link href="/contact" className="text-gray-600 hover:text-brand-blue transition">Contato</Link>
                        </div>
                        <div className="flex items-center space-x-4">
                            {auth && auth.user ? (
                                <div className="flex items-center">
                                    <Link
                                        href={safeRoute('booking.create')}
                                        className="mr-4 px-5 py-2.5 bg-brand-orange text-white rounded-full font-bold shadow-lg hover:bg-orange-600 transition transform hover:scale-105 hidden sm:inline-block"
                                    >
                                        Agendar Consulta
                                    </Link>

                                    <div className="relative ml-3">
                                        <div>
                                            <button
                                                type="button"
                                                className="flex items-center max-w-xs bg-white rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-orange"
                                                onClick={() => setShowUserMenu(!showUserMenu)}
                                            >
                                                <span className="text-gray-700 font-medium mr-2">Olá, {auth.user.name.split(' ')[0]}</span>
                                                <User size={20} className="text-gray-500" />
                                            </button>
                                        </div>
                                        {showUserMenu && (
                                            <div className="origin-top-right absolute right-0 mt-2 w-48 rounded-md shadow-lg py-1 bg-white ring-1 ring-black ring-opacity-5 focus:outline-none z-50">
                                                <Link
                                                    href={safeRoute('dashboard')}
                                                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                                                    onClick={() => setShowUserMenu(false)}
                                                >
                                                    Meus Agendamentos
                                                </Link>
                                                <Link
                                                    href={safeRoute('logout')}
                                                    method="post"
                                                    as="button"
                                                    className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                                                    onClick={() => setShowUserMenu(false)}
                                                >
                                                    Sair
                                                </Link>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            ) : (
                                <>
                                    <Link href={safeRoute('login')} className="text-gray-600 hover:text-brand-blue font-medium">Entrar</Link>
                                    <Link href={safeRoute('booking.create')} className="px-5 py-2.5 bg-brand-orange text-white rounded-full font-bold shadow-lg hover:bg-orange-600 transition transform hover:scale-105">
                                        Agendar Consulta
                                    </Link>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-brand-light to-white">
                <div className="max-w-7xl mx-auto flex flex-col-reverse md:flex-row items-center gap-12">
                    <div className="w-full md:w-1/2 text-center md:text-left">
                        <span className="inline-block py-1 px-3 rounded-full bg-blue-100 text-brand-blue font-semibold text-sm mb-6">
                            Psicologia Infantil Especializada
                        </span>
                        <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight mb-6">
                            Acolhimento e cuidado para o <span className="text-brand-orange">desenvolvimento</span> do seu filho
                        </h1>
                        <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                            Atendimento especializado em TDAH, Autismo e desenvolvimento infantil.
                            Um espaço seguro e lúdico para promover bem-estar e autonomia.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                            <Link href={safeRoute('booking.create')} className="px-8 py-4 bg-brand-blue text-white rounded-lg font-bold text-lg shadow-xl hover:bg-blue-600 transition">
                                Agendar Avaliação
                            </Link>
                            <Link href="/about" className="px-8 py-4 border-2 border-gray-200 text-gray-700 rounded-lg font-bold text-lg hover:border-brand-orange hover:text-brand-orange transition">
                                Conheça a Profissional
                            </Link>
                        </div>
                    </div>
                    <div className="w-full md:w-1/2">
                        {/* Placeholder for Hero Image - In real app, use an actual image */}
                        <div className="bg-orange-100 rounded-3xl p-8 transform rotate-3 hover:rotate-0 transition duration-500">
                            <div className="bg-white rounded-2xl shadow-2xl p-4 overflow-hidden h-96 flex items-center justify-center">
                                <span className="text-gray-400 text-lg">Imagem da Terapeuta / Clínica</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Highlights */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold text-gray-900">Por que escolher o Espaço Terapêutico?</h2>
                    </div>
                    <div className="grid md:grid-cols-3 gap-10">
                        <div className="p-8 bg-gray-50 rounded-xl hover:shadow-lg transition">
                            <div className="w-14 h-14 bg-orange-100 rounded-lg flex items-center justify-center text-brand-orange mb-6">
                                <Heart size={32} />
                            </div>
                            <h3 className="text-xl font-bold mb-3">Abordagem Acolhedora</h3>
                            <p className="text-gray-600">Ambiente preparado para que a criança se sinta segura e compreendida desde o primeiro momento.</p>
                        </div>
                        <div className="p-8 bg-gray-50 rounded-xl hover:shadow-lg transition">
                            <div className="w-14 h-14 bg-blue-100 rounded-lg flex items-center justify-center text-brand-blue mb-6">
                                <BookOpen size={32} />
                            </div>
                            <h3 className="text-xl font-bold mb-3">Especialista em TDAH e Autismo</h3>
                            <p className="text-gray-600">Metodologias baseadas em evidências (ABA) e foco nas necessidades individuais de cada criança.</p>
                        </div>
                        <div className="p-8 bg-gray-50 rounded-xl hover:shadow-lg transition">
                            <div className="w-14 h-14 bg-green-100 rounded-lg flex items-center justify-center text-green-600 mb-6">
                                <Calendar size={32} />
                            </div>
                            <h3 className="text-xl font-bold mb-3">Agendamento Simplificado</h3>
                            <p className="text-gray-600">Marque consultas de forma prática e rápida através do nosso sistema online integrado.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-gray-900 text-white py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid md:grid-cols-3 gap-8 text-center md:text-left">
                        <div>
                            <h4 className="text-xl font-bold mb-4">Espaço Terapêutico</h4>
                            <p className="text-gray-400">Karla Niano - CRP 00/00000</p>
                            <p className="text-gray-400 mt-2">Cuidando do futuro com amor e ciência.</p>
                        </div>
                        <div>
                            <h4 className="text-lg font-bold mb-4">Links Rápidos</h4>
                            <ul className="space-y-2">
                                <li><Link href="/about" className="text-gray-400 hover:text-brand-orange">Sobre</Link></li>
                                <li><Link href={route('services.index')} className="text-gray-400 hover:text-brand-orange">Serviços</Link></li>
                                <li><Link href="/contact" className="text-gray-400 hover:text-brand-orange">Contato</Link></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="text-lg font-bold mb-4">Contato</h4>
                            <p className="text-gray-400">contato@espacoterapeutico.com</p>
                            <p className="text-gray-400">(11) 99999-9999</p>
                            <div className="mt-4 flex justify-center md:justify-start space-x-4">
                                {/* Social Icons would go here */}
                            </div>
                        </div>
                    </div>
                    <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-500">
                        &copy; 2026 Espaço Terapêutico. Todos os direitos reservados.
                    </div>
                </div>
            </footer>
        </div>
    );
}
