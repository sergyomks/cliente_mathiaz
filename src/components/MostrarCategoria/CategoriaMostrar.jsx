import { assets } from '../../assets/assets';
import Categoria from '../Categoria/Categoria';
import './CategoriaMostrar.css';
import React from 'react'

const CategoriaMostrar = ({categorias, selectedCategoria, setSelectedCategoria}) => {
  return (
    <div className='row g-3' style={{width: '100%', margin:0}}>
      <div className='col-md-3 col-sm-6' key="todos" style={{padding: '0 10px'}}>
        <Categoria 
            categoriaNombre="Productos"
            imgUrl={assets.producto}
            numberOfProductos={categorias.reduce((acc, cat)=>acc+cat.items,0)}
            color="#6c757d"
            isSelected={selectedCategoria === ""}
            onClick={() => setSelectedCategoria("")}
            />
      </div>
      
      {categorias.map(categoria => (
        <div className='col-md-3 col-sm-6' key={categoria.categoriaId} style={{padding: '0 10px'}}>
          <Categoria 
            categoriaNombre={categoria.nombre}
            imgUrl={categoria.imgUrl}
            numberOfProductos={categoria.items}
            color={categoria.color}
            isSelected={selectedCategoria === categoria.categoriaId}
            onClick={() => setSelectedCategoria(categoria.categoriaId)}
            />
        </div>
      ))}
    </div>
  )
}

export default CategoriaMostrar;