import React, { useContext, useState } from 'react'
import { AppContext } from '../../context/AppContext';

import toast from 'react-hot-toast';
import { agregarItem } from '../../service/ItemService';
import { assets } from '../../assets/assets';

const ProductoFormulario = () => {
  const {categorias, setItemsData, itemsData, setCategorias}= useContext(AppContext);
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [data, setData]=useState({
    nombre: '',
    categoriaId: '',
    precio: '',
    descripcion: '',
    talla:''
  })
  const onChangeHandler = (e) => {
    const { name, value } = e.target;
    setData({
      ...data,
      [name]: value
    });
  }
  const onSubmitHandler = async (e) => {
    e.preventDefault();
    setLoading(true);
    const formData=new FormData();
    formData.append('item', JSON.stringify(data));
    formData.append('file', image);
    try {
      if(!image){
        toast.error("selecionar imagen");
        return;
      }
      const response = await agregarItem(formData);
      if(response.status===201){
        setItemsData([response.data, ...itemsData]);
        setCategorias((prevCategorias)=>prevCategorias.map((categoria)=>categoria.categoriaId===data.categoriaId ? {...categoria, items: categoria.items + 1} : categoria));
        toast.success("Producto agregado correctamente");
        setData({
          nombre: '',
          categoriaId: '',
          precio: '',
          descripcion: '',
          talla:''
        });
        setImage(false);
      }else{
        toast.error("Error al agregar el producto");
      }

    } catch (error) {
      console.error(error);
      toast.error("Error al agregar el producto"); 
    }finally{
      setLoading(false);
    }
  }

  return (
   <div className="item-form-container" style={{height: '100vh', overflowY: 'auto',overflowX: 'hidden'}}>
     <div className="mx-2 mt-2">
      <div className='row'>
        <div className="card col-md-12 form-container">
          <div className="card-body">
             <form onSubmit={onSubmitHandler}>
            <div className='mb-3'>
              <label htmlFor="image" className='form-label'>
                <img src={image ? URL.createObjectURL(image): assets.upload} alt="" width={48} />
              </label>
              <input type="file" name='imagen' id="image" className='form-control' hidden onChange={(e) => setImage(e.target.files[0])} />
            </div>
            <div className='mb-3'>
              <label htmlFor="nombre" className='form-label'>Nombre</label>
              <input type="text" name='nombre' id="nombre" className='form-control' placeholder='Ingrese el nombre de la producto' onChange={onChangeHandler} value={data.nombre} required/>
            </div>
            <div className='mb-3'>
              <label htmlFor="categoriaId" className='form-label'>Categoria</label>
              <select name="categoriaId" id="categoriaId" className='form-select' onChange={onChangeHandler} value={data.categoriaId} required>
                <option value="">Seleccione una categoría</option>
                  {categorias.map((categoria, index)=>(
                    <option key={index} value={categoria.categoriaId}>{categoria.nombre}</option>
                  ))}
              </select>
            </div>
            <div className="mb-3">
                <label htmlFor="precio" className='form-label'>Precio</label>
                <input type="number" name='precio' id="precio" className='form-control' placeholder='S/0.00' onChange={onChangeHandler} value={data.precio} required />
            </div>
            <div className='mb-3'>
              <label htmlFor="talla" className='form-label'>Tallas</label>
              <input type="text" name='talla' id="talla" className='form-control' placeholder='Solo ingrese tallas:XS, S, L, M, XL, XXL' onChange={onChangeHandler} value={data.talla}/>
            </div>
            <button type="submit" className='btn btn-warning w-100' disabled={loading}>{loading ? 'Guardando...' : 'Guardar'}</button>
          </form>
          </div>         
        </div>
      </div>     
    </div>
   </div>
  )
}

export default ProductoFormulario;