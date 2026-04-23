import MainLayout from '@/Layouts/MainLayout';
import { Head } from '@inertiajs/react';

export default function ReporteInstructor() {
    return (
        <MainLayout>
            <Head title="Reportes Al Instructor" />

            <div className="titulo">
                <h1>Generar Reporte</h1>
            </div>

            <div className="contenedor-formulario">
                <div className="formulario">
                    <div className="fila">
                        <label>Usuario:</label>
                        <input className="entrada" type="text" />
                    </div>
                    <div className="fila">
                        <label>Fecha:</label>
                        <input className="entrada" type="date" />
                    </div>
                    <div className="fila">
                        <label>Hora:</label>
                        <input className="entrada" type="time" />
                    </div>
                    <div className="fila">
                        <label>Asunto:</label>
                        <input className="entrada" type="text" />
                    </div>
                    <div className="fila">
                        <label>Descripción:</label>
                        <input className="entrada" type="text" />
                    </div>

                    <div className="enviar">
                        <h3>Enviar</h3>
                    </div>
                </div>
            </div>
        </MainLayout>
    );
}