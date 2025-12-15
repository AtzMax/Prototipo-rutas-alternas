import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./components/Login";
import Home from "./components/Home";
import Register from "./components/Register";
import Users from "./components/Users";


function App() {
  const isLogged = !!localStorage.getItem("user");

  return (
    <BrowserRouter>
      <Routes>

        {/* Página de Login */}
        <Route 
          path="/login" 
          element={<Login />} 
        />

        {/* Página de Registro */}
        <Route 
          path="/register" 
          element={<Register />} 
        />

        {/* Home protegido: solo entra si hay sesión */}
        <Route 
          path="/home" 
          element={isLogged ? <Home /> : <Navigate to="/login" />} 
        />

        {/* Redirección general */}
        <Route 
          path="/" 
          element={<Navigate to={isLogged ? "/home" : "/login"} />} 
        />



        <Route 
          path="/usuarios" 
          element={isLogged ? <Users /> : <Navigate to="/login" />} 
        />














        {/* Si escriben una ruta que no existe */}
        <Route 
          path="*"
          element={<Navigate to="/" />}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
