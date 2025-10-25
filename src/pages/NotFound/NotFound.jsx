import { useNavigate } from "react-router-dom";
import './NotFound.css';

const NotFound = () => {
    const navigate = useNavigate();
    return (
        <div className="not-found-container">
           <div className="not-found-content">
               <h1 className="not-found-title">404 - Not Found</h1>
               <h2 className="not-found-subtitle">¡Ups! La página que buscas no existe.</h2>
               <p className="not-found-message">Lo sentimos, no pudimos encontrar la página que estabas buscando.</p>
               <button className="not-found-button" onClick={() => navigate("/")}>Ir a Inicio</button>
            </div> 
        </div>
    );
}
export default NotFound;