import React, { useEffect } from 'react';
import GuestLayout from '@/Layouts/GuestLayout';
import { Head, Link, useForm } from '@inertiajs/react';

export default function Login({ status, canResetPassword }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        login: '',
        password: '',
        remember: false,
    });

    useEffect(() => {
        return () => {
            reset('password');
        };
    }, []);

    const submit = (e) => {
        e.preventDefault();
        post(route('login'));
    };

    return (
        <GuestLayout>
            <Head title="Log in" />

            {status && <div className="mb-4 font-medium text-sm text-green-600">{status}</div>}

            <form onSubmit={submit}>
                <div>
                    <label className="block font-medium text-sm text-gray-700" htmlFor="login">
                        Email ou CPF
                    </label>
                    <input
                        id="login"
                        type="text"
                        className="border-gray-300 focus:border-brand-orange focus:ring-brand-orange rounded-md shadow-sm mt-1 block w-full"
                        value={data.login}
                        onChange={(e) => setData('login', e.target.value)}
                        autoComplete="username"
                        required
                    />
                </div>

                {errors.login && (
                    <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 mt-4 mb-4" role="alert">
                        <p className="font-bold">Erro de Autenticação</p>
                        <p>{errors.login}</p>
                    </div>
                )}

                <div className="mt-4">
                    <label className="block font-medium text-sm text-gray-700" htmlFor="password">
                        Senha
                    </label>
                    <input
                        id="password"
                        type="password"
                        className="border-gray-300 focus:border-brand-orange focus:ring-brand-orange rounded-md shadow-sm mt-1 block w-full"
                        value={data.password}
                        onChange={(e) => setData('password', e.target.value)}
                        autoComplete="current-password"
                        required
                    />
                    {errors.password && <div className="text-red-500 text-xs mt-1">{errors.password}</div>}
                </div>

                <div className="flex items-center justify-end mt-4">
                    <Link
                        href={route('register')}
                        className="underline text-sm text-gray-600 hover:text-gray-900 rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                    >
                        Não tem conta? Cadastre-se
                    </Link>

                    <button
                        className="ms-4 inline-flex items-center px-4 py-2 bg-brand-orange border border-transparent rounded-md font-semibold text-xs text-white uppercase tracking-widest hover:bg-orange-600 focus:bg-orange-600 active:bg-orange-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition ease-in-out duration-150"
                        disabled={processing}
                    >
                        Entrar
                    </button>
                </div>
            </form>
        </GuestLayout>
    );
}
