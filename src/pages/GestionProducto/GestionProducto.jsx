import React from 'react';
import './GestionProducto.css';
import ProductoFormulario from '../../components/FormularioProducto/ProductoFormulario.jsx';
import ProductoLista from '../../components/ListaProducto/ProductoLista.jsx';

const GestionProducto = () => {
  return (
     <div className='items-container text-light'>
      <div className='left-column'>
        <ProductoFormulario />
      </div>
      <div className='right-column'>
        <ProductoLista />
      </div>

    </div>
  )
}

export default GestionProducto