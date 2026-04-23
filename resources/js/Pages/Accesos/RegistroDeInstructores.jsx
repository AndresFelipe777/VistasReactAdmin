import MainLayout from '@/Layouts/MainLayout';
import { Head } from '@inertiajs/react';

export default function RegistroDeInstructores() {
    const accesos = [
        { id: 1, nombre: 'Juan Pablo', fecha: '29/10/2026', hora: '12:50 PM', ficha: 'ADSO 3142101', doc: '1062291653' },
        { id: 2, nombre: 'Mariani Dorado', fecha: '29/07/2026', hora: '12:55 PM', ficha: '3142101', doc: '1062291998' },
        { id: 3, nombre: 'Rene Zemanate', fecha: '12/08/2026', hora: '12:40 PM', ficha: '3142321', doc: '106226789' },
        { id: 4, nombre: 'Fernando betancourth', fecha: '23/10/2026', hora: '1:00 PM', ficha: '3142101', doc: '106223472' }
    ];

    return (
        <MainLayout>
            <Head title="Registro De Instructores" />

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
                                        <h5 className="h5">Lider Ficha: {acceso.ficha}</h5>
                                        <h5>Instructor</h5>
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