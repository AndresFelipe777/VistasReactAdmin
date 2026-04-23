import { useState, useRef } from 'react';
import MainLayout from '@/Layouts/MainLayout';
import { Link, Head } from '@inertiajs/react';

export default function Index() {
    // Estados para los buscadores
    const [busquedaInstructor, setBusquedaInstructor] = useState('');
    const [busquedaAprendiz, setBusquedaAprendiz] = useState('');
    
    // Referencias para mover los carruseles
    const carruselInstructoresRef = useRef(null);
    const carruselAprendicesRef = useRef(null);

    const moverCarrusel = (ref, direccion) => {
        if (ref.current) {
            ref.current.scrollLeft += direccion * 360; 
        }
    };

    // Datos de ejemplo: Instructores
    const instructores = [
        { id: 1, nombre: 'Juan Stiven Gonzales', cc: '1061567890', ficha: '3142101', prog: 'ADSO', nivel: 'Tecnólogo', jor: 'Tarde' },
        { id: 2, nombre: 'María Fernanda López', cc: '1061888455', ficha: '3142102', prog: 'Análisis De Datos', nivel: 'Técnico', jor: 'Mañana' },
        { id: 3, nombre: 'Carlos Pérez', cc: '1061444222', ficha: '3142103', prog: 'Desarrollo Web', nivel: 'Tecnólogo', jor: 'Noche' },
        { id: 4, nombre: 'Ana Lucía Torres', cc: '1098765432', ficha: '3142104', prog: 'Multimedia', nivel: 'Tecnólogo', jor: 'Mañana' },
        { id: 5, nombre: 'Diego Ramírez', cc: '1077554433', ficha: '3142105', prog: 'Redes', nivel: 'Técnico', jor: 'Tarde' }
    ];

    // Datos de ejemplo: Aprendices
    const aprendices = [
        { id: 6, nombre: 'Laura Medina', cc: '1061567890', ficha: '3142101', prog: 'ADSO', nivel: 'Tecnólogo', jor: 'Tarde' },
        { id: 7, nombre: 'Sebastian Andres Arcos', cc: '1061888455', ficha: '3142102', prog: 'Análisis De Datos', nivel: 'Técnico', jor: 'Mañana' },
        { id: 8, nombre: 'Camilo Montegranario', cc: '1061444222', ficha: '3142103', prog: 'Desarrollo Web', nivel: 'Tecnólogo', jor: 'Noche' },
        { id: 9, nombre: 'Valentina Muñoz', cc: '1088332211', ficha: '3142104', prog: 'Sistemas', nivel: 'Técnico', jor: 'Tarde' },
        { id: 10, nombre: 'Kevin Esteban Cruz', cc: '1077123499', ficha: '3142105', prog: 'Diseño Gráfico', nivel: 'Tecnólogo', jor: 'Mañana' }
    ];

    // Filtros de búsqueda
    const instructoresFiltrados = instructores.filter(inst => 
        inst.nombre.toLowerCase().includes(busquedaInstructor.toLowerCase())
    );
    const aprendicesFiltrados = aprendices.filter(apr => 
        apr.nombre.toLowerCase().includes(busquedaAprendiz.toLowerCase())
    );

    return (
        <MainLayout>
            <Head title="Panel de Administrador" />

            {/* SECCIÓN INSTRUCTORES */}
            <div className="caja-instructores">
                <h1 className="h1instructores">Instructores</h1>
            </div>

            <div className="contenedor-busqueda">
                <input 
                    type="text" 
                    className="barra-busqueda" 
                    placeholder="Buscar instructor por nombre..."
                    value={busquedaInstructor}
                    onChange={(e) => setBusquedaInstructor(e.target.value)}
                />
            </div>

            <div className="contenedor-carrusel">
                <button className="flecha flecha-izquierda" onClick={() => moverCarrusel(carruselInstructoresRef, -1)}>❮</button>

                <div className="instructores carrusel-usuarios" ref={carruselInstructoresRef}>
                    {instructoresFiltrados.map((inst) => (
                        <div className="ejeminstru01" key={inst.id}>
                            <div className="card-header">
                                {/* Ruta absoluta para que Vite la encuentre */}
                                <img className="imginstructores" src="/Img/hamster.jpg" alt={inst.nombre} />
                                <div className="nombre-opciones">
                                    <h2>{inst.nombre}</h2>
                                    <div className="opciones">
                                        <button className="btn-opciones">►</button>
                                        <div className="menu-opciones">
                                            <Link href={`/usuarios/actualizar/${inst.id}`}>Actualizar</Link>
                                            <Link href={`/usuarios/borrar/${inst.id}`}>Borrar</Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <p>C.C.: {inst.cc}</p>
                            <p>Ficha: {inst.ficha}</p>
                            <p>Programa: {inst.prog}</p>
                            <p>Jornada: {inst.jor}</p>
                            <p>Nivel de formacion: {inst.nivel}</p>
                        </div>
                    ))}
                </div>

                <button className="flecha flecha-derecha" onClick={() => moverCarrusel(carruselInstructoresRef, 1)}>❯</button>
            </div>

            {/* SECCIÓN APRENDICES */}
            <div className="caja-aprendices">
                <h1 className="h1aprendices">Aprendices</h1>
            </div>

            <div className="contenedor-busqueda">
                <input 
                    type="text" 
                    className="barra-busqueda" 
                    placeholder="Buscar aprendiz por nombre..."
                    value={busquedaAprendiz}
                    onChange={(e) => setBusquedaAprendiz(e.target.value)}
                />
            </div>

            <div className="contenedor-carrusel">
                <button className="flecha flecha-izquierda" onClick={() => moverCarrusel(carruselAprendicesRef, -1)}>❮</button>

                <div className="aprendices carrusel-usuarios" ref={carruselAprendicesRef}>
                    {aprendicesFiltrados.map((apr) => (
                        <div className="ejeminstru01" key={apr.id}>
                            <div className="card-header">
                                {/* Ruta absoluta para que Vite la encuentre */}
                                <img className="imginstructores" src="/Img/hamster.jpg" alt={apr.nombre} />
                                <div className="nombre-opciones">
                                    <h2>{apr.nombre}</h2>
                                    <div className="opciones">
                                        <button className="btn-opciones">►</button>
                                        <div className="menu-opciones">
                                            <Link href={`/usuarios/actualizar/${apr.id}`}>Actualizar</Link>
                                            <Link href={`/usuarios/borrar/${apr.id}`}>Borrar</Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <p>C.C.: {apr.cc}</p>
                            <p>Ficha: {apr.ficha}</p>
                            <p>Programa: {apr.prog}</p>
                            <p>Jornada: {apr.jor}</p>
                            <p>Nivel de formacion: {apr.nivel}</p>
                        </div>
                    ))}
                </div>

                <button className="flecha flecha-derecha" onClick={() => moverCarrusel(carruselAprendicesRef, 1)}>❯</button>
            </div>
        </MainLayout>
    );
}