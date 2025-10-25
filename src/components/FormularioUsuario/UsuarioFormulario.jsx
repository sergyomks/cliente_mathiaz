import React, { useState } from 'react'
import toast from 'react-hot-toast';
import { registrarUsuario } from '../../service/UsuarioService';

const UsuarioFormulario = ({setUsuarios}) => {
   const [loading, setLoading]= useState(false);
   const [data, setData]= useState({nombre: '',apellidos:'',email: '',telefono:'', password: '',rol:"ROLE_USER"});
  const onChangeHandler = (e) => {
    const { name, value } = e.target;
    setData((data)=>({...data,[name]: value}));
  }
  const onSubmitHandler = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await registrarUsuario(data);
      setUsuarios((prevUsuarios) => [...prevUsuarios, response.data]);
      toast.success("Usuario creado exitosamente");
      setData({nombre: '',apellidos: '',email: '', telefono:'',password: '',rol:"ROLE_USER"});
    } catch (e) {
      console.error(e);
      toast.error("Error al crear el usuario");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-2 mt-2">
      <div className='row'>
        <div className="card col-md-12 form-container">
          <div className="card-body">
             <form onSubmit={onSubmitHandler}>
            
            <div className='mb-3'>
              <label htmlFor="nombre" className='form-label'>Nombre</label>
              <input type="text" name='nombre' id="nombre" className='form-control' placeholder='Ingrese su nombre' onChange={onChangeHandler} value={data.nombre} required />
            </div>
            <div className='mb-3'>
              <label htmlFor="apellidos" className='form-label'>Apellidos</label>
              <input type="text" name='apellidos' id="apellidos" className='form-control' placeholder='Ingrese su apellido' onChange={onChangeHandler} value={data.apellidos} required />
            </div>
             <div className='mb-3'>
              <label htmlFor="email" className='form-label'>Email</label>
              <input type="email" name='email' id="email" className='form-control' placeholder='ejemplo@gmail.com' onChange={onChangeHandler} value={data.email} required />
            </div>
            <div className='mb-3'>
              <label htmlFor="telefono" className='form-label'>N° Celular</label>
              <input type="number" name='telefono' id="telefono" className='form-control' placeholder='Ingrese su numero celeular' onChange={onChangeHandler} value={data.telefono} required  />
            </div>
            <div className='mb-3'>
              <label htmlFor="password" className='form-label'>Contraseña</label>
              <input type="password" name='password' id="password" className='form-control' placeholder='********' onChange={onChangeHandler} value={data.password} required />
            </div>
            
            <div className='mb-3'>
                        <label htmlFor="rol" className='form-label' style={{ color: 'black' }}>Rol</label>
                        <select 
                           name='rol'
                           id="rol"
                           className='form-control'
                           onChange={onChangeHandler}
                           value={data.rol}
                           required
                        >
                           <option value="">Seleccione un rol</option>
                           <option value="ROLE_USER">USUARIO</option>
                           <option value="ROLE_ADMIN">ADMINISTRADOR</option>
                        </select>
                     </div>
            <button type="submit" className='btn btn-warning w-100' disabled={loading}>{loading ? 'Guardando...' : 'Guardar'}</button>
          </form>
          </div>         
        </div>
      </div>     
    </div>
  )
}

export default UsuarioFormulario;