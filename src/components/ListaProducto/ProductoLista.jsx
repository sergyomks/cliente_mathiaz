import React, { useContext, useState } from 'react'
import { actualizarItem, eliminarItem } from '../../service/ItemService';
import toast from 'react-hot-toast';
import { AppContext } from '../../context/AppContext';
import './ProductoLista.css';
import { assets } from '../../assets/assets';

const PAGE_SIZE=20;

const ProductoLista = () => {
  const {categorias, itemsData, setItemsData}= useContext(AppContext);
  const [searchTerm, setSearchTerm]=useState('');
  const [showConfirm, setShowConfirm] = useState(false);
  const [itemToDelete, setItemToDelete] = useState(null);
  const [currentPage, setCurrentPage]=useState(1);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [editImage, setEditImage] = useState(null);
  const [editLoading, setEditLoading] = useState(false);
  const [editData, setEditData]=useState({
    nombre: '',
    categoriaId: '',
    precio: '',
    descripcion: '',
    talla: '',
  })

  const filteredItems=itemsData.filter((item)=>{
    return item.nombre.toLowerCase().includes(searchTerm.toLowerCase());
  });

  const totalPages = Math.ceil(filteredItems.length / PAGE_SIZE);
  const paginatedItems = filteredItems.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);


  //funcion para abrir el modal de edición
  const handleEditClick=(item)=>{
    setEditingItem(item);
    setEditData({
      nombre: item.nombre,
      categoriaId: item.categoriaId,
      precio: item.precio,
      descripcion: item.descripcion|| '',
      talla: item.talla,
    });
    setEditImage(null);
    setShowEditModal(true);
  }

  //funcion para cerrar el modal de edición
  
  const closeEditModal = () => {
    setShowEditModal(false);
    setEditingItem(null);
    setEditImage(null);
    setEditData({
      nombre: '',
      categoriaId: '',
      precio: '',
      descripcion: '',
      talla: '',
    });
  }

  //manejar cambios en el formulario de edición
  const onEditChangeHandler = (e) => {
    const { name, value } = e.target;
    setEditData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  }

// funcion para actualizar el artículo
const onEditSubmitHandler = async (e) => {
  e.preventDefault();
  setEditLoading(true);
  try{
    const formData = new FormData();
    formData.append('item',JSON.stringify(editData));
    if(editImage) {
      formData.append('file', editImage);
    }
    const response = await actualizarItem(editingItem.itemId, formData);
    if(response.status===200){
      //actualizar lista de productos
      const updatedItems=itemsData.map(item=>item.itemId===editingItem.itemId?response.data:item);
      setItemsData(updatedItems);
      toast.success('producto actualizado');
      closeEditModal(); 
    }else{
      toast.error('Error al actualizar el producto');
    }
  }catch(error){
    console.error(error);
    toast.error('Error al actualizar el producto');
  }finally{
    setEditLoading(false);
  }
}

  const handleDeleteClick = (itemId) => {
    setItemToDelete(itemId);
    setShowConfirm(true);
  };

  const confirmDelete = async () => {
    try {
      const response = await eliminarItem(itemToDelete);
      if (response.status === 204) {
        const updatedItems = itemsData.filter(item => item.itemId !== itemToDelete);
        setItemsData(updatedItems);
        toast.success('artículo eliminado');
      } else {
        toast.error('Error al eliminar el artículo');
      }
    } catch (error) {
      console.error(error);
      toast.error('Error al eliminar el artículo');
    }
    setShowConfirm(false);
    setItemToDelete(null);
  };

  const cancelDelete = () => {
    setShowConfirm(false);
    setItemToDelete(null);
  };

  const handlePrevPage = () => {
    setCurrentPage((prev) => Math.max(prev - 1, 1));
  };
  const handleNextPage = () => {
    setCurrentPage((prev) => Math.min(prev + 1, totalPages));
  };

  return (
   <div className='categoria-list-container' style={{ height: '100vh', overflowY: 'auto', overflowX: 'hidden' }}>
    {showConfirm && (
        <div className="modal-confirm-bg">
          <div className="modal-confirm">
            <h5 style={{ color: 'black' }}>¿Estás seguro que deseas eliminar este producto?</h5>
            <div className="mt-3 d-flex justify-content-end gap-2">
              <button className="btn btn-danger" onClick={confirmDelete}>Eliminar</button>
              <button className="btn btn-secondary" onClick={cancelDelete}>Cancelar</button>
            </div>
          </div>
        </div>
      )}

      {showEditModal && (
        <div className='modal-confirm-bg'>
          <div className='modal-confirm' style={{ maxWidth: '500px', width: '90%' }}>
              <div className='d-flex justify-content-between align-items-center mb-3'>
                <h5 style={{ color: 'black', margin:0 }}>Editar Producto</h5>
                <button className='btn-close' type='button' onClick={closeEditModal} style={{ background: 'none', border: 'none', fontSize:'1.5rem'}}>x</button>

              </div>
              <form onSubmit={onEditSubmitHandler}>
                <div className='mb-3'>
                  <label htmlFor="editImage" className='form-label'>
                    <img src={editImage? URL.createObjectURL(editImage): editingItem?.imgUrl || assets.upload} alt="" width={48} style={{cursor: 'pointer'}}/>

                  </label>
                  <input type="file" name='imagen' id='editImage' className='form-control' hidden onChange={(e) => setEditImage(e.target.files[0])} />
                </div>
                <div className='mb-3'>
                  <label htmlFor="editNombre" className='form-label' style={{ color: 'black' }}>Nombre</label>
                  <input type="text" name='nombre' id='editNombre' className='form-control' placeholder='ingresar nombre' value={editData.nombre} onChange={onEditChangeHandler} required/>
                </div>
                <div className='mb-3'>
                  <label htmlFor="editCategoriaId" className='form-label' style={{color: 'black'}}>Categoria</label>
                  <select name="categoriaId" id="editCategoriaId" className='form-select' onChange={onEditChangeHandler} value={editData.categoriaId} required>
                    <option value="">Seleccionar categoría</option>
                    {categorias.map((categoria,index) => (
                      <option key={index} value={categoria.categoriaId}>
                        {categoria.nombre}
                      </option>
                    ))}
                    </select>
                </div>
                <div className='mb-3'>
                    <label htmlFor="editPrecio" className='form-label' style={{color: 'black'}}>Precio</label>
                    <input type="number" name='precio' id='editPrecio' className='form-control' placeholder='S/0.00' value={editData.precio} onChange={onEditChangeHandler} required/>
                </div>
                <div className='mb-3'>
                    <label htmlFor="editTalla" className='form-label' style={{color: 'black'}}>Talla</label>
                    <input type="text" name='talla' id='editTalla' className='form-control' placeholder='solo ingrese: XS, S, M, L, XL' value={editData.talla} onChange={onEditChangeHandler} required/>
                </div>
                <div className='d-flex justify-content-end gap-2'>
                  <button type='submit'  className='btn btn-warning' disabled={editLoading}>{editLoading ? 'Actualizando...' : 'Guardar Cambios'}</button>
                  <button type='button' className='btn btn-secondary' onClick={closeEditModal}>Cancelar</button>
                </div>
              </form>
          </div>
        </div>
      )}
      
      <div className='row pe-2'>
         <div className='input-group mb-3'>
          <input type="text" 
          name='keyword' 
          id='keyword' 
          placeholder='buscar por palabra clave' 
          className='form-control' 
          onChange={(e) => {setSearchTerm(e.target.value); setCurrentPage(1);}}
          value={searchTerm}
          />
          <span className="input-group-text bg-warning">
            <i className="bi bi-search"></i>
          </span>
         </div>
      </div>
      <div className='row g-3 pe-2'>
        {paginatedItems.map((item, index) => (
          <div key={index} className='col-12'>
            <div className='card p-3 bg-dark' >
              <div className='d-flex align-items-center'>
                <div style={{marginRight: '15px'}} >
                  <img src={item.imgUrl} alt={item.nombre} className='item-image'/>
                </div>
                
                <div className='flex-grow-1'>
                  <h5 className='mb-1 text-white'>{item.nombre}</h5>
                  <p className='mb-0 text-white'>Categoria: {item.categoriaNombre}</p>
                  <p className='mb-0 text-white'>Talla: {item.talla}</p>
                  <span className="mb-0 text-block badge rounded-pill text-bg-warning">
                    &#8377;{item.precio}
                  </span>
                </div>
                <div>
                  <button className='btn btn-primary btn-sm me-2' onClick={() => handleEditClick(item)}>
                    <i className="bi bi-pencil-square"></i>
                  </button>
                  <button className='btn btn-danger btn-sm' onClick={() => handleDeleteClick(item.itemId)}>
                    <i className="bi bi-trash"></i>
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="d-flex justify-content-center align-items-center my-3 gap-2">
        <button className="btn btn-secondary" onClick={handlePrevPage} disabled={currentPage === 1}>Anterior</button>
        <span className="text-light">Página {currentPage} de {totalPages}</span>
        <button className="btn btn-secondary" onClick={handleNextPage} disabled={currentPage === totalPages}>Siguiente</button>
      </div>
    </div>
  )
}

export default ProductoLista;