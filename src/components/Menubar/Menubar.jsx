import { Link, useLocation, useNavigate } from 'react-router-dom';
import { assets } from '../../assets/assets';
import './Menubar.css';
import { useContext } from 'react';
import { AppContext } from '../../context/AppContext';

const Menubar = () => {
    const navigate= useNavigate();
    const location= useLocation();
    const {setAuthData, auth}=useContext(AppContext);
    const logout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('rol');
        setAuthData(null, null);
        navigate('/login');
    };
    const isActive = (path) => {
        return location.pathname === path ;
    };
    const isAdmin = auth.rol === 'ROLE_ADMIN';

    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-2">
            <a className="navbar-brand" href="#">
                <img src={assets.logo} alt="Logo" height="40" />
            </a>
            <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                <span className="navbar-toggler-icon"></span>
            </button>
            <div className="collapse navbar-collapse p-2" id="navbarNav">
                <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                    <li className="nav-item">
                        <Link className={`nav-link ${isActive('/dashboard')? 'fw-bold text-warning' : ''}`}  to="/dashboard">Dashboard</Link>
                    </li>
                    <li className="nav-item">
                        <Link className={`nav-link ${isActive('/explorar')? 'fw-bold text-warning' : ''}`}  to="/explorar">Explorar</Link>
                    </li>
                    {
                        isAdmin &&(
                            <>
                              <li className="nav-item">
                        <Link className={`nav-link ${isActive('/producto')? 'fw-bold text-warning' : ''}`}  to="/producto">Gestionar Productos</Link>
                    </li>
                    <li className="nav-item">
                        <Link className={`nav-link ${isActive('/categoria')? 'fw-bold text-warning' : ''}`}  to="/categoria">Gestionar Categorias</Link>
                    </li>
                    <li className="nav-item">
                        <Link className={`nav-link ${isActive('/usuario')? 'fw-bold text-warning' : ''}`}  to="/usuario">Gestionar Usuarios</Link>
                    </li>
                            </>
                        )
                    }
                    <li className="nav-item">
                        <Link className={`nav-link ${isActive('/orders')? 'fw-bold text-warning' : ''}`}  to="/orders">Historial de Pedidos</Link>
                    </li>
                </ul>
                
                {/* aqui va estar perfil*/}
                <ul className="navbar-nav ms-auto ms-md-0 me-3 me-lg-4">
                    <li className="nav-item dropdown">
                        <a href="" className="nav-link dropdown-toggle" id='navbarDropdown' role="button" data-bs-toggle="dropdown" aria-expanded="false">
                            <img src={assets.perfil} alt="Perfil" width={32} height={32} className="rounded-circle" />
                        </a>
                        <ul className="dropdown-menu dropdown-menu-end" aria-labelledby='navbarDropdown'>
                            <li>
                                <a className="dropdown-item" href="#">Configuracion</a>
                                <a className="dropdown-item" href="#">Notificaciones</a>
                            </li>
                            <li><hr className="dropdown-divider" /></li>
                            <a href="" className="dropdown-item" onClick={logout}>Cerrar Sesión</a>
                        </ul>
                    </li>
                </ul>
            </div>
        </nav>
    );
};

export default Menubar;