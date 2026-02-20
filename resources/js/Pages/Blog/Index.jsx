import React from 'react';
import { Head, Link } from '@inertiajs/react';

export default function Index({ posts }) {
    return (
        <div className="min-h-screen bg-gray-50">
            <Head title="Blog" />

            {/* Navbar */}
            <nav className="bg-white border-b border-gray-100 h-20 flex items-center shadow-sm">
                <div className="max-w-7xl mx-auto px-4 w-full flex justify-between">
                    <Link href="/" className="font-bold text-2xl text-brand-orange">Espaço Terapêutico</Link>
                    <Link href="/" className="text-gray-600 hover:text-brand-blue">Voltar ao Início</Link>
                </div>
            </nav>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-bold text-gray-900">Blog</h1>
                    <p className="mt-4 text-xl text-gray-600">Conteúdos educativos sobre desenvolvimento infantil.</p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {posts.data.map((post) => (
                        <div key={post.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                            {/* Placeholder Image */}
                            <div className="h-48 bg-gray-200 w-full flex items-center justify-center text-gray-400">
                                Imagem do Artigo
                            </div>
                            <div className="p-6">
                                <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2">
                                    <Link href={route('blog.show', post.slug)} className="hover:text-brand-orange">
                                        {post.title}
                                    </Link>
                                </h3>
                                <p className="text-sm text-gray-500 mb-4">{new Date(post.published_at).toLocaleDateString()}</p>
                                <p className="text-gray-600 mb-4 line-clamp-3">{post.content}</p>
                                <Link
                                    href={route('blog.show', post.slug)}
                                    className="text-brand-blue font-bold hover:underline"
                                >
                                    Ler mais &rarr;
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Pagination */}
                <div className="mt-12 flex justify-center space-x-2">
                    {posts.links.map((link, index) => (
                        link.url ? (
                            <Link
                                key={index}
                                href={link.url}
                                className={`px-4 py-2 border rounded ${link.active ? 'bg-brand-orange text-white border-brand-orange' : 'bg-white text-gray-700 hover:bg-gray-100'}`}
                                dangerouslySetInnerHTML={{ __html: link.label }}
                            />
                        ) : (
                            <span
                                key={index}
                                className="px-4 py-2 border rounded text-gray-400 bg-gray-50"
                                dangerouslySetInnerHTML={{ __html: link.label }}
                            />
                        )
                    ))}
                </div>
            </div>
        </div>
    );
}
