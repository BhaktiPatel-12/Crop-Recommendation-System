import { useState } from "react";
import "./predict.css";

function PredictPage() {

  const [formData, setFormData] = useState({
    N: "",
    P: "",
    K: "",
    temperature: "",
    humidity: "",
    ph: "",
    rainfall: ""
  });

  const [prediction, setPrediction] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async () => {
    try {

      const response = await fetch("http://localhost:5000/model-predict", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      setPrediction(data.crop);

    } catch (error) {
      console.error("Error:", error);
    }
  };

  return (
    <div className="predict-container">

      <h1>🌾 Crop Recommendation</h1>

      <div className="analyze-section">
        <h2>What We Analyze</h2>

        <div className="analyze-grid">

          <div className="analyze-card">
            <span>🌡</span>
            <h4>Temperature</h4>
            <p>Affects crop growth and yield</p>
          </div>

          <div className="analyze-card">
            <span>💧</span>
            <h4>Humidity</h4>
            <p>Controls moisture levels in soil</p>
          </div>

          <div className="analyze-card">
            <span>🌱</span>
            <h4>Soil Nutrients</h4>
            <p>Nitrogen, Phosphorus & Potassium balance</p>
          </div>

          <div className="analyze-card">
            <span>🌧</span>
            <h4>Rainfall</h4>
            <p>Ensures proper water supply</p>
          </div>

        </div>
      </div>

      <div className="form-box">

        <label>Nitrogen (N)</label>
        <input
          type="number"
          name="N"
          value={formData.N}
          onChange={handleChange}
          placeholder="Enter Nitrogen value"
        />

        <label>Phosphorus (P)</label>
        <input
          type="number"
          name="P"
          value={formData.P}
          onChange={handleChange}
          placeholder="Enter Phosphorus value"
        />

        <label>Potassium (K)</label>
        <input
          type="number"
          name="K"
          value={formData.K}
          onChange={handleChange}
          placeholder="Enter Potassium value"
        />

        <label>Temperature (°C)</label>
        <input
          type="number"
          name="temperature"
          value={formData.temperature}
          onChange={handleChange}
          placeholder="Enter Temperature"
        />

        <label>Humidity (%)</label>
        <input
          type="number"
          name="humidity"
          value={formData.humidity}
          onChange={handleChange}
          placeholder="Enter Humidity"
        />

        <label>Soil pH</label>
        <input
          type="number"
          name="ph"
          value={formData.ph}
          onChange={handleChange}
          placeholder="Enter Soil pH"
        />

        <label>Rainfall (mm)</label>
        <input
          type="number"
          name="rainfall"
          value={formData.rainfall}
          onChange={handleChange}
          placeholder="Enter Rainfall"
        />

        <button onClick={handleSubmit}>
          Predict Crop
        </button>

        {prediction && (
          <div className="result-box">
            <h2>🌾 Recommended Crop</h2>
            <h3>{prediction}</h3>
          </div>
        )}

      </div>

    </div>
  );
}

export default PredictPage;