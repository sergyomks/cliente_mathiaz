import { createContext, useEffect, useState } from "react";
import { listarItems } from "../service/ItemService";
import { listarCategoria } from "../service/CategoriaService";
import { useNavigate } from "react-router-dom";

// Función para validar token (JWT)
function parseJwt(token) {
    try {
        return JSON.parse(atob(token.split('.')[1]));
    } catch {
        return null;
    }
}

function isTokenValid(token) {
    if (!token) return false;
    const payload = parseJwt(token);
    const now = Math.floor(Date.now() / 1000); // Tiempo actual en segundos
    return payload?.exp > now;
}

export const AppContext = createContext(null);

export const AppContextProvider = (props) => {
    const [categorias, setCategorias] = useState([]);
    const [itemsData, setItemsData] = useState([]);
    const navigate= useNavigate();
    const [auth, setAuth] = useState({
        token: localStorage.getItem('token') || null,
        rol: localStorage.getItem('rol') || null,
    });
    const [cartItems, setCartItems]=useState([]);
    const addToCart=(item)=>{
        const existingItem= cartItems.find(cartItem=>cartItem.nombre===item.nombre);
        if(existingItem){
            setCartItems(cartItems.map(cartItem=>cartItem.nombre===item.nombre? {...cartItem, quantity: cartItem.quantity+1}: cartItem));
        }else{
            setCartItems([...cartItems, {...item, quantity:1}]);
        }
    };
    const removeFromCart=(itemId)=>{
        setCartItems(cartItems.filter(item=>item.itemId!==itemId));
    }
    const updateQuantity=(itemId, newQuantity)=>{
        setCartItems(cartItems.map(item=>item.itemId===itemId? {...item,quantity:newQuantity}:item));
    }


    useEffect(() => {
    async function loadData() {
        const token = localStorage.getItem("token");
        const rol = localStorage.getItem("rol");

        if (!token || !rol || !isTokenValid(token)) {
            setAuthData(null, null);
            setCategorias([]);
            setItemsData([]);
            navigate('/login');
            return;
        }

        setAuthData(token, rol);

        const response = await listarCategoria();
        const itemResponse = await listarItems();
        setCategorias(response.data);
        setItemsData(itemResponse.data);
    }
    loadData();
}, [auth.token, auth.rol, navigate]);

    const setAuthData = (token, rol) => {
        localStorage.setItem('token', token);
        localStorage.setItem('rol', rol);
        setAuth({ token, rol });
    };

    const clearCart=()=>{
        setCartItems([]);
    }

    const contextValue = {
        categorias,
        setCategorias,
        auth,
        setAuthData,
        itemsData,
        setItemsData,
        addToCart,
        cartItems,
        removeFromCart,
        updateQuantity,
        clearCart
    };

    return (
        <AppContext.Provider value={contextValue}>
            {props.children}
        </AppContext.Provider>
    );
}; 



/*
import { createContext, useEffect, useState } from "react";

import { listarItems } from "../service/ItemService";
import { listarCategoria } from "../service/CategoriaService";


export const AppContext=createContext(null);
export const AppContextProvider=(props)=>{
    const[categorias,setCategorias]=useState([]);
    const[itemsData, setItemsData]=useState([]);
    const [auth,setAuth]=useState({token:null,rol:null});
    useEffect(()=>{
        async function loadData(){
            if(localStorage.getItem("token")&& localStorage.getItem("rol")){
                setAuthData(localStorage.getItem("token"),localStorage.getItem("rol"));
            }
            const response=await listarCategoria();
            const itemResponse=await listarItems();
            setCategorias(response.data);
            setItemsData(itemResponse.data);
        }
        loadData();
    },[]);
    const setAuthData=(token,rol)=>{
        setAuth({token,rol});
    }
    const contextValue={
        categorias,
        setCategorias,
        auth,
        setAuthData,
        itemsData,
        setItemsData
    };
        
    return  <AppContext.Provider value={contextValue}>
                {props.children}
            </AppContext.Provider>

}; */