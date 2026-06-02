import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  const usuario = JSON.parse(localStorage.getItem("usuario")) || { nombre: "Usuario" };

  const cerrarSesion = () => {
    localStorage.removeItem("usuario");
    navigate("/");
  };

  return (
    <div style={containerStyle}>
      <div style={headerStyle}>
        <div style={welcomeContainerStyle}>
          <h1 style={greetingStyle}>Hola, {usuario.nombre}</h1>
          <p style={subtitleStyle}>Bienvenido a Polos</p>
        </div>
        <button onClick={cerrarSesion} style={logoutButtonStyle}>
          Cerrar Sesión
        </button>
      </div>

      <div style={gridStyle}>
        
        {/* MI PERFIL */}
        <div 
          style={cardStyle} 
          onClick={() => navigate("/perfil")}
          onMouseOver={(e) => applyHover(e, true)}
          onMouseOut={(e) => applyHover(e, false)}
        >
          <div className="icon-wrapper" style={iconContainerStyle}>
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#1e3a8a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
          </div>
          <span style={cardTitleStyle}>Mi Perfil</span>
        </div>

        {/* MIS MEDIDAS */}
        <div 
          style={cardStyle} 
          onClick={() => navigate("/historial")}
          onMouseOver={(e) => applyHover(e, true)}
          onMouseOut={(e) => applyHover(e, false)}
        >
          <div className="icon-wrapper" style={iconContainerStyle}>
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#1e3a8a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="4" y1="9" x2="20" y2="9" />
              <line x1="4" y1="15" x2="20" y2="15" />
              <line x1="10" y1="3" x2="8" y2="21" />
              <line x1="16" y1="3" x2="14" y2="21" />
            </svg>
          </div>
          <span style={cardTitleStyle}>Mis Medidas</span>
        </div>

        {/* ESCANEAR CUERPO */}
        <div 
          style={cardStyle} 
          onClick={() => navigate("/escanear")}
          onMouseOver={(e) => applyHover(e, true)}
          onMouseOut={(e) => applyHover(e, false)}
        >
          <div className="icon-wrapper" style={iconContainerStyle}>
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#1e3a8a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
              <circle cx="12" cy="13" r="4" />
            </svg>
          </div>
          <span style={cardTitleStyle}>Escanear Cuerpo</span>
        </div>

        {/* PEDIR CAMISA */}
        <div 
          style={cardStyle} 
          onClick={() => navigate("/pedidos")}
          onMouseOver={(e) => applyHover(e, true)}
          onMouseOut={(e) => applyHover(e, false)}
        >
          <div className="icon-wrapper" style={iconContainerStyle}>
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#1e3a8a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20.38 3.46L16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l1.08 5.4a2 2 0 0 0 .99 1.37L9 15v5a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2v-5l4.35-2.54a2 2 0 0 0 .99-1.37l1.08-5.4a2 2 0 0 0-1.34-2.23z" />
            </svg>
          </div>
          <span style={cardTitleStyle}>Pedir Camisa</span>
        </div>

        {/* MIS PEDIDOS */}
        <div 
          style={cardStyle} 
          onClick={() => navigate("/mis-pedidos")}
          onMouseOver={(e) => applyHover(e, true)}
          onMouseOut={(e) => applyHover(e, false)}
        >
          <div className="icon-wrapper" style={iconContainerStyle}>
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#1e3a8a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="22 12 16 12 14 15 10 15 8 12 2 12" />
              <path d="M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z" />
            </svg>
          </div>
          <span style={cardTitleStyle}>Mis Pedidos</span>
        </div>

      </div>
    </div>
  );
}

const applyHover = (e, isHover) => {
  const target = e.currentTarget;
  target.style.transform = isHover ? "translateY(-5px)" : "none";
  target.style.boxShadow = isHover ? "0 12px 24px rgba(30, 58, 138, 0.08)" : "0 4px 12px rgba(0, 0, 0, 0.03)";
  
  const iconWrapper = target.querySelector(".icon-wrapper");
  if (iconWrapper) {
    iconWrapper.style.background = isHover ? "#1e3a8a" : "#eff6ff";
    const svgPath = iconWrapper.querySelector("svg");
    if (svgPath) {
      svgPath.style.stroke = isHover ? "#ffffff" : "#1e3a8a";
    }
  }
};

const containerStyle = { minHeight: "100vh", background: "#f8fafc", padding: "50px 20px", fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif', boxSizing: "border-box" };
const headerStyle = { maxWidth: "900px", margin: "0 auto 45px auto", display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid #e2e8f0", paddingBottom: "25px" };
const welcomeContainerStyle = { textAlign: "left" };
const greetingStyle = { fontSize: "26px", fontWeight: "700", color: "#0f172a", margin: "0 0 4px 0" };
const subtitleStyle = { fontSize: "14px", color: "#94a3b8", margin: "0" };
const logoutButtonStyle = { background: "#f1f5f9", color: "#475569", border: "none", padding: "10px 20px", borderRadius: "20px", fontSize: "13px", fontWeight: "600", cursor: "pointer", transition: "all 0.2s ease" };
const gridStyle = { maxWidth: "900px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "24px" };
const cardStyle = { background: "#ffffff", padding: "35px 20px", borderRadius: "24px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", cursor: "pointer", boxShadow: "0 4px 12px rgba(0, 0, 0, 0.03)", transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)", border: "1px solid #f1f5f9" };
const iconContainerStyle = { background: "#eff6ff", width: "65px", height: "65px", borderRadius: "20px", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "16px", transition: "all 0.25s ease" };
const cardTitleStyle = { fontSize: "15px", fontWeight: "600", color: "#1e3a8a", letterSpacing: "0.1px" };

export default Home;