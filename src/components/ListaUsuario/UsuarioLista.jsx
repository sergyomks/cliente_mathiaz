import React, { useState } from 'react'
import toast from 'react-hot-toast';
import { actualizarUsuario, eliminarUsuario } from '../../service/UsuarioService';

const UsuarioLista = ({usuarios, setUsuarios}) => {
   const [searchTerm,setSearchTerm]=useState('');
    const [showConfirm, setShowConfirm] = useState(false);
   const [usuarioToDelete, setUsuarioToDelete] = useState(null);

  // Estados para edición
   const [showEdit, setShowEdit] = useState(false);
   const [editData, setEditData] = useState({
      usuarioId: '',
      nombre: '',
      apellidos: '',
      email: '',
      telefono: '',
      rol: '',
      password: '' 
   });
    
    const [editLoading, setEditLoading] = useState(false);
  

   const filteredUsuarios = usuarios.filter(usuario =>
      usuario.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
      usuario.apellidos.toLowerCase().includes(searchTerm.toLowerCase()) ||
      usuario.email.toLowerCase().includes(searchTerm.toLowerCase())
   );

  

  const handleDeleteClick = (usuarioId) => {
      setUsuarioToDelete(usuarioId);
      setShowConfirm(true);
   };

   const confirmDelete = async () => {
      try {
         await eliminarUsuario(usuarioToDelete);
         setUsuarios(prevUsuarios => prevUsuarios.filter(usuario => usuario.usuarioId !== usuarioToDelete));
         toast.success("Usuario eliminado exitosamente");
      } catch (e) {
         console.error(e);
         toast.error("Error al eliminar el usuario");
      }
      setShowConfirm(false);
      setUsuarioToDelete(null);
   };

   const cancelDelete = () => {
      setShowConfirm(false);
      setUsuarioToDelete(null);
   };

   // Editar
   const handleEditClick = (usuario) => {
      setEditData({
         usuarioId: usuario.usuarioId,
         nombre: usuario.nombre,
         apellidos: usuario.apellidos,
         email: usuario.email,
         telefono: usuario.telefono,
         rol: usuario.rol,
         password: '' 
      });
      setShowEdit(true);
   };

   const onEditChange = (e) => {
      const { name, value } = e.target;
      setEditData(prev => ({
         ...prev,
         [name]: value
      }));
   };

   const onEditSubmit = async (e) => {
      e.preventDefault();
      setEditLoading(true);
      
      // Preparar el objeto a enviar (solo campos que no estén vacíos)
      const dataToSend = {
         nombre: editData.nombre,
         apellidos: editData.apellidos,
         email: editData.email,
         telefono: editData.telefono,
         rol: editData.rol
      };
      
      // Solo incluir password si se proporcionó
      if (editData.password && editData.password.trim() !== '') {
         dataToSend.password = editData.password;
      }

      try {
         const response = await actualizarUsuario(editData.usuarioId, dataToSend);
         const updatedUsuarios = usuarios.map(user =>
            user.usuarioId === editData.usuarioId ? response.data : user
         );
         setUsuarios(updatedUsuarios);
         toast.success("Usuario actualizado exitosamente");
         setShowEdit(false);
      } catch (err) {
         console.error(err);
         toast.error("Error al actualizar el usuario: " + (err.response?.data?.message || err.message));
      } finally {
         setEditLoading(false);
      }
   };

   const cancelEdit = () => {
      setShowEdit(false);
      setEditData({
         usuarioId: '',
         nombre: '',
         apellidos: '',
         email: '',
         telefono: '',
         rol: '',
         password: ''
      });
   };
  

  return (
    <div className='categoria-list-container' style={{ height: '100vh', overflowY: 'auto', overflowX: 'hidden' }}>
      
{/* Modal de confirmación */}
         {showConfirm && (
            <div className="modal-confirm-bg">
               <div className="modal-confirm">
                  <h5 style={{ color: 'black' }}>¿Estás seguro que deseas eliminar este usuario?</h5>
                  <div className="mt-3 d-flex justify-content-end gap-2">
                     <button className="btn btn-danger" onClick={confirmDelete}>Eliminar</button>
                     <button className="btn btn-secondary" onClick={cancelDelete}>Cancelar</button>
                  </div>
               </div>
            </div>
         )}

         {/* Modal de edición */}
         {showEdit && (
            <div className="modal-confirm-bg">
               <div className="modal-confirm">
                  <h5 style={{ color: 'black' }}>Editar Usuario</h5>
                  <form onSubmit={onEditSubmit}>
                     
                     <div className='mb-3'>
                        <label htmlFor="editNombre" className='form-label' style={{ color: 'black' }}>Nombre</label>
                        <input 
                           type="text"
                           name='nombre'
                           id="editNombre"
                           className='form-control'
                           onChange={onEditChange}
                           value={editData.nombre}
                           required
                        />
                     </div>

                     <div className='mb-3'>
                        <label htmlFor="editApellidos" className='form-label' style={{ color: 'black' }}>Apellidos</label>
                        <input 
                           type="text"
                           name='apellidos'
                           id="editApellidos"
                           className='form-control'
                           onChange={onEditChange}
                           value={editData.apellidos}
                           required
                        />
                     </div>

                     <div className='mb-3'>
                        <label htmlFor="editEmail" className='form-label' style={{ color: 'black' }}>Email</label>
                        <input 
                           type="email"
                           name='email'
                           id="editEmail"
                           className='form-control'
                           onChange={onEditChange}
                           value={editData.email}
                           required
                        />
                     </div>

                     <div className='mb-3'>
                        <label htmlFor="editTelefono" className='form-label' style={{ color: 'black' }}>Teléfono</label>
                        <input 
                           type="text"
                           name='telefono'
                           id="editTelefono"
                           className='form-control'
                           onChange={onEditChange}
                           value={editData.telefono}
                           required
                        />
                     </div>

                     <div className='mb-3'>
                        <label htmlFor="editRol" className='form-label' style={{ color: 'black' }}>Rol</label>
                        <select 
                           name='rol'
                           id="editRol"
                           className='form-control'
                           onChange={onEditChange}
                           value={editData.rol}
                           required
                        >
                           <option value="">Seleccione un rol</option>
                           <option value="ROLE_USER">USUARIO</option>
                           <option value="ROLE_ADMIN">ADMINISTRADOR</option>
                        </select>
                     </div>

                     <div className='mb-3'>
                        <label htmlFor="editPassword" className='form-label' style={{ color: 'black' }}>
                           Nueva Contraseña (opcional)
                        </label>
                        <input 
                           type="password"
                           name='password'
                           id="editPassword"
                           className='form-control'
                           onChange={onEditChange}
                           value={editData.password}
                           placeholder="Dejar vacío para no cambiar"
                        />
                        <small className="text-muted">Solo completa este campo si deseas cambiar la contraseña</small>
                     </div>

                     <div className="d-flex justify-content-end gap-2">
                        <button type="submit" disabled={editLoading} className='btn btn-warning'>
                           {editLoading ? "Guardando..." : "Guardar"}
                        </button>
                        <button type="button" className='btn btn-secondary' onClick={cancelEdit}>Cancelar</button>
                     </div>
                  </form>
               </div>
            </div>
         )}

      <div className='row pe-2'>
         <div className='input-grup mb-3'>
          <input type="text" 
          name='keyword' 
          id='keyword' 
          placeholder='buscar por palabra clave' 
          className='form-control' 
          onChange={(e) => setSearchTerm(e.target.value)}
          value={searchTerm}
          />
          <span className="input-group-text bg-warning">
            <i className="bi bi-search"></i>
          </span>
         </div>
      </div>
      <div className='row g-3 pe-2'>
        {
          filteredUsuarios.map((usuario, index) => (
            <div className='col-12' key={index}>
              <div className='card p-3 bg-dark'>
                <div className='d-flex align-items-center'>
                  <div className="flex-grow-1">
                    <h5 className='mb-1 text-white'>{usuario.nombre} {usuario.apellidos}</h5>
                  <p className='mb-0 text-white'>Email: {usuario.email}</p>
                  <p className='mb-0 text-white'>N°/Celular: {usuario.telefono}</p>
                  <h6 className='mb-1 text-white'>Rol: {usuario.rol} </h6>
                  </div>
                  <button className='btn btn-primary btn-sm me-2' onClick={() => handleEditClick(usuario)}>
                    <i className="bi bi-pencil-square"></i>
                  </button>
                  <button 
                    className='btn btn-danger btn-sm' 
                    onClick={() => handleDeleteClick(usuario.usuarioId)}
                  >
                    <i className="bi bi-trash"></i>
                  </button>
                </div>
              </div>
            </div>
          ))
        }
      </div>
    </div>
  )
}

export default UsuarioLista;