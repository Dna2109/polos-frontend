import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom"; 

function Perfil() {
  const navigate = useNavigate(); 
  const [nombre, setNombre] = useState("");
  const [sexo, setSexo] = useState("");
  const [altura, setAltura] = useState("");
  const [peso, setPeso] = useState("");

  // 🔥 DEFINICIÓN DINÁMICA DE LA API DESDE EL .ENV
  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8080";

  useEffect(() => {
    const usuario = JSON.parse(localStorage.getItem("usuario")) || {};
    setNombre(usuario.nombre || "");
    setSexo(usuario.sexo || "");
    setAltura(usuario.altura || "");
    setPeso(usuario.peso || "");
  }, []);

  const guardar = async () => {
    const usuario = JSON.parse(localStorage.getItem("usuario"));
    
    if (!usuario || !usuario.id) {
      alert("⚠️ Error: No se encontró la sesión del usuario. Por favor, inicia sesión de nuevo.");
      return;
    }

    try {
      // 🛠️ Cambiado a API_URL dinámica
      await axios.put(`${API_URL}/usuario/${usuario.id}`, {
        nombre,
        sexo,
        altura: altura ? Number(altura) : null,
        peso: peso ? Number(peso) : null
      });
      
      const usuarioActualizado = { 
        ...usuario, 
        nombre, 
        sexo, 
        altura: altura ? Number(altura) : null, 
        peso: peso ? Number(peso) : null 
      };
      localStorage.setItem("usuario", JSON.stringify(usuarioActualizado));
      
      alert("✅ Perfil actualizado correctamente");
    } catch (error) {
      console.error("Detalles del fallo en la API:", error);
      alert("❌ Error al actualizar perfil en el servidor");
    }
  };

  return (
    <div style={containerStyle}>
      <div style={cardStyle}>
        <button onClick={() => navigate("/home")} style={backToHomeButtonStyle}>
          ← Volver
        </button>

        <h1 style={titleStyle}>Mi Perfil</h1>
        <p style={subtitleStyle}>Gestiona tu información personal</p>

        <div style={formGroupStyle}>
          <label style={labelStyle}>Nombre Completo</label>
          <input
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            placeholder="Tu nombre"
            style={inputStyle}
          />
        </div>

        <div style={formGroupStyle}>
          <label style={labelStyle}>Género</label>
          <select value={sexo} onChange={(e) => setSexo(e.target.value)} style={selectStyle}>
            <option value="">Seleccione</option>
            <option value="Masculino">Masculino</option>
            <option value="Femenino">Femenino</option>
          </select>
        </div>

        <div style={formGroupStyle}>
          <label style={labelStyle}>Altura (cm)</label>
          <input
            type="number"
            value={altura}
            onChange={(e) => setAltura(e.target.value)}
            placeholder="Ej: 175"
            style={inputStyle}
          />
        </div>

        <div style={formGroupStyle}>
          <label style={labelStyle}>Peso (kg)</label>
          <input
            type="number"
            value={peso}
            onChange={(e) => setPeso(e.target.value)}
            placeholder="Ej: 70"
            style={inputStyle}
          />
        </div>

        <button onClick={guardar} style={buttonStyle}>
          GUARDAR CAMBIOS
        </button>
      </div>
    </div>
  );
}

const containerStyle = { minHeight: "100vh", background: "#f8fafc", display: "flex", justifyContent: "center", alignItems: "center", padding: "40px 20px", fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif', boxSizing: "border-box" };
const cardStyle = { background: "white", padding: "40px", borderRadius: "24px", width: "100%", maxWidth: "400px", boxShadow: "0 4px 12px rgba(0,0,0,0.03)", border: "1px solid #f1f5f9", textAlign: "center", position: "relative" };
const backToHomeButtonStyle = { position: "absolute", top: "20px", left: "20px", background: "none", border: "none", color: "#64748b", fontSize: "14px", fontWeight: "600", cursor: "pointer", display: "flex", alignItems: "center", gap: "4px" };
const titleStyle = { fontSize: "24px", fontWeight: "700", color: "#111827", margin: "25px 0 4px 0" };
const subtitleStyle = { fontSize: "14px", color: "#94a3b8", margin: "0 0 30px 0" };
const formGroupStyle = { textAlign: "left", marginBottom: "18px" };
const labelStyle = { fontSize: "12px", fontWeight: "500", color: "#94a3b8", display: "block", marginBottom: "6px", paddingLeft: "4px" };
const inputStyle = { width: "100%", padding: "14px 18px", background: "#f3f4f6", borderRadius: "25px", border: "none", fontSize: "14px", color: "#374151", boxSizing: "border-box", outline: "none" };
const selectStyle = { ...inputStyle, appearance: "none", backgroundImage: "url('data:image/svg+xml;utf8,<svg fill=\"gray\" height=\"24\" viewBox=\"0 0 24 24\" width=\"24\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M7 10l5 5 5-5z\"/></svg>')", backgroundRepeat: "no-repeat", backgroundPosition: "right 15px center" };
const buttonStyle = { width: "100%", padding: "15px", background: "#1e3a8a", color: "white", border: "none", borderRadius: "25px", fontSize: "14px", fontWeight: "700", cursor: "pointer", boxShadow: "0 4px 12px rgba(30, 58, 138, 0.25)", marginTop: "10px" };

export default Perfil;