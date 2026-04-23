<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

// Rutas de Usuarios
Route::get('/', function () { return Inertia::render('Usuarios/Index'); });
Route::get('/usuarios', function () { return Inertia::render('Usuarios/Index'); });
Route::get('/usuarios/crear', function () { return Inertia::render('Usuarios/AgregarNuevosUsu'); });
Route::get('/usuarios/actualizar/{id}', function () { return Inertia::render('Usuarios/ActualizarDatos'); });

// Rutas de Accesos
Route::get('/acceso/aprendices', function () { return Inertia::render('Accesos/RegistroDeAcceso'); });
Route::get('/acceso/instructores', function () { return Inertia::render('Accesos/RegistroDeInstructores'); });

// Rutas de Reportes
Route::get('/reportes/novedades', function () { return Inertia::render('Reportes/ReporteNovedades'); });
Route::get('/reportes/instructor', function () { return Inertia::render('Reportes/ReporteInstructor'); });

// Rutas de Mensajes
Route::get('/mensaje/actualizar', function () { 
    return Inertia::render('Mensajes/MensajeAccion', [
        'titulo' => 'Usuario Actualizado Correctamente',
        'descripcion' => 'Los datos del usuario han sido modificados y guardados en el sistema.',
        'tipo' => 'exito'
    ]); 
});

