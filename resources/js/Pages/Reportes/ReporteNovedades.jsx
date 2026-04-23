import MainLayout from '@/Layouts/MainLayout';
import { Head } from '@inertiajs/react';

export default function ReporteNovedades() {
    return (
        <MainLayout>
            <Head title="Reporte De Novedades" />

            <div className="titulo">
                <h1>Comprobante De Ingreso</h1>
            </div>

            <div className="contenedor-formulario">
                <div className="formulario">
                    <div className="fila">
                        <label>Elemento:</label>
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
                        <label>Accesorio Adicional:</label>
                        <input className="entrada" type="text" />
                    </div>
                    <div className="fila">
                        <label>Propietario:</label>
                        <input className="entrada" type="text" />
                    </div>
                    <div className="fila">
                        <label>Administrador que Registra:</label>
                        <input className="entrada" type="text" />
                    </div>
                </div>
                
                <div className="aviso">
                    <h3>AVISO</h3>
                    <p>El Centro De Servicio Y Comercio no se hace responsable por daño o perdida de los equipos o elementos ajenos ingresados a la institucion</p>
                </div>

                <div className="enviar">
                    <h3>Enviar</h3>
                </div>
            </div>
        </MainLayout>
    );
}