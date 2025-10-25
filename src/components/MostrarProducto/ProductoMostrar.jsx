import { useContext, useState } from 'react';
import './ProductoMostrar.css';
import React from 'react'
import { AppContext } from '../../context/AppContext';
import Item from '../Item/Item';
import SearchBox from '../SearchBox/SearchBox';

const ProductoMostrar = ({selectedCategoria}) => {
  const { itemsData } = useContext(AppContext);
  const [searchText, setSearchText] = useState('');
  const filteredItems = itemsData.filter(item => {
    if(!selectedCategoria) return true;
    return item.categoriaId===selectedCategoria;
}).filter(item=>item.nombre.toLowerCase().includes(searchText.toLowerCase()));

  return (
    <div className="p-3">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <SearchBox onSearch={setSearchText} />
        </div>
      </div>
      <div className="row g-3">
        {filteredItems.map((item, index) => (
          <div className="col-md-4 col-sm-6" key={index}>
            <Item
              itemNombre={item.nombre}
              itemPrecio={item.precio}
              itemTalla={item.talla}
              itemImage={item.imgUrl}
              itemId={item.itemId}
            />
          </div>
        ))}
      </div>
      
    </div>
  )
}

export default ProductoMostrar;