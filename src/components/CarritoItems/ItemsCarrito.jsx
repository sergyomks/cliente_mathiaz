import { AppContext } from '../../context/AppContext';
import './ItemsCarrito.css';
import React, { useContext } from 'react'

const ItemsCarrito = () => {
   const {cartItems, removeFromCart, updateQuantity}=useContext(AppContext);
   console.log('articulos del carrito componente', cartItems);

  return (
    <div className="p-3 h-100 overflow-y-auto">
      {cartItems.length===0?(
        <p className="text-light">
          tu carrito está vacío.
        </p>
      ):(
        <div className="cart-items-list">
          {cartItems.map((item, index)=>(
            <div className="cart-item mb-3 p-3 bg-dark rounded" key={index}>
              <div className="d-flex justify-content-between align-items-center mb-2">
                  <h6 className="mb-0 text-light">{item.nombre}</h6>
                  
                  <p className="mb-0 text-light">
                    S/{(item.precio*item.quantity).toFixed(2)}
                  </p>
              </div>
              <div className="d-flex justify-content-between align-items-center mb-2">
                  <h6 className="mb-0 text-light">Talla: {item.talla}</h6>
              </div>
              
              <div className="d-flex justify-content-between align-item-center">
                <div className="d-flex align-items center gap-2">
                  <button className="btn btn-danger btn-sm" onClick={()=>updateQuantity(item.itemId,item.quantity-1)} disabled={item.quantity===1} >
                    <i className="bi bi-dash"></i>
                  </button>
                  <span className="text-light">{item.quantity}</span>
                  <button className="btn btn-primary btn-sm" onClick={()=>updateQuantity(item.itemId, item.quantity+1)}>
                    <i className="bi bi-plus"></i>
                  </button>
                </div>
                <button className="btn btn-danger btn-sm" style={{width:"auto"}} onClick={()=>removeFromCart(item.itemId)}>
                  <i className="bi bi-trash"></i>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default ItemsCarrito;