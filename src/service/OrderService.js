import axios from "axios";

export const listarPedidos=async()=>{
   return await axios.get("http://localhost:8081/api/pedidos/ultimo_pedido", { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } });
}

export const crearPedido=async(order)=>{
    return await axios.post("http://localhost:8081/api/pedidos",order, { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } });
}

export const eliminarPedidos=async(id)=>{
   return await axios.delete(`http://localhost:8081/api/pedidos/${id}`, { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } });
}