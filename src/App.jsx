import { Route, Routes, useLocation, Navigate } from "react-router-dom";
import Menubar from "./components/Menubar/Menubar";
import Dashboard from "./pages/Dashboard/Dashboard.jsx";
import Explorar from "./pages/Explorar/Explorar.jsx";
import GestionCategoria from "./pages/GestionCategoria/GestionCategoria.jsx";
import GestionProducto from "./pages/GestionProducto/GestionProducto.jsx";
import GestionUsuario from "./pages/GestionUsuario/GestionUsuario.jsx";
import { Toaster } from "react-hot-toast";
import Login from "./pages/Login/Login.jsx";
import HistorialPedido from "./pages/HistorialPedido/HistorialPedido.jsx";
import { useContext } from "react";
import { AppContext} from "./context/AppContext.jsx";
import NotFound from "./pages/NotFound/NotFound.jsx";



const App =()=>{
  const location=useLocation();
  const {auth} = useContext(AppContext);
  const LoginRoute=({element})=>{
    if (auth.token) {
      return <Navigate to="/dashboard" replace />;
    }
    return element;
  }
  const ProtectedRoute = ({ element, allowedRoles }) => {
    if (!auth.token) {
        return <Navigate to="/login" replace />;
    }
    if (allowedRoles && !allowedRoles.includes(auth.rol)) {
        return <Navigate to="/dashboard" replace />;
    }
    return element;
};
  return (
    <div>
      {location.pathname !== '/login' && <Menubar />}
      <Toaster />
      <Routes>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/explorar" element={<Explorar />} />
        <Route path="/categoria" element={<ProtectedRoute element={<GestionCategoria />} allowedRoles={['ROLE_ADMIN']} />} />
        <Route path="/producto" element={<ProtectedRoute element={<GestionProducto />} allowedRoles={['ROLE_ADMIN']} />} />
        <Route path="/usuario" element={<ProtectedRoute element={<GestionUsuario />} allowedRoles={['ROLE_ADMIN']} />} />
        <Route path="/login" element={<LoginRoute element={<Login />} />} />
        <Route path="/orders" element={<HistorialPedido />} />
        <Route path="/" element={<Dashboard />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  )
}
export default App;