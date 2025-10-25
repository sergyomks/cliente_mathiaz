import axios from 'axios';

export const addCategoria = async(categoria)=>{
    return await axios.post('http://localhost:8081/api/admin/categorias', categoria, {headers:{Authorization:`Bearer ${localStorage.getItem('token')}`}});
}
export const actualizarCategoria = async(categoriaId, categoria)=>{
    return await axios.put(`http://localhost:8081/api/admin/categorias/${categoriaId}`, categoria, {headers:{Authorization:`Bearer ${localStorage.getItem('token')}`}});
}
export const eliminarCategoria=async(categoriaId)=>{
    return await axios.delete(`http://localhost:8081/api/admin/categorias/${categoriaId}`, {headers:{Authorization:`Bearer ${localStorage.getItem('token')}`}});
}
export const listarCategoria = async () => {
    return await axios.get('http://localhost:8081/api/categorias', {
        headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`
        }
    });
}
