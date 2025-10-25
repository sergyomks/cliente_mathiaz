import React, { useEffect, useState } from 'react'
import { listarPedidos } from '../../service/OrderService';
import './HistorialPedido.css';

const ITEMS_PER_PAGE=10;

const HistorialPedido = () => {
    const [orders, setOrders]=useState([]);
    const [loading, setLoading]=useState(true);
    const [currentPage, setCurrentPage]=useState(1);
    const [search, setSearch] = useState('');
    useEffect(()=>{
        const buscarPedidos=async()=>{
            try{
                const response=await listarPedidos();
                setOrders(response.data);

            }catch(error){
                console.log(error);
            }finally{
                setLoading(false)
            }
        }
        buscarPedidos();
    },[]);
    const formatItems=(items)=>{
        return items.map((item)=>`${item.nombre}: Cantidad => ${item.quantity}`).join(', ');
    }
    const formatDate=(dateString)=>{
        const options={
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        }
        return new Date(dateString).toLocaleDateString('es-ES', options);
    }

    // Filtrar por nombre de cliente
    const filteredOrders = orders.filter(order =>
        order.clienteNombre.toLowerCase().includes(search.toLowerCase())
    );
//paginacion
    const totalPages = Math.ceil(filteredOrders.length / ITEMS_PER_PAGE);
    const paginatedOrders = filteredOrders.slice(
        (currentPage - 1) * ITEMS_PER_PAGE,
        currentPage * ITEMS_PER_PAGE
    );

    const handlePageChange=(page)=>{
        if(page>=1&&page<=totalPages){
            setCurrentPage(page);
        }
    }
    
    // Reiniciar a la primera página cuando se busca
    useEffect(() => {
        setCurrentPage(1);
    }, [search]);

    if (loading) {
        return <div className='text-center py-4'>Cargando...</div>;
    }
    if (orders.length === 0) {
        return <div className='text-center py-4'>No hay pedidos</div>;
    }

return (
        <div className="dashboard-wrapper">
            <div className="dashboard-container">
                
                <div className="recent-orders-card">
                    <h3 className="recent-orders-title">
                        <i className="bi bi-clock-history"></i>
                        Todos los Pedidos
                    </h3>
                    <div className="mb-3">
                <input
                    type="text"
                    className="form-control"
                    placeholder="Buscar por nombre de cliente..."
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                />
            </div>
                    <div className="orders-table-container">
                        <table className="orders-table table table-sm fs-6">
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Cliente</th>
                                    <th>Productos</th>
                                    <th>Total</th>
                                    <th>Pago</th>
                                    <th>Estado</th>
                                    <th>Fecha de compra</th>
                                </tr>
                            </thead>
                            <tbody>
                        {paginatedOrders.map((order) => (
                            <tr key={order.orderId}>
                                <td><strong>{order.orderId}</strong></td>
                                <td>
                                    <span>{order.clienteNombre}</span><br />
                                    <small className='text-muted'>{order.numeroDni}</small>
                                </td>
                                <td>{formatItems(order.items)}</td>
                                <td className='text-success fw-bold'>S/{order.grandTotal}</td>
                                <td>{order.metodoPago}</td>
                                <td>
                                    <span className={`badge rounded-pill ${order.detallePago?.estado === 'COMPLETADO' ? 'bg-success' : 'bg-warning'}`}>
                                        {order.detallePago?.estado || 'PENDIENTE'}
                                    </span>
                                </td>
                                <td>{formatDate(order.fechaCreacion)}</td>
                            </tr>
                        ))}
                    </tbody>
                        </table>
                    </div>
                    {/* Controles de paginación */}
            <div className="pagination-container">
                <button
                    className="btn btn-outline-primary mx-1"
                    onClick={() => handlePageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                >
                    &lt; Anterior
                </button>
                {[...Array(totalPages)].map((_, idx) => (
                    <button
                        key={idx + 1}
                        className={`btn mx-1 ${currentPage === idx + 1 ? 'btn-primary' : 'btn-outline-secondary'}`}
                        onClick={() => handlePageChange(idx + 1)}
                    >
                        {idx + 1}
                    </button>
                ))}
                <button
                    className="btn btn-outline-primary mx-1"
                    onClick={() => handlePageChange(currentPage + 1)}
                    disabled={currentPage === totalPages}
                >
                    Siguiente &gt;
                </button>
            </div>
                </div>
            </div>
            
        </div>
        
    );
  
}
export default HistorialPedido;