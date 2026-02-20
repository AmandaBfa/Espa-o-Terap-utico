<?php

namespace Database\Seeders;

use App\Models\Post;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class PostSeeder extends Seeder
{
    public function run(): void
    {
        $posts = [
            [
                'title' => 'A importância do brincar no desenvolvimento infantil',
                'content' => 'O brincar não é apenas uma forma de passar o tempo, mas sim a linguagem universal da infância. É através da brincadeira que a criança elabora seus sentimentos, aprende regras sociais e desenvolve habilidades cognitivas e motoras. Na terapia, utilizamos o lúdico como ferramenta principal para acessar o mundo interno da criança...',
                'image_path' => null,
                'published_at' => now(),
            ],
            [
                'title' => 'Sinais precoces de Autismo: O que observar?',
                'content' => 'O diagnóstico precoce do TEA (Transtorno do Espectro Autista) é fundamental para um melhor prognóstico. Alguns sinais podem ser observados desde bebês, como a falta de contato visual, atraso na fala, movimentos repetitivos e dificuldade na interação social. Se você nota esses comportamentos, é importante buscar avaliação especializada...',
                'image_path' => null,
                'published_at' => now()->subDays(5),
            ],
            [
                'title' => 'Lidando com a ansiedade escolar',
                'content' => 'O retorno às aulas ou o início da vida escolar pode gerar muita ansiedade nas crianças. É comum o medo da separação dos pais, a insegurança com novos amigos e a pressão por desempenho. Para ajudar seu filho, valide seus sentimentos, converse sobre o que esperar e mantenha uma rotina previsível em casa...',
                'image_path' => null,
                'published_at' => now()->subDays(10),
            ],
        ];

        foreach ($posts as $post) {
            Post::create([
                'title' => $post['title'],
                'slug' => Str::slug($post['title']),
                'content' => $post['content'],
                'image_path' => $post['image_path'],
                'published_at' => $post['published_at'],
            ]);
        }
    }
}
