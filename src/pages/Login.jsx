import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

function Login() {
  const [correo, setCorreo] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  // 🔥 VARIABLE DE ENTORNO DINÁMICA
  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8080";

  const iniciarSesion = async () => {
    try {
      // 🛠️ Cambiado a API_URL dinámica
      const res = await axios.post(`${API_URL}/login`, {
        correo,
        password
      });

      localStorage.setItem("usuario", JSON.stringify(res.data.usuario));
      navigate("/home");
    } catch (error) {
      alert("Correo o contraseña incorrectos");
      console.error(error);
    }
  };

  return (
    <div style={containerStyle}>
      <div style={cardStyle}>
        
        <div style={logoContainerStyle}>
          <svg width="70" height="70" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path 
              d="M18 2L14.5 5.5L12 3L9.5 5.5L6 2L2 6V9H4V21H20V9H22V6L18 2ZM12 8.5C11.17 8.5 10.5 7.83 10.5 7 Relative" 
              fill="#1e3a8a" 
            />
          </svg>
        </div>

        <h1 style={titleStyle}>¡Bienvenido a Polos!</h1>
        <p style={subtitleStyle}>Mantén tus datos seguros</p>

        <div style={formGroupStyle}>
          <label style={labelStyle}>Correo Electrónico</label>
          <input
            type="email"
            placeholder="ejemplo@correo.com"
            value={correo}
            onChange={(e) => setCorreo(e.target.value)}
            style={inputStyle}
          />
        </div>

        <div style={formGroupStyle}>
          <label style={labelStyle}>Contraseña</label>
          <input
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={inputStyle}
          />
        </div>

        <p style={forgotPasswordStyle}>¿Olvidaste tu contraseña?</p>

        <button onClick={iniciarSesion} style={buttonStyle}>
          INICIAR SESIÓN
        </button>

        <p style={footerTextStyle}>
          ¿No tienes una cuenta?{" "}
          <Link to="/registro" style={linkStyle}>
            ¡Regístrate aquí!
          </Link>
        </p>
      </div>
    </div>
  );
}

const containerStyle = { minHeight: "100vh", background: "#ffffff", display: "flex", justifyContent: "center", alignItems: "center", fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif' };
const cardStyle = { width: "100%", maxWidth: "380px", padding: "20px 40px", textAlign: "center" };
const logoContainerStyle = { marginBottom: "20px", display: "inline-block" };
const titleStyle = { fontSize: "24px", fontWeight: "700", color: "#111827", margin: "0 0 5px 0" };
const subtitleStyle = { fontSize: "14px", color: "#9ca3af", margin: "0 0 35px 0" };
const formGroupStyle = { textAlign: "left", marginBottom: "18px" };
const labelStyle = { fontSize: "12px", fontWeight: "500", color: "#9ca3af", display: "block", marginBottom: "5px", paddingLeft: "4px" };
const inputStyle = { width: "100%", padding: "14px 18px", background: "#f3f4f6", borderRadius: "25px", border: "none", fontSize: "14px", color: "#374151", boxSizing: "border-box", outline: "none" };
const forgotPasswordStyle = { fontSize: "13px", color: "#1e3a8a", fontWeight: "600", textAlign: "center", margin: "15px 0 30px 0", cursor: "pointer" };
const buttonStyle = { width: "100%", padding: "15px", background: "#1e3a8a", color: "#ffffff", border: "none", borderRadius: "25px", fontSize: "14px", fontWeight: "700", cursor: "pointer", boxShadow: "0 4px 12px rgba(30, 58, 138, 0.25)", letterSpacing: "0.5px" };
const footerTextStyle = { fontSize: "13px", color: "#111827", marginTop: "35px", fontWeight: "500" };
const linkStyle = { color: "#1e3a8a", textDecoration: "none", fontWeight: "700" };

export default Login;