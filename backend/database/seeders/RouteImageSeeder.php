<?php

namespace Database\Seeders;

use App\Models\RouteImage;
use Illuminate\Database\Seeder;

class RouteImageSeeder extends Seeder
{
    public function run(): void
    {
        $images = [
            // 1. Sendero Los Quetzales
            ['route_id' => 1, 'image_url' => '/images/routes/sendero-los-quetzales.jpg', 'sort_order' => 0],
            ['route_id' => 1, 'image_url' => '/images/routes/quetzales-real-1.jpg', 'sort_order' => 1],
            ['route_id' => 1, 'image_url' => '/images/routes/cascada-escondida.jpg', 'sort_order' => 2],
            // 2. Volcán Barú
            ['route_id' => 2, 'image_url' => '/images/routes/ascenso-al-volcan-baru.jpg', 'sort_order' => 0],
            ['route_id' => 2, 'image_url' => '/images/routes/volcan-baru-real-2.jpg', 'sort_order' => 1],
            ['route_id' => 2, 'image_url' => '/images/routes/volcan-baru-real-1.jpg', 'sort_order' => 2],
            // 3. Cascada Escondida
            ['route_id' => 3, 'image_url' => '/images/routes/cascada-escondida.jpg', 'sort_order' => 0],
            ['route_id' => 3, 'image_url' => '/images/routes/sendero-los-quetzales.jpg', 'sort_order' => 1],
            // 4. Termales de Caldera
            ['route_id' => 4, 'image_url' => '/images/routes/termales-de-caldera.jpg', 'sort_order' => 0],
            // 5. Ruta del Café
            ['route_id' => 5, 'image_url' => '/images/routes/ruta-del-cafe-de-boquete.jpg', 'sort_order' => 0],
            ['route_id' => 5, 'image_url' => '/images/routes/mirador-de-cerro-punta.jpg', 'sort_order' => 1],
            // 6. Rafting
            ['route_id' => 6, 'image_url' => '/images/routes/rafting-en-rio-chiriqui.jpg', 'sort_order' => 0],
            // 7. Playa Las Lajas
            ['route_id' => 7, 'image_url' => '/images/routes/playa-las-lajas.jpg', 'sort_order' => 0],
            // 8. Boca Chica
            ['route_id' => 8, 'image_url' => '/images/routes/boca-chica-y-sus-islas.jpg', 'sort_order' => 0],
            // 9. Cerro Punta
            ['route_id' => 9, 'image_url' => '/images/routes/mirador-de-cerro-punta.jpg', 'sort_order' => 0],
            ['route_id' => 9, 'image_url' => '/images/routes/volcan-baru-real-1.jpg', 'sort_order' => 1],
            // 10. Cascada Los Chorros
            ['route_id' => 10, 'image_url' => '/images/routes/cascada-los-chorros.jpg', 'sort_order' => 0],
        ];

        foreach ($images as $image) {
            RouteImage::create($image);
        }
    }
}
