import React from 'react'
import './GestionCategoria.css';
import CategoriaFormulario from '../../components/FormularioCategoria/CategoriaFormulario.jsx';
import CategoriaLista from '../../components/ListaCategoria/CategoriaLista.jsx';


const GestionCategoria = () => {
  return (
    <div className='categoria-container text-light'>
      <div className='left-column'>
        <CategoriaFormulario />
      </div>
      <div className='right-column'>
        <CategoriaLista />
      </div>

    </div>
  )
}

export default GestionCategoria;