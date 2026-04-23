import MainLayout from '@/Layouts/MainLayout';
import { Head, Link } from '@inertiajs/react';

export default function AgregarNuevosUsu() {
    return (
        <MainLayout>
            <Head title="Agregar Nuevos Usuarios" />

            <div className="titulo">
                <h1>Agregar Usuarios Nuevos</h1>
            </div>

            <div className="contenedor-agregar">
                <form className="formulario">
                    <div className="fila">
                        <label>Correo Electrónico:</label>
                        <input className="entrada" type="email" />
                    </div>
                    <div className="fila">
                        <label>Número de Identificación:</label>
                        <input className="entrada" type="text" />
                    </div>
                    <div className="fila">
                        <label>Programa de Formación:</label>
                        <input className="entrada" type="text" />
                    </div>
                    
                    <div className="botones-usuario">
                        <Link href="/usuarios" className="btn-cancelar">
                            Cancelar
                        </Link>
                        {/* Más adelante este botón enviará los datos a la Base de Datos */}
                        <button type="button" className="btn-actualizar">
                            Crear
                        </button>
                    </div>
                </form>
            </div>
        </MainLayout>
    );
}