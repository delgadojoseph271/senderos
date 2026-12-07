<?php

namespace Database\Seeders;

use App\Models\Guide;
use Illuminate\Database\Seeder;

class GuideSeeder extends Seeder
{
    public function run(): void
    {
        $guides = [
            [
                'name' => 'Carlos Mendoza',
                'phone' => '+507 6712-4589',
                'whatsapp' => '+50767124589',
                'bio' => 'Guía certificado por la ATP y MiAmbiente con 12 años liderando travesías en el Parque Nacional Volcán Barú y el Sendero Los Quetzales. Especialista en avistamiento del quetzal y rescate en alta montaña (WFR).',
                'photo' => 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=80',
            ],
            [
                'name' => 'María Castillo',
                'phone' => '+507 6890-2341',
                'whatsapp' => '+50768902341',
                'bio' => 'Agrónoma y guía nativa de Cerro Punta con profundo dominio de la flora endémica del bosque nuboso Talamanca y los sistemas de cultivo en terrazas volcánicas de Tierras Altas.',
                'photo' => 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&auto=format&fit=crop&q=80',
            ],
            [
                'name' => 'Roberto Quintero',
                'phone' => '+507 6533-8912',
                'whatsapp' => '+50765338912',
                'bio' => 'Instructor de aguas bravas certificado por la International Rafting Federation (IRF). Más de 600 descensos guiados en los ríos Chiriquí, Chiriquí Viejo y cañones de Gualaca.',
                'photo' => 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&auto=format&fit=crop&q=80',
            ],
            [
                'name' => 'Ana Jiménez',
                'phone' => '+507 6920-7744',
                'whatsapp' => '+50769207744',
                'bio' => 'Catadora Q-Grader e intérprete bilingüe de la Ruta del Café en Boquete. Conduce recorridos técnicos por fincas de Geisha en Jaramillo, Horqueta y Palmira.',
                'photo' => 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&auto=format&fit=crop&q=80',
            ],
            [
                'name' => 'Luis Gómez',
                'phone' => '+507 6418-9902',
                'whatsapp' => '+50764189902',
                'bio' => 'Capitán de embarcación menor acreditado por la AMP en Boca Chica. Guía de navegación isleña, avistamiento responsable de cetáceos y arrecifes del Golfo de Chiriquí.',
                'photo' => 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&auto=format&fit=crop&q=80',
            ],
            [
                'name' => 'Elena Rodríguez',
                'phone' => '+507 6674-3120',
                'whatsapp' => '+50766743120',
                'bio' => 'Bióloga conservacionista enfocada en senderos de cascadas y termalismo en Caldera y Gualaca. Promotora de turismo comunitario e interpretación ambiental.',
                'photo' => 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&auto=format&fit=crop&q=80',
            ],
        ];

        foreach ($guides as $guide) {
            Guide::create($guide);
        }
    }
}
