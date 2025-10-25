import { useContext, useState } from 'react';
import './Login.css';
import toast from 'react-hot-toast';
import { login } from '../../service/AuthService';
import { useNavigate } from 'react-router-dom';
import { AppContext } from '../../context/AppContext';
const Login =()=>{
    const {setAuthData}=useContext(AppContext);
    const navigate=useNavigate();
    const [loading, setLoading] = useState(false);
    const [data, setData]=useState({
        email: '',
        password: ''
    });
    const onChangeHandler=(e)=>{
        const name=e.target.name;
            const value=e.target.value;
            setData((data)=>({...data,[name]: value}));
    }
    const onSubmitHandler = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const response = await login(data);
            if (response.status === 200) {
                toast.success("Login exitoso");
                localStorage.setItem('token', response.data.token);
                localStorage.setItem("rol", response.data.rol);
                setAuthData(response.data.token, response.data.rol);
                navigate("/dashboard");
            }
        } catch (error) {
            // Lee el mensaje del backend si existe
            const backendMessage = error?.response?.data?.message;
            toast.error(backendMessage || "email o contraseña incorrectos");
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="bg-light d-flex align-items-center justify-content-center vh-100 login-background">
            <div className="cardd shadow-lg w-100" style={{maxWidth: '480px'}}>
                 <div className="card-body">
                    <div className="text-center">
                        <h1 className="card-title">MATHIAZ</h1>
                        <p className='card-text text-muted'>Inicie sesión a continuación para acceder a su cuenta</p>
                    </div>
                    <div className="mt-4">
                        <form onSubmit={onSubmitHandler}>
                            <div className="mt-4">
                        <label htmlFor="email" className='form-label text-muted'>email</label>
                        <input type="email" name='email' id='email' placeholder='ejemplo@gmail.com' className='form-control' onChange={onChangeHandler} value={data.email} required/>
                    </div>
                    <div className="mb-4">
                        <label htmlFor="password" className='form-label text-muted'>Contraseña</label>
                        <input type="password" name='password' id='password' placeholder='********' className='form-control' onChange={onChangeHandler} value={data.password} required/>
                    </div>
                    <div className="d-grid">
                        <button className="btn btn-dark btn-lg" type='submit' disabled={loading}>
                            {loading ? "Cargando..." : "Iniciar sesión"}
                        </button>
                    </div>
                        </form>
                    </div>
                 </div>
            </div>
        </div>
    )
}
export default Login;