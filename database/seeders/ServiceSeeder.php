<?php

namespace Database\Seeders;

use App\Models\Service;
use Illuminate\Database\Seeder;

class ServiceSeeder extends Seeder
{
    public function run(): void
    {
        $services = [
            [
                'name' => 'Avaliação Inicial',
                'description' => 'Sessão para avaliar as necessidades da criança e planejar o tratamento.',
                'duration_minutes' => 60,
                'price' => 250.00,
            ],
            [
                'name' => 'Sessão de Terapia',
                'description' => 'Acompanhamento terapêutico regular.',
                'duration_minutes' => 45,
                'price' => 150.00,
            ],
            [
                'name' => 'Orientação de Pais',
                'description' => 'Sessão exclusiva para orientação e suporte aos pais.',
                'duration_minutes' => 60,
                'price' => 200.00,
            ],
        ];

        foreach ($services as $service) {
            Service::create($service);
        }
    }
}
