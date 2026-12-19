<?php

use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return view('welcome');
});

Route::get('/images-stream/{path}', function ($path) {
    $absolutePath = storage_path("app/public/" . $path);
    if (file_exists($absolutePath)) {
        return new \Symfony\Component\HttpFoundation\BinaryFileResponse($absolutePath);
    }
    abort(404);
})->where('path', '.*');
