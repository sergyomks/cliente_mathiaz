import axios from "axios";

export const createMercadopagoOrder=async(data)=>{
   return await axios.post(`http://localhost:8081/api/pagos/create_pedido`, data, { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } });
}



export const verificarPago=async(paymentData)=>{
   return await axios.post("http://localhost:8081/api/pagos/verificar", paymentData,{ headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } });
}