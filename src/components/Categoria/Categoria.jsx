import './Categoria.css';
import React from 'react'

const Categoria = ({categoriaNombre, imgUrl, numberOfProductos, color, isSelected, onClick}) => {
  return (
    <div className="d-flex align-items-center p-3 rounded gap-1 position-realative  categoria-hover" style={{backgroundColor: color, cursor: 'pointer'}}
         onClick={onClick}
         >
        <div style={{position:'relative', marginRight:'15px'}}>
          <img src={imgUrl} alt={categoriaNombre} className='categoria-image'/>
        </div>
        <div>
            <h6 className='text-white mb-0'>{categoriaNombre}</h6>
            <p className='text-white'>{numberOfProductos} productos</p>
        </div>
        {isSelected && <div className='active-categoria'></div>}
    </div>
  )
}

export default Categoria;