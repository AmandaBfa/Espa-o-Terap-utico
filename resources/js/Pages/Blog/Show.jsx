import React from 'react';
import { Head, Link } from '@inertiajs/react';

export default function Show({ post }) {
    return (
        <div className="min-h-screen bg-white">
            <Head title={post.title} />

            {/* Navbar */}
            <nav className="bg-white border-b border-gray-100 h-20 flex items-center shadow-sm">
                <div className="max-w-7xl mx-auto px-4 w-full flex justify-between">
                    <Link href="/" className="font-bold text-2xl text-brand-orange">Espaço Terapêutico</Link>
                    <div className="space-x-4">
                        <Link href="/blog" className="text-gray-600 hover:text-brand-blue">Voltar ao Blog</Link>
                    </div>
                </div>
            </nav>

            <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <header className="mb-8">
                    <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 leading-tight">{post.title}</h1>
                    <p className="text-gray-500 text-lg">Publicado em {new Date(post.published_at).toLocaleDateString()}</p>
                </header>

                {/* Cover Image Placeholder */}
                <div className="mb-10 rounded-xl overflow-hidden bg-gray-100 h-64 md:h-96 w-full flex items-center justify-center text-gray-400 text-xl">
                    Imagem Principal
                </div>

                <div className="prose prose-lg prose-orange max-w-none text-gray-700 leading-relaxed font-sans">
                    {/* Simply rendering content as paragraphs for now. In real app, use Markdown parser or WYSIWYG content */}
                    {post.content.split('\n').map((paragraph, idx) => (
                        paragraph.trim() && <p key={idx} className="mb-4">{paragraph}</p>
                    ))}
                </div>

                <div className="mt-12 pt-8 border-t">
                    <Link href="/blog" className="text-brand-blue font-bold hover:underline">
                        &larr; Ver mais artigos
                    </Link>
                </div>
            </article>
        </div>
    );
}
