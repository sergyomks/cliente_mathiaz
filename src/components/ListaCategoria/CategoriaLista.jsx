import React, { useContext, useState } from 'react';
import { AppContext } from '../../context/AppContext.jsx';
import './CategoriaLista.css';
import { eliminarCategoria, actualizarCategoria } from '../../service/CategoriaService.js';
import toast from 'react-hot-toast';

const CategoriaLista = () => {
  const { categorias, setCategorias } = useContext(AppContext);
  const [searchTerm, setSearchTerm] = useState('');
  const [showConfirm, setShowConfirm] = useState(false);
  const [categoriaToDelete, setCategoriaToDelete] = useState(null);

  // Estados para edición
  const [showEdit, setShowEdit] = useState(false);
  const [editData, setEditData] = useState({
    categoriaId: '',
    nombre: '',
    descripcion: '',
    color: '#2c2c2c',
    imgUrl: ''
  });
  const [editImage, setEditImage] = useState(null);
  const [editLoading, setEditLoading] = useState(false);

  const filteredCategorias = categorias.filter(categoria =>
    categoria.nombre.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDeleteClick = (categoriaId) => {
    setCategoriaToDelete(categoriaId);
    setShowConfirm(true);
  };

  const confirmDelete = async () => {
    try {
      const response = await eliminarCategoria(categoriaToDelete);
      if (response.status === 204) {
        const updatedCategorias = categorias.filter(categoria => categoria.categoriaId !== categoriaToDelete);
        setCategorias(updatedCategorias);
        toast.success('Categoria eliminada');
      } else {
        toast.error('Error al eliminar la categoría');
      }
    } catch (error) {
      console.error(error);
      toast.error('Error al eliminar la categoría');
    }
    setShowConfirm(false);
    setCategoriaToDelete(null);
  };

  const cancelDelete = () => {
    setShowConfirm(false);
    setCategoriaToDelete(null);
  };

  // Editar
  const handleEditClick = (categoria) => {
    setEditData({
      categoriaId: categoria.categoriaId,
      nombre: categoria.nombre,
      descripcion: categoria.descripcion,
      color: categoria.color,
      imgUrl: categoria.imgUrl
    });
    setEditImage(null);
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
    const formData = new FormData();
    formData.append("categoria", JSON.stringify({
      nombre: editData.nombre,
      descripcion: editData.descripcion,
      color: editData.color
    }));
    if (editImage) formData.append("file", editImage);

    try {
      const response = await actualizarCategoria(editData.categoriaId, formData);
      if (response.status === 200) {
        const updatedCategorias = categorias.map(cat =>
          cat.categoriaId === editData.categoriaId ? response.data : cat
        );
        setCategorias(updatedCategorias);
        toast.success("Categoría actualizada");
        setShowEdit(false);
      } else {
        toast.error("Error al actualizar la categoría");
      }
    } catch (err) {
      console.error(err);
      toast.error("Error al actualizar la categoría");
    } finally {
      setEditLoading(false);
    }
  };

  const cancelEdit = () => {
    setShowEdit(false);
    setEditData({
      categoriaId: '',
      nombre: '',
      descripcion: '',
      color: '#2c2c2c',
      imgUrl: ''
    });
    setEditImage(null);
  };

  return (
    <div className='categoria-list-container' style={{ height: '100vh', overflowY: 'auto', overflowX: 'hidden' }}>
      {/* Modal de confirmación */}
      {showConfirm && (
        <div className="modal-confirm-bg">
          <div className="modal-confirm">
            <h5 style={{ color: 'black' }}>¿Estás seguro que deseas eliminar esta categoría?</h5>
            <div className="mt-3 d-flex justify-content-end gap-2">
              <button className="btn btn-danger" onClick={confirmDelete}>Eliminar</button>
              <button className="btn btn-secondary" onClick={cancelDelete}>Cancelar</button>
              
            </div>
          </div>
        </div>
      )}

      {/* Modal de edición */}
      {showEdit && (
        <div className="modal-confirm-bg" >
          <div className="modal-confirm">
            <h5 style={{ color: 'black' }}>Editar Categoría</h5>
            <form onSubmit={onEditSubmit}>
              <div className='mb-3'>
                <label htmlFor="editImage" className='form-label'>
                  <img src={editImage ? URL.createObjectURL(editImage) : editData.imgUrl} alt="" width={48} />
                </label>
                <input type="file" name='imagen' id="editImage" className='form-control' hidden onChange={(e) => setEditImage(e.target.files[0])} />
              </div>
              <div className='mb-3'>
                <label htmlFor="editNombre" className='form-label' style={{ color: 'black' }}>Nombre</label>
                <input type="text"
                  name='nombre'
                  id="editNombre"
                  className='form-control'
                  onChange={onEditChange}
                  value={editData.nombre}
                  required
                />
              </div>
              <div className='mb-3'>
                <label htmlFor="editDescripcion" className='form-label' style={{ color: 'black' }}>Descripción</label>
                <textarea rows={5}
                  name='descripcion'
                  id="editDescripcion"
                  className='form-control'
                  onChange={onEditChange}
                  value={editData.descripcion}
                ></textarea>
              </div>
              <div className='mb-3'>
                <label htmlFor="editColor" className='form-label'>Color</label>
                <br />
                <input 
                  type="color" 
                  name='color' 
                  id="editColor" 
                  onChange={onEditChange}
                  value={editData.color}
                />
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
        {filteredCategorias.map((categoria, index) => (
          <div key={index} className='col-12'>
            <div className='card p-3' style={{ backgroundColor: categoria.color }}>
              <div className='d-flex align-items-center'>
                <div style={{ marginRight: '15px' }} >
                  <img src={categoria.imgUrl} alt={categoria.nombre} className='categoria-image' />
                </div>
                <div className='flex-grow-1'>
                  <h5 className='mb-1 text-white'>{categoria.nombre}</h5>
                  <p className='mb-0 text-white'>{categoria.items} Productos</p>
                </div>
                <div>
                  <button className='btn btn-primary btn-sm me-2' onClick={() => handleEditClick(categoria)}>
                    <i className="bi bi-pencil-square"></i>
                  </button>
                  <button className='btn btn-danger btn-sm' onClick={() => handleDeleteClick(categoria.categoriaId)}>
                    <i className="bi bi-trash"></i>
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default CategoriaLista;