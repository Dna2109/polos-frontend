import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

function Registro() {
  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [password, setPassword] = useState("");
  const [sexo, setSexo] = useState("");
  const [altura, setAltura] = useState("");
  const [peso, setPeso] = useState("");

  const navigate = useNavigate();

  // 🔥 VARIABLE DE ENTORNO DINÁMICA
  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8080";

  const registrar = async () => {
    try {
      // 🛠️ Cambiado a API_URL dinámica
      await axios.post(`${API_URL}/registro`, {
        nombre,
        correo,
        password,
        sexo,
        altura: altura ? Number(altura) : null,
        peso: peso ? Number(peso) : null,
      });

      alert("¡Registro completado con éxito!");

      setNombre("");
      setCorreo("");
      setPassword("");
      setSexo("");
      setAltura("");
      setPeso("");

      navigate("/");

    } catch (error) {
      console.error(error);
      alert("Error al registrar el usuario");
    }
  };

  return (
    <div style={containerStyle}>
      <div style={cardStyle}>
        
        <h1 style={titleStyle}>Crear Cuenta</h1>
        <p style={subtitleStyle}>Regístrate para empezar tu experiencia</p>

        <div style={formGroupStyle}>
          <input
            type="text"
            placeholder="Nombre completo"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            style={inputStyle}
          />
        </div>

        <div style={formGroupStyle}>
          <input
            type="email"
            placeholder="Correo electrónico"
            value={correo}
            onChange={(e) => setCorreo(e.target.value)}
            style={inputStyle}
          />
        </div>

        <div style={formGroupStyle}>
          <input
            type="password"
            placeholder="Contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={inputStyle}
          />
        </div>

        <div style={formGroupStyle}>
          <select
            value={sexo}
            onChange={(e) => setSexo(e.target.value)}
            style={selectStyle}
          >
            <option value="">Seleccione Género</option>
            <option value="Masculino">Masculino</option>
            <option value="Femenino">Femenino</option>
          </select>
        </div>

        <div style={formGroupStyle}>
          <input
            type="number"
            placeholder="Altura (cm)"
            value={altura}
            onChange={(e) => setAltura(e.target.value)}
            style={inputStyle}
          />
        </div>

        <div style={formGroupStyle}>
          <input
            type="number"
            placeholder="Peso (kg)"
            value={peso}
            onChange={(e) => setPeso(e.target.value)}
            style={inputStyle}
          />
        </div>

        <button onClick={registrar} style={buttonStyle}>
          REGISTRARSE
        </button>

        <p style={footerTextStyle}>
          ¿Ya tienes una cuenta?{" "}
          <Link to="/" style={linkStyle}>
            Iniciar Sesión
          </Link>
        </p>
      </div>
    </div>
  );
}

const containerStyle = { minHeight: "100vh", background: "#ffffff", display: "flex", justifyContent: "center", alignItems: "center", fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif' };
const cardStyle = { width: "100%", maxWidth: "380px", padding: "20px 40px", textAlign: "center" };
const titleStyle = { fontSize: "24px", fontWeight: "700", color: "#111827", margin: "0 0 5px 0" };
const subtitleStyle = { fontSize: "14px", color: "#9ca3af", margin: "0 0 30px 0" };
const formGroupStyle = { marginBottom: "15px" };
const inputStyle = { width: "100%", padding: "14px 18px", background: "#f3f4f6", borderRadius: "25px", border: "none", fontSize: "14px", color: "#374151", boxSizing: "border-box", outline: "none" };
const selectStyle = { ...inputStyle, appearance: "none", backgroundImage: "url('data:image/svg+xml;utf8,<svg fill=\"gray\" height=\"24\" viewBox=\"0 0 24 24\" width=\"24\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M7 10l5 5 5-5z\"/></svg>')", backgroundRepeat: "no-repeat", backgroundPosition: "right 15px center" };
const buttonStyle = { width: "100%", padding: "15px", background: "#1e3a8a", color: "#ffffff", border: "none", borderRadius: "25px", fontSize: "14px", fontWeight: "700", cursor: "pointer", boxShadow: "0 4px 12px rgba(30, 58, 138, 0.25)", marginTop: "15px" };
const footerTextStyle = { fontSize: "13px", color: "#111827", marginTop: "30px", fontWeight: "500" };
const linkStyle = { color: "#1e3a8a", textDecoration: "none", fontWeight: "700" };

export default Registro;