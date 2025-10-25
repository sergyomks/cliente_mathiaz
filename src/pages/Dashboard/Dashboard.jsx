import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { fetchDashboardData} from "../../service/Dashboard" 
import "./Dashboard.css";
import { 
    LineChart, 
    Line, 
    XAxis, 
    YAxis, 
    CartesianGrid, 
    Tooltip, 
    Legend, 
    ResponsiveContainer, 
    BarChart, 
    Bar, 
    AreaChart, 
    Area 
} from 'recharts';


const Dashboard = () => {
    const [data, setData]=useState(null);
    const [loading, setLoading] = useState(true);
    const [ventasData, setVentasData] = useState([]);
    const [productosMasVendidos, setProductosMasVendidos] = useState([]);
    const [ventasPorCategoria, setVentasPorCategoria] = useState([]);
    const [comparacionAnual, setComparacionAnual] = useState([]);
    
    
    
    useEffect(()=>{
        const loadData=async()=>{
            try{
                const response=await fetchDashboardData();
                 if (response.data?.ventasUltimos14Dias) {
                    setVentasData(response.data.ventasUltimos14Dias);
                }

                // Productos Más Vendidos
                if (response.data?.productosMasVendidos) {
                    const productosFormateados = response.data.productosMasVendidos.map(producto => ({
                        nombre: producto.nombre,
                        cantidad: producto.cantidadVendida,
                        monto: producto.montoTotal
                    }));
                    setProductosMasVendidos(productosFormateados);
                }

                //Ventas por Categoría
                if (response.data?.ventasPorCategoria) {
                    const categoriasFormateadas = response.data.ventasPorCategoria.map(cat => ({
                        categoria: cat.categoriaNombre,
                        ventas: cat.totalVentas,
                        productos: cat.cantidadProductos
                    }));
                    setVentasPorCategoria(categoriasFormateadas);
                }

                // Comparación Anual
                if (response.data?.comparacionAnual) {
                    const comparacionFormateada = response.data.comparacionAnual.map(mes => ({
                        mes: mes.mesNombre,
                        anoActual: mes.ventasAnoActual,
                        anoAnterior: mes.ventasAnoAnterior
                    }));
                    setComparacionAnual(comparacionFormateada);
                }
                setData(response.data);

            }catch(error){
                console.error(error);
                toast.error("no se puede ver los datos");
            }finally{
                setLoading(false);
            }
        }
        loadData();
    }, []);
    if (loading) {
        return <div className="loading">Dargando Dashboard...</div>;
    }
    if (!data) {
        return <div className="error">no se pudo cargar los datos en el Dashboard</div>;
    }
     if (ventasData.length === 0) {
        return <div className="no-data">No hay datos de ventas disponibles</div>;
    }
     return (
        <div className="dashboard-wrapper">
            <div className="dashboard-container">
                <div className="stat-grid">
                    <div className="stat-card">
                        <div className="stat-icon">
                            <i className="bi bi-currency-rupee"></i>
                        </div>
                        <div className="stat-content">
                            <h3>Monto total de ventas de hoy</h3>
                            <p>S/{data.ventasHoy.toFixed(2)}</p>
                        </div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-icon">
                            <i className="bi bi-cart-check"></i>
                        </div>
                        <div className="stat-content">
                            <h3>Cantidad de ventas de hoy</h3>
                            <p>{data.totalPedidoHoy}</p>
                        </div>
                    </div>
                </div>


                {/* Gráficos solicitados */}
                <div className="charts-grid">
                    {/* 1. Gráfico de Líneas - Ventas por Día (Últimos 14 días) */}
                    <div className="chart-card chart-large">
                        <h3 className="chart-title">
                            <i className="bi bi-graph-up"></i>
                            Ventas por Día - Últimos 14 Días
                        </h3>
                        <ResponsiveContainer width="100%" height={350}>
                            <LineChart data={ventasData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                                <XAxis 
                                    dataKey="fechaFormateada" 
                                    tick={{ fontSize: 12 }}
                                    stroke="#666"
                                />
                                <YAxis 
                                    tick={{ fontSize: 12 }}
                                    stroke="#666"
                                />
                                <Tooltip 
                                    formatter={(value) => [`S/ ${value.toLocaleString()}`, 'Ventas']}
                                    labelStyle={{ color: '#333' }}
                                    contentStyle={{ 
                                        backgroundColor: '#fff', 
                                        border: '1px solid #ccc',
                                        borderRadius: '8px'
                                    }}
                                />
                                <Legend />
                                <Line 
                                    type="monotone" 
                                    dataKey="ventas" 
                                    name="Ventas"
                                    stroke="#2563eb" 
                                    strokeWidth={3}
                                    dot={{ fill: '#2563eb', strokeWidth: 2, r: 4 }}
                                    activeDot={{ r: 6, stroke: '#2563eb', strokeWidth: 2 }}
                                />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>

                    {/* 2. Gráfico de Barras - Productos Más Vendidos */}
                    <div className="chart-card">
                        <h3 className="chart-title">
                            <i className="bi bi-bar-chart"></i>
                            Productos Más Vendidos
                        </h3>
                        
                            <ResponsiveContainer width="100%" height={350}>
                            <BarChart data={productosMasVendidos} layout="horizontal">
                                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                                <XAxis type="number" tick={{ fontSize: 12 }} stroke="#666" />
                                <YAxis 
                                    type="category" 
                                    dataKey="nombre" 
                                    tick={{ fontSize: 11 }}
                                    stroke="#666"
                                    width={100}
                                />
                                <Tooltip 
                                    formatter={(value, name) => {
                                            if (name === 'cantidad') {
                                                return [`${value} unidades`, 'Vendidos'];
                                            }
                                            return [`S/ ${value.toLocaleString()}`, 'Monto Total'];
                                        }}
                                    contentStyle={{ 
                                        backgroundColor: '#fff', 
                                        border: '1px solid #ccc',
                                        borderRadius: '8px',
                                    }}
                                />
                                <Bar 
                                    dataKey="cantidad" 
                                    fill="#10b981"
                                    radius={[0, 4, 4, 0]}
                                    name="Cantidad"
                                />
                            </BarChart>
                        </ResponsiveContainer>    
                        
                        
                    </div>

                    {/* 3. Gráfico de Barras - Ventas por Categoría */}
                    <div className="chart-card">
                        <h3 className="chart-title">
                            <i className="bi bi-pie-chart"></i>
                            Ventas por Categoría
                        </h3>
                        
                            <ResponsiveContainer width="100%" height={350}>
                            <BarChart data={ventasPorCategoria}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                                <XAxis 
                                    dataKey="categoria" 
                                    tick={{ fontSize: 11, angle: -45, textAnchor: 'end' }}
                                    stroke="#666"
                                    height={80}
                                />
                                <YAxis 
                                    tick={{ fontSize: 12 }}
                                    stroke="#666"
                                />
                                <Tooltip 
                                    formatter={(value, name) => {
                                            if (name === 'ventas') {
                                                return [`S/ ${value.toLocaleString()}`, 'Ventas'];
                                            }
                                            return [`${value} productos`, 'Cantidad'];
                                        }}
                                    contentStyle={{ 
                                        backgroundColor: '#fff', 
                                        border: '1px solid #ccc',
                                        borderRadius: '8px'
                                    }}
                                />
                                <Bar 
                                    dataKey="ventas" 
                                    fill="#f59e0b"
                                    radius={[4, 4, 0, 0]}
                                    name="Ventas"
                                />
                            </BarChart>
                        </ResponsiveContainer>
                       
                        
                    </div>

                    {/* 4. Gráfico de Área - Comparación Mensual */}
                    <div className="chart-card chart-large">
                        <h3 className="chart-title">
                            <i className="bi bi-graph-up-arrow"></i>
                            Comparación Mensual - Año Actual vs Anterior
                        </h3>
                        <ResponsiveContainer width="100%" height={350}>
                            <AreaChart data={comparacionAnual}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                                <XAxis 
                                    dataKey="mes" 
                                    tick={{ fontSize: 12 }}
                                    stroke="#666"
                                />
                                <YAxis 
                                    tick={{ fontSize: 12 }}
                                    stroke="#666"
                                />
                                <Tooltip 
                                     formatter={(value, name) => [
                                            `S/ ${value.toLocaleString()}`, 
                                            name === 'anoActual' ? 'Año Actual' : 'Año Anterior'
                                        ]}
                                    contentStyle={{ 
                                        backgroundColor: '#fff', 
                                        border: '1px solid #ccc',
                                        borderRadius: '8px'
                                    }}
                                />
                                <Legend />
                                <Area 
                                    type="monotone" 
                                    dataKey="anoAnterior" 
                                    stroke="#94a3b8" 
                                    fill="#cbd5e1"
                                    fillOpacity={0.4}
                                    strokeWidth={2}
                                    name="Año Anterior"
                                />
                                <Area 
                                    type="monotone" 
                                    dataKey="anoActual" 
                                    stroke="#3b82f6" 
                                    fill="#3b82f6"
                                    fillOpacity={0.5}
                                    strokeWidth={2}
                                    name="Año Actual"
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="recent-orders-card">
                    <h3 className="recent-orders-title">
                        <i className="bi bi-clock-history"></i>
                        Pedidos recientes
                    </h3>
                    <div className="orders-table-container">
                        <table className="orders-table">
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Cliente</th>
                                    <th>Precio</th>
                                    <th>Pago</th>
                                    <th>Estado</th>
                                    <th>Fecha de compra</th>
                                </tr>
                            </thead>
                            <tbody>
                                {data.recientesPedidos.map((order) => (
                                    <tr key={order.orderId}>
                                        <td>{order.orderId.substring(0, 8)}...</td>
                                        <td>{order.clienteNombre}</td>
                                        <td>S/ {order.grandTotal.toFixed(2)}</td>
                                        <td>
                                            <span className={`payment-method ${order.metodoPago.toLowerCase()}`}>
                                                {order.metodoPago}
                                            </span>
                                        </td>
                                        <td>
                                            <span className={`status-badge ${order.detallePago.estado.toLowerCase()}`}>
                                                {order.detallePago.estado}
                                            </span>
                                        </td>
                                        <td>
                                            {new Date(order.fechaCreacion).toLocaleDateString([], {
                                                hour: '2-digit',
                                                minute: '2-digit'
                                            })}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
                {/* FOOTER */}
            <footer className="dashboard-footer">
                <span>© {new Date().getFullYear()} Mi Sistema de Ventas</span>
            </footer>
            </div>
        </div>
    );
};

export default Dashboard;