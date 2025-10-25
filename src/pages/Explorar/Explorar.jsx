import React, { useContext, useState } from 'react'
import './Explorar.css';
import { AppContext } from '../../context/AppContext.jsx';
import CategoriaMostrar from '../../components/MostrarCategoria/CategoriaMostrar.jsx';
import ProductoMostrar from '../../components/MostrarProducto/ProductoMostrar.jsx';
import ClienteFormulario from '../../components/FormularioCliente/ClienteFormulario.jsx';
import ItemsCarrito from '../../components/CarritoItems/ItemsCarrito.jsx';
import ResumenCarrito from '../../components/CarritoResumen/ResumenCarrito.jsx';

const Explorar = () => {
  const { categorias } = useContext(AppContext);
  const [selectedCategoria, setSelectedCategoria] = useState("");
  const [clienteNombre, setClienteNombre]=useState("");
  const [numeroDni, setNumeroDni]=useState("");

  return (
    <div className='explorar-container text-light'>
      <div className="left-column">
        <div className="first-row" style={{overflowY: 'auto'}}>
          <CategoriaMostrar categorias={categorias} selectedCategoria={selectedCategoria} setSelectedCategoria={setSelectedCategoria}/>
        </div>
        <hr className='horizontal-line'/>
        <div className="second-row" style={{overflowY: 'auto'}}>
           <ProductoMostrar selectedCategoria={selectedCategoria} />
        </div>
      </div>
      <div className="right-column d-flex flex-column">
        <div className="customer-form-container" style={{height:'15%'}}>
          <ClienteFormulario
            clienteNombre={clienteNombre}
            numeroDni={numeroDni}
            setClienteNombre={setClienteNombre}
            setNumeroDni={setNumeroDni}
          />
        </div>
        <hr className='my-3 text-light' />
        <div className='cart-items-container' style={{height:'50%', overflowY: 'auto'}}>
           <ItemsCarrito/>
        </div>
        <div className='cart-summary-container' style={{height:'30%'}}>
          <ResumenCarrito
            clienteNombre={clienteNombre}
            numeroDni={numeroDni}
            setClienteNombre={setClienteNombre}
            setNumeroDni={setNumeroDni}
          />
        </div>
      </div>
    </div>
  )
}

export default Explorar;