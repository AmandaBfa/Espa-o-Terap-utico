import React, { useEffect } from 'react';
import GuestLayout from '@/Layouts/GuestLayout';
import { Head, Link, useForm } from '@inertiajs/react';

export default function Register() {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        email: '',
        cpf: '',
        phone: '',
        password: '',
        password_confirmation: '',
        child_name: '',
        child_birth_date: '',
        child_observations: '',
    });

    useEffect(() => {
        return () => {
            reset('password', 'password_confirmation');
        };
    }, []);

    const submit = (e) => {
        e.preventDefault();
        post(route('register'));
    };

    return (
        <GuestLayout>
            <Head title="Cadastro" />

            <form onSubmit={submit}>
                <h3 className="text-lg font-medium text-gray-900 mb-4 divider">Dados do Responsável</h3>

                <div>
                    <label className="block font-medium text-sm text-gray-700" htmlFor="name">Nome Completo</label>
                    <input
                        id="name"
                        type="text"
                        className="border-gray-300 focus:border-brand-orange focus:ring-brand-orange rounded-md shadow-sm mt-1 block w-full"
                        value={data.name}
                        onChange={(e) => setData('name', e.target.value)}
                        required
                        autoFocus
                        autoComplete="name"
                    />
                    {errors.name && <div className="text-red-500 text-xs mt-1">{errors.name}</div>}
                </div>

                <div className="mt-4">
                    <label className="block font-medium text-sm text-gray-700" htmlFor="cpf">CPF</label>
                    <input
                        id="cpf"
                        type="text"
                        className="border-gray-300 focus:border-brand-orange focus:ring-brand-orange rounded-md shadow-sm mt-1 block w-full"
                        value={data.cpf}
                        onChange={(e) => setData('cpf', e.target.value)}
                        required
                        placeholder="000.000.000-00"
                    />
                    {errors.cpf && <div className="text-red-500 text-xs mt-1">{errors.cpf}</div>}
                </div>

                <div className="mt-4">
                    <label className="block font-medium text-sm text-gray-700" htmlFor="email">Email</label>
                    <input
                        id="email"
                        type="email"
                        className="border-gray-300 focus:border-brand-orange focus:ring-brand-orange rounded-md shadow-sm mt-1 block w-full"
                        value={data.email}
                        onChange={(e) => setData('email', e.target.value)}
                        required
                        autoComplete="username"
                    />
                    {errors.email && <div className="text-red-500 text-xs mt-1">{errors.email}</div>}
                </div>

                <div className="mt-4">
                    <label className="block font-medium text-sm text-gray-700" htmlFor="phone">Telefone</label>
                    <input
                        id="phone"
                        type="tel"
                        className="border-gray-300 focus:border-brand-orange focus:ring-brand-orange rounded-md shadow-sm mt-1 block w-full"
                        value={data.phone}
                        onChange={(e) => setData('phone', e.target.value)}
                        required
                    />
                    {errors.phone && <div className="text-red-500 text-xs mt-1">{errors.phone}</div>}
                </div>

                <div className="mt-4">
                    <label className="block font-medium text-sm text-gray-700" htmlFor="password">Senha</label>
                    <input
                        id="password"
                        type="password"
                        className="border-gray-300 focus:border-brand-orange focus:ring-brand-orange rounded-md shadow-sm mt-1 block w-full"
                        value={data.password}
                        onChange={(e) => setData('password', e.target.value)}
                        required
                        autoComplete="new-password"
                    />
                    {errors.password && <div className="text-red-500 text-xs mt-1">{errors.password}</div>}
                </div>

                <div className="mt-4">
                    <label className="block font-medium text-sm text-gray-700" htmlFor="password_confirmation">Confirmar Senha</label>
                    <input
                        id="password_confirmation"
                        type="password"
                        className="border-gray-300 focus:border-brand-orange focus:ring-brand-orange rounded-md shadow-sm mt-1 block w-full"
                        value={data.password_confirmation}
                        onChange={(e) => setData('password_confirmation', e.target.value)}
                        required
                        autoComplete="new-password"
                    />
                    {errors.password_confirmation && <div className="text-red-500 text-xs mt-1">{errors.password_confirmation}</div>}
                </div>

                <div className="mt-6 border-t pt-4">
                    <h3 className="text-lg font-medium text-gray-900 mb-4">Dados da Criança (Opcional)</h3>

                    <div>
                        <label className="block font-medium text-sm text-gray-700" htmlFor="child_name">Nome da Criança</label>
                        <input
                            id="child_name"
                            type="text"
                            className="border-gray-300 focus:border-brand-orange focus:ring-brand-orange rounded-md shadow-sm mt-1 block w-full"
                            value={data.child_name}
                            onChange={(e) => setData('child_name', e.target.value)}
                        />
                        {errors.child_name && <div className="text-red-500 text-xs mt-1">{errors.child_name}</div>}
                    </div>

                    <div className="mt-4">
                        <label className="block font-medium text-sm text-gray-700" htmlFor="child_birth_date">Data de Nascimento</label>
                        <input
                            id="child_birth_date"
                            type="date"
                            className="border-gray-300 focus:border-brand-orange focus:ring-brand-orange rounded-md shadow-sm mt-1 block w-full"
                            value={data.child_birth_date}
                            onChange={(e) => setData('child_birth_date', e.target.value)}
                        />
                        {errors.child_birth_date && <div className="text-red-500 text-xs mt-1">{errors.child_birth_date}</div>}
                    </div>

                    <div className="mt-4">
                        <label className="block font-medium text-sm text-gray-700" htmlFor="child_observations">Observações / Queixas Principais</label>
                        <textarea
                            id="child_observations"
                            className="border-gray-300 focus:border-brand-orange focus:ring-brand-orange rounded-md shadow-sm mt-1 block w-full"
                            value={data.child_observations}
                            onChange={(e) => setData('child_observations', e.target.value)}
                        />
                    </div>
                </div>

                <div className="flex items-center justify-end mt-4">
                    <Link
                        href={route('login')}
                        className="underline text-sm text-gray-600 hover:text-gray-900 rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                    >
                        Já possui cadastro?
                    </Link>

                    <button
                        className="ms-4 inline-flex items-center px-4 py-2 bg-brand-orange border border-transparent rounded-md font-semibold text-xs text-white uppercase tracking-widest hover:bg-orange-600 focus:bg-orange-600 active:bg-orange-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition ease-in-out duration-150"
                        disabled={processing}
                    >
                        Cadastrar
                    </button>
                </div>
            </form>
        </GuestLayout>
    );
}
