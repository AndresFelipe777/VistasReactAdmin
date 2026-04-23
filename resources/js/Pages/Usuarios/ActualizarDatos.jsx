import MainLayout from '@/Layouts/MainLayout';
import { Head, Link } from '@inertiajs/react';

export default function ActualizarDatos() {
    return (
        <MainLayout>
            <Head title="Actualizar Datos Del Aprendiz" />

            <div className="titulo-burbuja">
                <h1>Actualizar Datos Del Aprendiz</h1>
            </div>

            <div className="caja-formulario">
                <div className="form-columna">
                    <div className="fila">
                        <label>Correo Electrónico:</label>
                        <input className="entrada" type="email" />
                    </div>
                    <div className="fila">
                        <label>Tipo De Identificación:</label>
                        <input className="entrada" type="text" />
                    </div>
                    <div className="fila">
                        <label>Número De Identificación:</label>
                        <input className="entrada" type="text" />
                    </div>
                </div>

                <div className="form-columna">
                    <div className="fila">
                        <label>Dirección:</label>
                        <input className="entrada" type="text" />
                    </div>
                    <div className="fila">
                        <label>Teléfono:</label>
                        <input className="entrada" type="text" />
                    </div>
                    <div className="fila">
                        <label>PIN:</label>
                        <input className="entrada" type="text" />
                    </div>
                </div>
            </div>

            <div className="botones-acciones">
                <Link href="/usuarios" className="btn-cancelar">
                    CANCELAR
                </Link>
                <Link href="/mensaje/actualizar" className="btn-cancelar">
                    ACTUALIZAR
                </Link>
            </div>
        </MainLayout>
    );
}