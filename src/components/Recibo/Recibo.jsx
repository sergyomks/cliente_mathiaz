import React from 'react'
import './Recibo.css';
import './Print.css';

const Recibo = ({detallePedido, onClose, onPrint}) => {
  
  return (
    <div className='receipt-popup-overlay text-dark'>
      <div className="receipt-popup">
        <div className="text-center mb-4">
          <i className="bi bi-check-circle fill text-success fs-1"></i>
        </div>
        <h3 className="text-center mb-4">Recibo de pedido</h3>
        <p>
          <strong>Pedido ID:</strong>{detallePedido.orderId}
        </p>
        <p>
          <strong>Nombre:</strong>{detallePedido.clienteNombre}
        </p>
        <p>
          <strong>DNI:</strong>{detallePedido.numeroDni}
        </p>
        <hr className="my-3" />
        <h5 className="mb-3">Pedido de productos</h5>
        <div className="cart-items-scrollable">
  {detallePedido.items.map((item, index) => (
  <div key={index} className="d-flex flex-column mb-2 text-start">
    <span>{item.nombre}</span>
    <span>Cantidad: {item.quantity}</span>
    <span>S/{(item.precio * item.quantity).toFixed(2)}</span>
    <span>Talla: {item.talla}</span>
  </div>
))}
</div>
        <hr className="my-3" />
        <div className="d-flex justify-content-between mb-2">
          <span>
            <strong>SubTotal:</strong>
          </span>
          <span>S/{detallePedido.subTotal.toFixed(2)}</span>
        </div>
        <div className="d-flex justify-content-between mb-2">
          <span>
            <strong>Impuesto (18%):</strong>
          </span>
          <span>S/{detallePedido.impuesto.toFixed(2)}</span>
        </div>
        <div className="d-flex justify-content-between mb-4">
           <span>
            <strong>Total:</strong>
          </span>
          <span>S/{detallePedido.grandTotal.toFixed(2)}</span>
        </div>
        <p>
          <strong>Metodo Pago:</strong>{detallePedido.metodoPago}
        </p>
        {
          detallePedido.metodoPago==="UPI"&&(
            <>
              <p>
                <strong>Mercado Pago Pedido ID:</strong>{detallePedido.mercadopagoOrderId}
              </p>
              <p>
                <strong>Mercado Pago ID:</strong>{detallePedido.mercadopagoId}
              </p>
            </>
          )
        }
        <div className="d-flex justify-content-end gap-3 mt-4">
          <button className='btn btn-warning' onClick={onPrint}>Imprimir recibo</button>
          <button className='btn btn-danger' onClick={onClose}>Cerrar</button>
        </div>
      </div>
    </div>
  )
}

export default Recibo;