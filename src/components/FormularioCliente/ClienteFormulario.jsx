import './ClienteFormulario.css';
import React from 'react'

const ClienteFormulario = ({clienteNombre, numeroDni, setClienteNombre, setNumeroDni}) => {
   



  return (
    <div className="p-3">
      <div className="mb-3">
         <div className="d-flex align-items-center gap-2">
        <label htmlFor="clienteNombre" className='col-4'>Nombres y Apellidos:</label>
        <input type="text" id="clienteNombre" className="form-control form-control-sm" onChange={(e)=>setClienteNombre(e.target.value)} value={clienteNombre}/>
      </div>
      </div>
      <div className="mb-3">
         <div className="d-flex align-items-center gap-2">
        <label htmlFor="numeroDni" className='col-4'>N° DNI:</label>
        <input type="number" id="numeroDni" className="form-control form-control-sm" onChange={(e)=>setNumeroDni(e.target.value)} value={numeroDni}/>
      </div>
      </div>
    </div>
    
  )
}

export default ClienteFormulario;