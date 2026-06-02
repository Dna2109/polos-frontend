import Webcam from "react-webcam";

function Escanear() {
  return (
    <div style={{ textAlign: "center", padding: "30px" }}>
      <h1>Escanear Medidas</h1>

      <Webcam
        audio={false}
        style={{
          width: "600px",
          maxWidth: "100%",
          borderRadius: "20px"
        }}
      />
    </div>
  );
}

export default Escanear;