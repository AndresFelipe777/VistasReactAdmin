import { Link } from '@inertiajs/react';

export default function MainLayout({ children }) {
    return (
        <>
            <header className="barra-superior">
                <div className="logo">
                    <img src="/Img/logoSena.png" alt="Logo SENA" />
                </div>

                <nav className="menu-superior">
                    <div className="menu-desplegable">
                        <Link href="/usuarios" className="activo">Usuarios</Link>
                        <div className="submenu">
                            <Link href="/usuarios/crear">Crear usuarios</Link>
                        </div>
                    </div>

                    <div className="menu-desplegable">
                        <Link href="#">Registro De Acceso</Link>
                        <div className="submenu">
                            <Link href="/acceso/instructores">Instructores</Link>
                            <Link href="/acceso/aprendices">Aprendices</Link>
                        </div>
                    </div>

                    <Link href="/reportes/novedades">Reporte De Novedades</Link>
                    <Link href="/reportes/instructor">Reportes Al Instructor</Link>
                </nav>

                <div className="perfil">
                    <div className="perfil-info">
                        <img src="/Img/perfil.png" alt="Perfil" />
                        <div className="perfil-datos">
                            <span className="nombre">Juan Pablo</span>
                            <span className="id">ID: 387878223</span>
                            <span className="rol">Administrador</span>
                        </div>
                    </div>
                </div>
            </header>

            {/* Aquí se inyectará el contenido de cada vista individual */}
            <main>{children}</main>

            <div className="footer-end">
                <p>© 2026 <br /> SENA-SCS. <br /> Todos los derechos reservados.</p>
            </div>
        </>
    );
}