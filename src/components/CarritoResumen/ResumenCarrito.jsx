import toast from 'react-hot-toast';
import { AppContext } from '../../context/AppContext';
import Recibo from '../Recibo/Recibo';
import './ResumenCarrito.css';
import React, { useContext, useState } from 'react'
import { crearPedido, eliminarPedidos } from '../../service/OrderService';
import {createMercadopagoOrder, verificarPago} from '../../service/PagoService';
import { AppConstants } from '../../util/constants';
import { Modal } from 'bootstrap';


const ResumenCarrito = ({clienteNombre, numeroDni, setClienteNombre, setNumeroDni}) => {
  const { cartItems, clearCart } = useContext(AppContext);
  const [isProcessing, setIsProcessing] = useState(false);
  const [detallePedido, setDetallePedido]= useState(null);
  const [showPopup, setShowPupup]= useState(false);

  const montoTotal = cartItems.reduce((total, item) => total + item.precio * item.quantity, 0);
  const impuesto = montoTotal *0.18;
  const grandTotal = montoTotal + impuesto;
  
  const clearAll=()=>{
    setClienteNombre("");
    setNumeroDni("");
    clearCart();
  }

  const placeOrder= ()=>{
    setShowPupup(true);
    clearAll();
  }
  const handlePrintReceipt=()=>{
    window.print();
  }

  const loadMercadoPagoScript=()=>{
    return new Promise ((resolve, )=>{
      const script=document.createElement("script");
      script.src="https://sdk.mercadopago.com/js/v2";
      script.onload=()=>resolve(true);
      script.onerror=()=>resolve(false);
      document.body.appendChild(script);
    })
  }
  const eleminarPedidoOnFaillure=async(orderId)=>{
    try{
      await eliminarPedidos(orderId);
    }catch(error){
      console.error(error);
      toast.error("algo salió mal");
    }
  }
  const completePago=async(pagoMode)=>{
    if(!clienteNombre||!numeroDni){
      toast.error("Por favor ingrese los datos del cliente");
      return;
    }
    if(cartItems.length===0){
      toast.error("Tu carrito está vacío");
      return;
    }
    setIsProcessing(true);
    const orderData={
        clienteNombre,
        numeroDni: numeroDni,
        cartItems,
        subTotal: montoTotal,
        impuesto,
        grandTotal,
        metodoPago: pagoMode.toUpperCase()
      }
    try{
      const response =await crearPedido(orderData);
      const saveData=response.data;
      if(response.status===201&& pagoMode==="dinero"){
        toast.success("efectivo recibido");
        setDetallePedido(saveData);
      }else if(response.status===201&& pagoMode==="upi"){
        const mercadopagoLoaded=await loadMercadoPagoScript();
        if (!mercadopagoLoaded){
          toast.error("No se puede cargar razorpay");
          await eleminarPedidoOnFaillure(saveData.orderId);
          return;
        }
        //crear razorpar pedidos
        const mercadopagoResponse=await createMercadopagoOrder({amount:grandTotal, currency:'PEN'});
        const options={
          key: AppConstants.MP_KEY_ID,
          amount: mercadopagoResponse.data.amount,
          currency: mercadopagoResponse.data.currency,
          order_id: mercadopagoResponse.data.id,
          name: "mi tienda mayorista",
          descripcion: "pago pedido",
          handler: async function (response) {
            // verificar el pago
            await verificarPagoHandler(response, saveData);
          },
          prefill:{
            name: clienteNombre,
            contact: numeroDni
          },
          theme:{
            color:"#3399cc"
          },
          modal:{
            ondismiss: async()=>{
              await eleminarPedidoOnFaillure(saveData.orderId);
              toast.error("pago cancelado")
            }
          },
        };
        const mp=new window.MercadoPago(options);
        mp.on("pago. fallido", async(response)=>{
          await eleminarPedidoOnFaillure(saveData.orderId);
          toast.error("pago fallido");
          console.error(response.error.descripcion);
        });
        mp.open();
      }
    }catch(error){
      console.error(error);
      toast.error("proceso de pago fallido");
    }finally{
      setIsProcessing(false);
    }
  }
  const verificarPagoHandler=async(response,savedOrder)=>{
    const paymentData={
      mercadopagoOrderId: response.mercado_order_id,
      mercadopagoId: response.mercado_pago_id,
      mercadopagoFirma: response.mercado_firma,
      orderId: savedOrder.orderId
    };
    try{
      const paymentResponse=await verificarPago(paymentData);
      if(paymentResponse.status===200){
      toast.success("pago exisitoso");
      setDetallePedido({
        ...savedOrder,
        detallePago:{
          mercadopagoOrderId: response.mercado_order_id,
          mercadopagoId: response.mercado_pago_id,
          mercadopagoFirma: response.mercado_firma,
        },
      });
    }else{
      toast.error("proceso de fallido");
    }
    }catch(error){
      console.error(error);
      toast.error("pago fallido");
    }
  };


  return (
    <div className="mt-2">
       <div className="cart-summary-details">
         <div className="d-flex justify-content-between mb-2">
            <span className="text-light">Producto: </span>
            <span className="text-light" >S/ {montoTotal.toFixed(2)}</span>
         </div>
         <div className="d-flex justify-content-between mb-2">
           <span className="text-light">Impuesto(18%):</span>
           <span className="text-light">S/ {impuesto.toFixed(2)}</span>
         </div>
         <div className="d-flex justify-content-between mb-4">
           <span className="text-light">Total:</span>
           <span className="text-light">S/ {grandTotal.toFixed(2)}</span>
         </div>
       </div>
       <div className="d-flex gap-3">
          <button className="btn btn-success flex-grow-1"
          onClick={() => completePago("dinero")}
          disabled={isProcessing}>
             {isProcessing ? "Procesando..." : "EFECTIVO"}
       </button>
       <button className="btn btn-primary flex-grow-1"
          onClick={() => completePago("upi")}
          disabled={isProcessing}>
          {isProcessing ? "Procesando..." : "GENERAR COMPROBANTE"}
       </button>
       </div>
       <div className="d-flex gap-3 mt-3">
        <button className="btn btn-warning flex-grow-1"
          onClick={placeOrder}
          disabled={isProcessing||!detallePedido}
        >
          realizar pedido
        </button>
       </div>
       {
        showPopup &&(
          <Recibo
            detallePedido={{
              ...detallePedido,mercadopagoOrderId: detallePedido.detallePago?.mercadopagoOrderId,
              mercadopagoId: detallePedido.detallePago?.mercadopagoId
            }}
            onClose={()=>setShowPupup(false)}
            onPrint={handlePrintReceipt}
          />
        )
       }
    </div>
  )
}

export default ResumenCarrito;