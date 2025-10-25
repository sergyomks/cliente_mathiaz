import React, { useEffect, useState } from 'react';
import './GestionUsuario.css';
import UsuarioFormulario from '../../components/FormularioUsuario/UsuarioFormulario.jsx';
import UsuarioLista from '../../components/ListaUsuario/UsuarioLista.jsx';

import toast from 'react-hot-toast';
import { listaUsuarios } from '../../service/UsuarioService.js';

const GestionUsuario = () => {
  const [usuarios,setUsuarios]=useState([]);
  const [loading,setLoading]=useState(false);
  useEffect(() => {
    async function loadUsuarios() {
      try {
        setLoading(true);
        const response = await listaUsuarios();
        setUsuarios(response.data);
      }catch (error) {
        console.error(error);
        toast.error("Error al obtener la lista de usuarios");
      }finally{
        setLoading(false);
      }
    } 
    loadUsuarios();
    },[]);    
  return (
      <div className='usuario-container text-light'>
      {loading ? (
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Cargando...</span>
        </div>
      ) : (
        <>
          <div className='left-column'>
            <UsuarioFormulario setUsuarios={setUsuarios} />
          </div>
          <div className='right-column'>
            <UsuarioLista usuarios={usuarios} setUsuarios={setUsuarios} />
          </div>
        </>
      )}
    </div>
  )
}

export default GestionUsuario