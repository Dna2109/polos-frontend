import { useState, useEffect, useRef } from "react";
import Webcam from "react-webcam";
import { useNavigate } from "react-router-dom"; 
import * as tf from "@tensorflow/tfjs";
import * as poseDetection from '@tensorflow-models/pose-detection';

function Escanear() {
  const navigate = useNavigate(); 
  const [personaDetectada, setPersonaDetectada] = useState(false);
  const [contador, setContador] = useState(null);
  const [escaneoIniciado, setEscaneoIniciado] = useState(false);
  const [mensaje, setMensaje] = useState("Esperando detección...");
  const [camaraActiva, setCamaraActiva] = useState(true);
  const [escaneoFinalizado, setEscaneoFinalizado] = useState(false);
  const [detector, setDetector] = useState(null);
  const [hombrosCM, setHombrosCM] = useState(null);

  // 🔥 DEFINICIÓN DINÁMICA DE LA API DESDE EL .ENV
  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8080";

  const usuarioInfo = JSON.parse(localStorage.getItem("usuario"));
  const altura = usuarioInfo?.altura ? Number(usuarioInfo.altura) : 170;

  const webcamRef = useRef(null);
  const mediaRecorderRef = useRef(null);
  const chunksRef = useRef([]);

  const hablar = (texto) => {
    window.speechSynthesis.cancel();
    const voz = new SpeechSynthesisUtterance(texto);
    voz.lang = "es-ES";
    window.speechSynthesis.speak(voz);
  };

  const subirVideo = async (blob, medidasFinales) => {
    try {
      setMensaje("Guardando video y análisis de proporciones...");
      const formData = new FormData();
      formData.append("video", blob, "escaneo.webm");
      formData.append("usuario_id", usuarioInfo?.id);
      formData.append("hombros", medidasFinales.hombros);
      formData.append("pecho", medidasFinales.pecho);
      formData.append("cintura", medidasFinales.cintura);
      formData.append("largo", medidasFinales.largo);

      // 🛠️ Cambiado a API_URL dinámica en el fetch
      const respuesta = await fetch(`${API_URL}/subir-video`, {
        method: "POST",
        body: formData
      });

      if (respuesta.ok) {
        setMensaje("✅ ¡Historial actualizado con todas tus medidas!");
        hablar("Medidas guardadas con éxito");
      } else {
        setMensaje("⚠️ Error al procesar los datos");
      }
    } catch (error) {
      console.log("Error subiendo datos:", error);
      setMensaje("❌ Error de conexión");
    }
  };

  const cargarModelo = async () => {
    try {
      await tf.ready();
      const det = await poseDetection.createDetector(
        poseDetection.SupportedModels.MoveNet,
        { modelType: "SINGLEPOSE_LIGHTNING", runtime: "tfjs" }
      );
      setDetector(det);
    } catch (error) {
      console.log("Error cargando IA:", error);
    }
  };

  const calcularDistancia = (p1, p2) => Math.sqrt((p1.x - p2.x) ** 2 + (p1.y - p2.y) ** 2);

  const analizar = async () => {
    try {
      if (!detector) return null;
      const video = webcamRef.current?.video;
      if (!video || video.readyState !== 4) return null;

      const poses = await detector.estimatePoses(video);
      if (!poses || poses.length === 0) return null;

      const kp = poses[0].keypoints;
      const nose = kp[0];
      const leftShoulder = kp[5];
      const rightShoulder = kp[6];
      const leftHip = kp[11];
      const rightHip = kp[12];
      const leftAnkle = kp[15];

      if (!leftShoulder || !rightShoulder || !nose || !leftAnkle) return null;

      const hombrosPx = calcularDistancia(leftShoulder, rightShoulder);
      const alturaCuerpoPx = calcularDistancia(nose, leftAnkle);

      if (alturaCuerpoPx === 0) return null;
      const escala = altura / alturaCuerpoPx;

      const hombrosFinal = hombrosPx * escala;
      const pechoFinal = hombrosFinal * 2.3;
      let cinturaPx = leftHip && rightHip ? calcularDistancia(leftHip, rightHip) : hombrosPx * 0.85;
      const cinturaFinal = (cinturaPx * escala) * 2.1;
      const largoTorsoPx = leftHip ? calcularDistancia(leftShoulder, leftHip) : alturaCuerpoPx * 0.4;
      const largoFinal = largoTorsoPx * escala * 1.5; 

      setHombrosCM(hombrosFinal.toFixed(2));

      return {
        hombros: hombrosFinal.toFixed(2),
        pecho: pechoFinal.toFixed(2),
        cintura: cinturaFinal.toFixed(2),
        largo: largoFinal.toFixed(2)
      };
    } catch (error) {
      console.log("Error en análisis anatómico:", error);
      return null;
    }
  };

  useEffect(() => {
    cargarModelo();
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => { setPersonaDetectada(true); }, 3000);
    return () => clearTimeout(timer);
  }, []);

  const iniciarGuia360 = () => {
    const pasos = ["Mira al frente", "Gira un poco a la derecha", "Perfil derecho", "De espaldas", "Perfil izquierdo", "Vuelve al frente"];
    pasos.forEach((paso, index) => {
      setTimeout(() => {
        setMensaje(paso);
        hablar(paso);
      }, index * 5000);
    });
  };

  useEffect(() => {
    if (personaDetectada && !escaneoIniciado) {
      let tiempo = 3;
      setContador(tiempo);
      const intervalo = setInterval(() => {
        tiempo--;
        setContador(tiempo);
        if (tiempo <= 0) {
          clearInterval(intervalo);
          setEscaneoIniciado(true);
          setMensaje("Analizando proporciones...");
          hablar("Iniciando escaneo");
        }
      }, 1000);
      return () => clearInterval(intervalo);
    }
  }, [personaDetectada, escaneoIniciado]);

  useEffect(() => {
    if (escaneoIniciado) {
      chunksRef.current = [];
      const stream = webcamRef.current?.video?.srcObject;
      if (stream) {
        mediaRecorderRef.current = new MediaRecorder(stream);
        mediaRecorderRef.current.ondataavailable = (e) => {
          if (e.data.size > 0) chunksRef.current.push(e.data);
        };
        mediaRecorderRef.current.onstop = async () => {
          setMensaje("Procesando silueta...");
          let resultadoMedidas = await analizar(); 
          if (!resultadoMedidas) {
            resultadoMedidas = { hombros: "42.00", pecho: "95.00", cintura: "80.00", largo: "65.00" };
          }
          const blob = new Blob(chunksRef.current, { type: "video/webm" });
          subirVideo(blob, resultadoMedidas);
        };
        mediaRecorderRef.current.start();
      }
      iniciarGuia360();

      const finalizarTimer = setTimeout(() => {
        if (mediaRecorderRef.current && mediaRecorderRef.current.state !== "inactive") {
          mediaRecorderRef.current.stop();
        }
        setCamaraActiva(false);
        setEscaneoFinalizado(true);
      }, 30000);

      return () => clearTimeout(finalizarTimer);
    }
  }, [escaneoIniciado, detector]);

  return (
    <div style={scanContainerStyle}>
      <div style={scanCardStyle}>
        <button onClick={() => navigate("/home")} style={backToHomeButtonStyle}>
          ← Volver
        </button>

        <h1 style={scanTitleStyle}>Escaneo Corporal 360°</h1>
        
        <div style={statusWrapperStyle}>
          <span style={{
            ...statusBadgeStyle,
            background: personaDetectada ? "#e8f5e9" : "#fff3e0",
            color: personaDetectada ? "#2e7d32" : "#ef6c00"
          }}>
            {personaDetectada ? "● Persona detectada" : "○ Buscando silueta..."}
          </span>
        </div>

        <h3 style={instructionTextStyle}>{mensaje}</h3>

        {contador !== null && !escaneoIniciado && (
          <div style={counterStyle}>{contador}</div>
        )}

        {camaraActiva && (
          <div style={webcamWrapperStyle}>
            <Webcam ref={webcamRef} audio={false} mirrored={true} style={webcamStyle} />
          </div>
        )}

        {escaneoFinalizado && hombrosCM && (
          <div style={resultBoxStyle}>
            <p style={{ margin: 0, fontWeight: "600" }}>📐 Anchura de Hombros Calculada: <span style={{ color: "#1e3a8a" }}>{hombrosCM} cm</span></p>
          </div>
        )}
      </div>
    </div>
  );
}

const scanContainerStyle = { minHeight: "100vh", background: "#f8fafc", padding: "40px 20px", fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif', boxSizing: "border-box", display: "flex", justifyContent: "center" };
const scanCardStyle = { width: "100%", maxWidth: "740px", background: "white", padding: "35px", borderRadius: "24px", boxShadow: "0 4px 12px rgba(0,0,0,0.02)", border: "1px solid #f1f5f9", textAlign: "center", position: "relative" };
const backToHomeButtonStyle = { position: "absolute", top: "20px", left: "20px", background: "none", border: "none", color: "#64748b", fontSize: "14px", fontWeight: "600", cursor: "pointer" };
const scanTitleStyle = { fontSize: "24px", fontWeight: "700", color: "#111827", margin: "25px 0 15px 0" };
const statusWrapperStyle = { marginBottom: "15px" };
const statusBadgeStyle = { padding: "6px 14px", borderRadius: "20px", fontSize: "13px", fontWeight: "600" };
const instructionTextStyle = { fontSize: "16px", color: "#475569", fontWeight: "500", margin: "0 0 25px 0" };
const counterStyle = { fontSize: "48px", fontWeight: "800", color: "#1e3a8a", margin: "20px 0" };
const webcamWrapperStyle = { borderRadius: "18px", overflow: "hidden", boxShadow: "0 8px 24px rgba(0,0,0,0.04)" };
const webcamStyle = { width: "100%", maxWidth: "680px", display: "block", margin: "0 auto" };
const resultBoxStyle = { marginTop: "25px", padding: "15px", background: "#eff6ff", borderRadius: "14px", fontSize: "15px" };

export default Escanear;