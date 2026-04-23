import MainLayout from '@/Layouts/MainLayout';
import { Head, Link } from '@inertiajs/react';

export default function MensajeAccion({ titulo, descripcion, tipo }) {
    return (
        <MainLayout>
            <Head title={titulo} />

            <div className="titulo">
                <h1>{titulo}</h1>
            </div>

            <div className="contenedor-formulario">
                <div className={`mensaje-exito ${tipo === 'advertencia' ? 'advertencia' : ''}`}>
                    <h2>{tipo === 'advertencia' ? '⚠️' : '✅'} {titulo}</h2>
                    <p>{descripcion}</p>
                </div>

                <div className="botones-actua-usuario">
                    <Link href="/usuarios" className="btn-cancelar">
                        Volver al panel
                    </Link>
                </div>
            </div>
        </MainLayout>
    );
}