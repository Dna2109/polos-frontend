import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom"; 

function Pedidos() {
  const navigate = useNavigate(); 
  const [tela, setTela] = useState("");
  const [color, setColor] = useState("");
  const [cuello, setCuello] = useState("");
  const [bordado, setBordado] = useState("");
  const [observaciones, setObservaciones] = useState("");
  const [ultimaMedida, setUltimaMedida] = useState(null);

  // 🔥 DEFINICIÓN DINÁMICA DE LA API DESDE EL .ENV
  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8080";

  useEffect(() => {
    cargarUltimaMedida();
  }, []);

  const cargarUltimaMedida = async () => {
    const usuario = JSON.parse(localStorage.getItem("usuario"));
    try {
      // 🛠️ Cambiado a API_URL dinámica
      const res = await axios.get(`${API_URL}/ultima-medida/${usuario.id}`);
      setUltimaMedida(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const guardarPedido = async () => {
    const usuario = JSON.parse(localStorage.getItem("usuario"));
    if (!tela || !color || !cuello || !bordado) {
      alert("Por favor rellena los campos principales de personalización.");
      return;
    }
    try {
      // 🛠️ Cambiado a API_URL dinámica
      await axios.post(`${API_URL}/pedido`, {
        usuario_id: usuario.id,
        tela,
        color,
        cuello,
        bordado,
        observaciones,
      });

      alert("✅ ¡Pedido realizado de forma exitosa!");
      setTela("");
      setColor("");
      setCuello("");
      setBordado("");
      setObservaciones("");
    } catch (error) {
      console.log(error);
      alert("Error al guardar pedido");
    }
  };

  return (
    <div style={orderContainerStyle}>
      <div style={orderCardStyle}>
        <button onClick={() => navigate("/home")} style={backToHomeButtonStyle}>
          ← Volver
        </button>

        <h1 style={orderTitleStyle}>Configurar Camisa Polo</h1>
        <p style={orderSubtitleStyle}>Personaliza los detalles de tu prenda a medida</p>

        {ultimaMedida && (
          <div style={metricsPreviewStyle}>
            <h4 style={{ margin: "0 0 10px 0", color: "#1e3a8a", fontSize: "14px" }}>📏 Medidas base actuales:</h4>
            <div style={metricsGridInlineStyle}>
              <span><strong>Pecho:</strong> {ultimaMedida.pecho}cm</span>
              <span><strong>Cintura:</strong> {ultimaMedida.cintura}cm</span>
              <span><strong>Hombros:</strong> {ultimaMedida.hombros}cm</span>
              <span><strong>Largo:</strong> {ultimaMedida.largo}cm</span>
            </div>
          </div>
        )}

        <div style={formGroupStyle}>
          <label style={labelStyle}>Material de la Tela</label>
          <select value={tela} onChange={(e) => setTela(e.target.value)} style={selectStyle}>
            <option value="">Seleccione una opción</option>
            <option value="Algodón">Algodón</option>
            <option value="Piqué">Piqué</option>
            <option value="Poliéster">Poliéster</option>
          </select>
        </div>

        <div style={formGroupStyle}>
          <label style={labelStyle}>Color Principal</label>
          <input type="text" placeholder="Ej: Azul Marino" value={color} onChange={(e) => setColor(e.target.value)} style={inputStyle} />
        </div>

        <div style={formGroupStyle}>
          <label style={labelStyle}>Estilo del Cuello</label>
          <select value={cuello} onChange={(e) => setCuello(e.target.value)} style={selectStyle}>
            <option value="">Seleccione</option>
            <option value="Clásico">Clásico</option>
            <option value="Deportivo">Deportivo</option>
          </select>
        </div>

        <div style={formGroupStyle}>
          <label style={labelStyle}>¿Lleva logotipo o Bordado?</label>
          <select value={bordado} onChange={(e) => setBordado(e.target.value)} style={selectStyle}>
            <option value="">Seleccione</option>
            <option value="Sí">Sí, requiere</option>
            <option value="No">No, lisa</option>
          </select>
        </div>

        <div style={formGroupStyle}>
          <label style={labelStyle}>Instrucciones especiales</label>
          <textarea rows="3" placeholder="Detalles sobre el ajuste o el bordado..." value={observaciones} onChange={(e) => setObservaciones(e.target.value)} style={textareaStyle} />
        </div>

        <button onClick={guardarPedido} style={orderButtonStyle}>
          SOLICITAR FABRICACIÓN
        </button>
      </div>
    </div>
  );
}

const orderContainerStyle = { minHeight: "100vh", background: "#f8fafc", padding: "40px 20px", fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif', boxSizing: "border-box", display: "flex", justifyContent: "center", alignItems: "center" };
const orderCardStyle = { width: "100%", maxWidth: "480px", background: "white", padding: "40px", borderRadius: "24px", boxShadow: "0 4px 12px rgba(0,0,0,0.02)", border: "1px solid #f1f5f9", position: "relative" };
const backToHomeButtonStyle = { position: "absolute", top: "20px", left: "20px", background: "none", border: "none", color: "#64748b", fontSize: "14px", fontWeight: "600", cursor: "pointer" };
const orderTitleStyle = { fontSize: "24px", fontWeight: "700", color: "#111827", margin: "25px 0 4px 0", textAlign: "center" };
const orderSubtitleStyle = { fontSize: "14px", color: "#94a3b8", margin: "0 0 25px 0", textAlign: "center" };
const metricsPreviewStyle = { background: "#f8fafc", padding: "16px", borderRadius: "16px", marginBottom: "24px", border: "1px dashed #e2e8f0" };
const metricsGridInlineStyle = { display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "8px", fontSize: "13px", color: "#475569" };
const formGroupStyle = { textAlign: "left", marginBottom: "18px" };
const labelStyle = { fontSize: "12px", fontWeight: "500", color: "#94a3b8", display: "block", marginBottom: "6px", paddingLeft: "4px" };
const inputStyle = { width: "100%", padding: "14px 18px", background: "#f3f4f6", borderRadius: "25px", border: "none", fontSize: "14px", color: "#374151", boxSizing: "border-box", outline: "none" };
const selectStyle = { ...inputStyle, appearance: "none", backgroundImage: "url('data:image/svg+xml;utf8,<svg fill=\"gray\" height=\"24\" viewBox=\"0 0 24 24\" width=\"24\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M7 10l5 5 5-5z\"/></svg>')", backgroundRepeat: "no-repeat", backgroundPosition: "right 15px center" };
const textareaStyle = { ...inputStyle, borderRadius: "16px", resize: "none", fontFamily: "inherit" };
const orderButtonStyle = { width: "100%", padding: "16px", background: "#1e3a8a", color: "white", border: "none", borderRadius: "25px", fontSize: "14px", fontWeight: "700", cursor: "pointer", boxShadow: "0 4px 12px rgba(30, 58, 138, 0.25)", marginTop: "15px" };

export default Pedidos;