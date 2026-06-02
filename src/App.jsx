import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Registro from "./pages/Registro";
import Home from "./pages/Home";
import Historial from "./pages/Historial";
import Escanear from "./pages/Escanear";
import Pedidos from "./pages/Pedidos";
import MisPedidos from "./pages/MisPedidos";
import Perfil from "./pages/Perfil";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/registro" element={<Registro />} />
        <Route path="/home" element={<Home />} />
        <Route path="/historial" element={<Historial />} />
        <Route path="/escanear" element={<Escanear />} />
        <Route path="/pedidos"element={<Pedidos />}  /> 
        <Route path="/mis-pedidos" element={<MisPedidos />} />
        <Route path="/mis-pedidos" element={<MisPedidos />} />
        <Route path="/perfil" element={<Perfil />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;