import React, { useContext, useEffect, useState } from 'react';
import { assets } from '../../assets/assets.js';
import toast from 'react-hot-toast';
import { AppContext } from '../../context/AppContext.jsx';
import { addCategoria  } from '../../service/CategoriaService.js';

const CategoriaFormulario = () => {
  const { setCategorias, categorias } = useContext(AppContext);
  const [loading, setLoading] = useState(false);
  const [image, setImage] = useState(false);
  const [data, setData] = useState({
    nombre: '',
    descripcion: '',
    color: '#2c2c2c',
  });

  useEffect(() => {
    console.log(data);
  }, [data]);

  const onChangeHandler = (e) => {
    const value = e.target.value;
    const name = e.target.name;
    setData({
      ...data,
      [name]: value
    });
  };

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    
    if (!image) {
      toast.error("Seleccione una imagen para la categoría");
      return;
    }
    setLoading(true);
    const formData = new FormData();
    formData.append("categoria", JSON.stringify(data));
    formData.append("file", image);
    try {
      const response = await addCategoria(formData);
      if (response.status == 201) {
        setCategorias([...categorias, response.data]);
        toast.success("Categoría agregada");
        setData({
          nombre: '',
          descripcion: '',
          color: '#2c2c2c',
        });
        setImage(false);
      }
    } catch (err) {
      console.error(err);
      toast.error("Error al agregar la categoría");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-2 mt-2">
      <div className='row'>
        <div className="card col-md-12 form-container">
          <div className="card-body">
            <form onSubmit={onSubmitHandler}>
              <div className='mb-3'>
                <label htmlFor="image" className='form-label'>
                  <img src={image ? URL.createObjectURL(image) : assets.upload} alt="" width={48} />
                </label>
                <input type="file" name='imagen' id="image" className='form-control' hidden onChange={(e) => setImage(e.target.files[0])} required />
              </div>
              <div className='mb-3'>
                <label htmlFor="nombre" className='form-label'>Nombre</label>
                <input type="text"
                  name='nombre'
                  id="nombre"
                  className='form-control'
                  placeholder='Ingrese el nombre de la categoría'
                  onChange={onChangeHandler}
                  value={data.nombre}
                  required
                />
              </div>
              <div className='mb-3'>
                <label htmlFor="descripcion" className='form-label'>Descripción</label>
                <textarea rows={5}
                  name='descripcion'
                  id="descripcion"
                  className='form-control'
                  placeholder='Ingrese una descripción'
                  onChange={onChangeHandler}
                  value={data.descripcion}
                ></textarea>
              </div>
              <div className='mb-3'>
                <label htmlFor="color" className='form-label'>Color</label>
                <br />
                <input 
                  type="color" 
                  name='color' 
                  id="color" 
                  onChange={onChangeHandler}
                  value={data.color}
                />
              </div>
              <button type="submit" disabled={loading} className='btn btn-warning w-100'>
                {loading ? "Guardando..." : "Guardar"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CategoriaFormulario;