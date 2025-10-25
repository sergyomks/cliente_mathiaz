import axios from "axios";

export const registrarUsuario = async (usuario) => {
    return await axios.post('http://localhost:8081/api/admin/registrar', usuario, { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } });
}
export const eliminarUsuario = async (id) => {
    return await axios.delete(`http://localhost:8081/api/admin/usuarios/${id}`, { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } });
}
export const listaUsuarios = async () => {
    return await axios.get('http://localhost:8081/api/admin/usuarios', { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } });
}

export const actualizarUsuario = async (id, usuario) => {
    return await axios.put(`http://localhost:8081/api/admin/usuarios/${id}`, usuario, { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } });
}