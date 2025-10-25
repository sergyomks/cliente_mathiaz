import axios from "axios";

export const agregarItem = async (item) => {
    return await axios.post('http://localhost:8081/api/admin/items', item, { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } });
}
export const eliminarItem = async (itemId) => {
    return await axios.delete(`http://localhost:8081/api/admin/items/${itemId}`, { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } });

}
export const actualizarItem=async (itemId, item)=>{
    return await axios.put(`http://localhost:8081/api/admin/items/${itemId}`, item, { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } });
}
export const listarItems = async () => {
    return await axios.get('http://localhost:8081/api/items', { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } });
}