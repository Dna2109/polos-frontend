import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom"; 

function Historial() {
  const navigate = useNavigate(); 
  const [medidas, setMedidas] = useState([]);
  const usuario = JSON.parse(localStorage.getItem("usuario"));

  // 🔥 DEFINICIÓN DINÁMICA DE LA API DESDE EL .ENV
  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8080";

  useEffect(() => {
    if (usuario && usuario.id) {
      obtenerMedidas();
    }
  }, []);

  const obtenerMedidas = async () => {
    try {
      // 🛠️ Cambiado a API_URL dinámica
      const res = await axios.get(`${API_URL}/medidas/${usuario.id}`);
      setMedidas(res.data);
    } catch (error) {
      console.log("Error al obtener medidas:", error);
    }
  };

  const eliminarMedida = async (id) => {
    const confirmar = window.confirm("¿Seguro que deseas eliminar este registro?");
    if (!confirmar) return;
    try {
      // 🛠️ Cambiado a API_URL dinámica
      await axios.delete(`${API_URL}/medidas/${id}`);
      obtenerMedidas();
    } catch (error) {
      console.log("Error al eliminar:", error);
    }
  };

  return (
    <div style={listContainerStyle}>
      <div style={innerWrapperStyle}>
        <button onClick={() => navigate("/home")} style={backToHomeInlineStyle}>
          ← Volver al Menú
        </button>

        <h1 style={mainTitleStyle}>Historial de Medidas</h1>
        <p style={mainSubtitleStyle}>Tus registros anatómicos guardados por el escáner</p>

        {medidas.length === 0 ? (
          <p style={emptyTextStyle}>No tienes medidas registradas en tu historial aún.</p>
        ) : (
          medidas.map((m) => (
            <div key={m.id} style={measureCardStyle}>
              <div style={measureHeaderStyle}>
                <span style={dateBadgeStyle}>🗓️ {new Date(m.fecha).toLocaleDateString()}</span>
                <button onClick={() => eliminarMedida(m.id)} style={deleteIconButtonStyle}>Borrar</button>
              </div>
              <div style={gridMetricsStyle}>
                {m.pecho && <div style={metricBoxStyle}><strong>Pecho</strong><span>{m.pecho} cm</span></div>}
                {m.cintura && <div style={metricBoxStyle}><strong>Cintura</strong><span>{m.cintura} cm</span></div>}
                <div style={metricBoxStyle}><strong>Hombros</strong><span>{m.hombros_cm || m.hombros || "0.00"} cm</span></div>
                {m.largo && <div style={metricBoxStyle}><strong>Largo</strong><span>{m.largo} cm</span></div>}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

const listContainerStyle = { minHeight: "100vh", background: "#f8fafc", padding: "40px 20px", fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif', boxSizing: "border-box" };
const innerWrapperStyle = { maxWidth: "600px", margin: "0 auto" };
const backToHomeInlineStyle = { background: "none", border: "none", color: "#64748b", fontSize: "14px", fontWeight: "600", cursor: "pointer", marginBottom: "20px", display: "inline-block" };
const mainTitleStyle = { fontSize: "26px", fontWeight: "700", color: "#111827", margin: "0 0 4px 0" };
const mainSubtitleStyle = { fontSize: "14px", color: "#94a3b8", margin: "0 0 30px 0" };
const emptyTextStyle = { color: "#64748b", textAlign: "center", marginTop: "40px", fontSize: "15px" };
const measureCardStyle = { background: "white", padding: "24px", borderRadius: "20px", marginBottom: "16px", boxShadow: "0 4px 12px rgba(0,0,0,0.02)", border: "1px solid #f1f5f9" };
const measureHeaderStyle = { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px", borderBottom: "1px solid #f1f5f9", paddingBottom: "10px" };
const dateBadgeStyle = { fontSize: "13px", fontWeight: "600", color: "#475569" };
const deleteIconButtonStyle = { background: "none", border: "none", color: "#dc2626", fontWeight: "600", fontSize: "13px", cursor: "pointer" };
const gridMetricsStyle = { display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "12px" };
const metricBoxStyle = { background: "#f8fafc", padding: "12px 16px", borderRadius: "12px", display: "flex", flexDirection: "column", gap: "2px" };

export default Historial;