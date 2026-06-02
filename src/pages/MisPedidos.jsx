import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom"; 

function MisPedidos() {
  const navigate = useNavigate(); 
  const [pedidos, setPedidos] = useState([]);
  const [mensajeError, setMensajeError] = useState("");
  const usuario = JSON.parse(localStorage.getItem("usuario"));

  // 🔥 DEFINICIÓN DINÁMICA DE LA API DESDE EL .ENV
  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8080";

  useEffect(() => {
    if (usuario && usuario.id) {
      cargarPedidos();
    } else {
      setMensajeError("No se encontró el ID del usuario en la sesión.");
    }
  }, []);

  const cargarPedidos = async () => {
    try {
      // 🛠️ Cambiado a API_URL dinámica
      const res = await axios.get(`${API_URL}/pedidos/${usuario.id}`);
      setPedidos(res.data);
    } catch (error) {
      console.error("Error al cargar pedidos:", error);
      setMensajeError("Error al conectar con el servidor para obtener los pedidos.");
    }
  };

  const cancelarPedido = async (id) => {
    if (!id) return;
    const confirmar = window.confirm("¿Estás seguro de cancelar este pedido?");
    if (!confirmar) return;

    try {
      // 🛠️ Cambiado a API_URL dinámica
      const res = await axios.delete(`${API_URL}/pedidos/${id}`);
      if (res.status === 200 || res.data === "Pedido eliminado con éxito") {
        alert("✅ El pedido ha sido cancelado correctamente.");
        cargarPedidos();
      }
    } catch (error) {
      console.error("Error al cancelar:", error);
      alert("⚠️ Error al procesar la cancelación.");
    }
  };

  return (
    <div style={myOrdersContainerStyle}>
      <div style={myOrdersWrapperStyle}>
        <button onClick={() => navigate("/home")} style={backToHomeInlineStyle}>
          ← Volver al Menú
        </button>

        <h1 style={myOrdersTitleStyle}>Mis Pedidos Guardados</h1>
        <p style={myOrdersSubtitleStyle}>Seguimiento y estado de tus solicitudes textiles</p>

        {mensajeError && <div style={errorBannerStyle}>{mensajeError}</div>}

        {pedidos.length === 0 ? (
          <p style={emptyStateTextStyle}>Aún no tienes pedidos registrados en tu cuenta.</p>
        ) : (
          pedidos.map((pedido) => (
            <div key={pedido.id} style={orderRowCardStyle}>
              <div style={orderHeaderRowStyle}>
                <h3 style={orderCardHeadlineStyle}>Polo en {pedido.tela || "Personalizado"}</h3>
                <span style={tallaBadgeStyle}>Talla: {pedido.talla || "M"}</span>
              </div>

              <div style={detailsGridStyle}>
                <p style={detailLineStyle}><b>Color:</b> {pedido.color}</p>
                <p style={detailLineStyle}><b>Cuello:</b> {pedido.cuello}</p>
                <p style={detailLineStyle}><b>Bordado:</b> {pedido.bordado}</p>
              </div>

              {pedido.observaciones && (
                <div style={obsBoxStyle}>
                  <b>Notas:</b> "{pedido.observaciones}"
                </div>
              )}

              <button onClick={() => cancelarPedido(pedido.id)} style={cancelButtonStyle}>
                Cancelar Pedido
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

const myOrdersContainerStyle = { minHeight: "100vh", background: "#f8fafc", padding: "40px 20px", fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif', boxSizing: "border-box" };
const myOrdersWrapperStyle = { maxWidth: "600px", margin: "0 auto" };
const backToHomeInlineStyle = { background: "none", border: "none", color: "#64748b", fontSize: "14px", fontWeight: "600", cursor: "pointer", marginBottom: "20px", display: "inline-block" };
const myOrdersTitleStyle = { fontSize: "26px", fontWeight: "700", color: "#111827", margin: "0 0 4px 0" };
const myOrdersSubtitleStyle = { fontSize: "14px", color: "#94a3b8", margin: "0 0 30px 0" };
const errorBannerStyle = { color: "#b91c1c", background: "#fef2f2", padding: "12px", borderRadius: "12px", marginBottom: "20px", fontSize: "14px" };
const emptyStateTextStyle = { color: "#64748b", textAlign: "center", marginTop: "40px", fontSize: "15px" };
const orderRowCardStyle = { background: "white", padding: "24px", borderRadius: "20px", marginBottom: "16px", boxShadow: "0 4px 12px rgba(0,0,0,0.02)", border: "1px solid #f1f5f9" };
const orderHeaderRowStyle = { display: "flex", alignItems: "center", marginBottom: "14px", borderBottom: "1px solid #f1f5f9", paddingBottom: "10px", justifyContent: "space-between" };
const orderCardHeadlineStyle = { margin: 0, fontSize: "16px", fontWeight: "700", color: "#1e3a8a" };
const tallaBadgeStyle = { background: "#eff6ff", color: "#1e3a8a", padding: "4px 10px", borderRadius: "12px", fontSize: "12px", fontWeight: "700" };
const detailsGridStyle = { display: "flex", gap: "20px", flexWrap: "wrap", marginBottom: "12px" };
const detailLineStyle = { margin: 0, fontSize: "14px", color: "#475569" };
const obsBoxStyle = { background: "#f8fafc", padding: "10px 14px", borderRadius: "10px", fontSize: "13px", color: "#64748b", fontStyle: "italic", marginBottom: "15px" };
const cancelButtonStyle = { background: "none", border: "none", color: "#dc2626", fontWeight: "700", fontSize: "13px", cursor: "pointer", padding: "4px 0" };

export default MisPedidos;