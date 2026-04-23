import MainLayout from '@/Layouts/MainLayout';
import { Head } from '@inertiajs/react';

export default function RegistroDeAcceso() {
    // Simulamos los datos para no repetir tanto HTML
    const accesos = [
        { id: 1, nombre: 'Andres volveras', fecha: '07/29/2026', hora: '12:45 PM', ficha: '3142101', doc: '1062291653' },
        { id: 2, nombre: 'Laura Medina', fecha: '07/29/2026', hora: '12:45 PM', ficha: '3142101', doc: '1062291653' },
        { id: 3, nombre: 'Sebastian Arcos', fecha: '07/29/2026', hora: '12:45 PM', ficha: '3142101', doc: '1062291653' },
        { id: 4, nombre: 'Johan Mera', fecha: '07/29/2026', hora: '12:45 PM', ficha: '3142101', doc: '1062291653' }
    ];

    return (
        <MainLayout>
            <Head title="Registro De Acceso - Aprendices" />

            <div className="login-box01">
                <h2>Registro De Acceso</h2>
            </div>

            <div className="container">
                <div className="login-box">
                    {accesos.map((acceso) => (
                        <div className="caja" key={acceso.id}>
                            <div className="cajita">
                                <div className="grid-container">
                                    <div className="columna">
                                        <h5 className="h5">Nombre y apellido</h5><br />
                                        <p>{acceso.nombre}</p>
                                    </div>
                                    <div className="columna">
                                        <h5 className="h5">Fecha de ingreso</h5><br />
                                        <h5>{acceso.fecha}</h5>
                                    </div>
                                    <div className="columna">
                                        <h5 className="h5">Hora</h5><br />
                                        <h5>{acceso.hora}</h5>
                                    </div>
                                    <div className="columna">
                                        <h5 className="h5">Ficha : {acceso.ficha}</h5>
                                        <h5>Aprendiz</h5>
                                        <h5>ID:{acceso.doc}</h5>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </MainLayout>
    );
}