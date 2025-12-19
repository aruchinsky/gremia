<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Laravel\Fortify\Features;
use App\Http\Controllers\LandingController;
use App\Models\Noticia;

Route::get('/', [LandingController::class, 'index'])
    ->name('home');

Route::get('/noticias', function () {
    return Inertia::render('Noticias/Index');
})->name('landing.noticias.index');

Route::get('/noticias/{noticia}', function (Noticia $noticia) {
    return Inertia::render('Noticias/Show', [
        'noticia' => $noticia,
    ]);
})->name('landing.noticias.show');

Route::get('/afiliacion', function () {
    return Inertia::render('afiliacion/index');
})->name('afiliacion');



Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', function () {
        return Inertia::render('dashboard');
    })->name('dashboard');
});

require __DIR__.'/settings.php';
