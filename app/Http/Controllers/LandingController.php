<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Noticia;
use Inertia\Inertia;
use Illuminate\Support\Collection;
use Illuminate\Support\Carbon;

class LandingController extends Controller
{
    public function index()
    {
        $noticias = collect([
            [
                'id' => 1,
                'titulo' => 'Reunión de Comisión Directiva',
                'contenido' => 'Se realizó una nueva reunión de la comisión directiva para tratar temas salariales y agenda gremial.',
                'imagen' => '/images/noticias/reunion1.jpg',
                'created_at' => Carbon::now()->subDays(1)->toISOString(),
            ],
            [
                'id' => 2,
                'titulo' => 'Capacitación docente provincial',
                'contenido' => 'ADF participó en una jornada de capacitación para docentes de toda la provincia.',
                'imagen' => '/images/noticias/reunion2.jpg',
                'created_at' => Carbon::now()->subDays(3)->toISOString(),
            ],
            [
                'id' => 3,
                'titulo' => 'Nuevos convenios para afiliados',
                'contenido' => 'Se anunciaron nuevos convenios con comercios y hoteles para afiliados.',
                'imagen' => '/images/noticias/reunion3.jpg',
                'created_at' => Carbon::now()->subDays(5)->toISOString(),
            ],
        ]);

        return Inertia::render('welcome', [
            'noticias' => $noticias,
        ]);
    }
}
