import { useState } from "react";
import "./home.css";
import PredictPage from "./PredictPage";

function Home() {
  const [page, setPage] = useState("home");
  const [stateName, setStateName] = useState("");
  const [prediction, setPrediction] = useState(null);

  const [formData, setFormData] = useState({
    temperature: "",
    humidity: "",
    rain: "",
    wind_speed: "",
    soil_moisture_0_1cm: "",
    soil_moisture_1_3cm: "",
    soil_moisture_3_9cm: "",
  });

  const statesOfIndia = [
    "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh",
    "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand",
    "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur",
    "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab",
    "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura",
    "Uttar Pradesh", "Uttarakhand", "West Bengal",
    "Andaman and Nicobar Islands", "Chandigarh", "Dadra and Nagar Haveli and Daman and Diu",
    "Delhi", "Jammu and Kashmir", "Ladakh", "Lakshadweep", "Puducherry"
  ];

  const stateCoordinates = {
    "Andhra Pradesh": { lat: 15.9129, lon: 79.7400 },
    "Arunachal Pradesh": { lat: 28.2180, lon: 94.7278 },
    "Assam": { lat: 26.2006, lon: 92.9376 },
    "Bihar": { lat: 25.0961, lon: 85.3131 },
    "Chhattisgarh": { lat: 21.2787, lon: 81.8661 },
    "Goa": { lat: 15.2993, lon: 74.1240 },
    "Gujarat": { lat: 22.2587, lon: 71.1924 },
    "Haryana": { lat: 29.0588, lon: 76.0856 },
    "Himachal Pradesh": { lat: 31.1048, lon: 77.1734 },
    "Jharkhand": { lat: 23.6102, lon: 85.2799 },
    "Karnataka": { lat: 15.3173, lon: 75.7139 },
    "Kerala": { lat: 10.8505, lon: 76.2711 },
    "Madhya Pradesh": { lat: 22.9734, lon: 78.6569 },
    "Maharashtra": { lat: 19.7515, lon: 75.7139 },
    "Manipur": { lat: 24.6637, lon: 93.9063 },
    "Meghalaya": { lat: 25.4670, lon: 91.3662 },
    "Mizoram": { lat: 23.1645, lon: 92.9376 },
    "Nagaland": { lat: 26.1584, lon: 94.5624 },
    "Odisha": { lat: 20.9517, lon: 85.0985 },
    "Punjab": { lat: 31.1471, lon: 75.3412 },
    "Rajasthan": { lat: 27.0238, lon: 74.2179 },
    "Sikkim": { lat: 27.5330, lon: 88.5122 },
    "Tamil Nadu": { lat: 11.1271, lon: 78.6569 },
    "Telangana": { lat: 18.1124, lon: 79.0193 },
    "Tripura": { lat: 23.9408, lon: 91.9882 },
    "Uttar Pradesh": { lat: 26.8467, lon: 80.9462 },
    "Uttarakhand": { lat: 30.0668, lon: 79.0193 },
    "West Bengal": { lat: 22.9868, lon: 87.8550 },
    "Andaman and Nicobar Islands": { lat: 11.7401, lon: 92.6586 },
    "Chandigarh": { lat: 30.7333, lon: 76.7794 },
    "Dadra and Nagar Haveli and Daman and Diu": { lat: 20.1809, lon: 73.0169 },
    "Delhi": { lat: 28.7041, lon: 77.1025 },
    "Jammu and Kashmir": { lat: 33.7782, lon: 76.5762 },
    "Ladakh": { lat: 34.1526, lon: 77.5770 },
    "Lakshadweep": { lat: 10.5667, lon: 72.6417 },
    "Puducherry": { lat: 11.9416, lon: 79.8083 }
  };

  const handleSearch = async () => {
    if (stateName && stateCoordinates[stateName]) {
      const { lat, lon } = stateCoordinates[stateName];

      try {
        const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&hourly=temperature_2m,relative_humidity_2m,rain,wind_speed_10m,soil_moisture_0_to_1cm,soil_moisture_1_to_3cm,soil_moisture_3_to_9cm&current_weather=true`;

        const response = await fetch(url);
        const data = await response.json();

        const temperature = data.current_weather?.temperature ?? "";
        const wind_speed = data.current_weather?.windspeed ?? "";
        const humidity = data.hourly?.relative_humidity_2m?.[0] ?? "";
        const rain = data.hourly?.rain?.[0] ?? "";
        const soil_moisture_0_1cm = data.hourly?.soil_moisture_0_to_1cm?.[0] ?? "";
        const soil_moisture_1_3cm = data.hourly?.soil_moisture_1_to_3cm?.[0] ?? "";
        const soil_moisture_3_9cm = data.hourly?.soil_moisture_3_to_9cm?.[0] ?? "";

        setFormData({
          temperature,
          humidity,
          rain,
          wind_speed,
          soil_moisture_0_1cm,
          soil_moisture_1_3cm,
          soil_moisture_3_9cm,
        });

        // Call Flask backend
        const backendResponse = await fetch("http://localhost:5000/predict", {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            temperature: temperature,
            humidity: humidity
          })
        });

        const result = await backendResponse.json();
        setPrediction(result);

      } catch (error) {
        console.error("Error:", error);
      }
    } else {
      console.log("State not found");
    }
  };

  if (page === "predict") {
    return <PredictPage />;
  }

  return (
    <>
    
     {Array.from({ length: 7 }).map((_, i) => (
        <div
          key={i}
          className="leaf"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            fontSize: `${25 + Math.random() * 20}px`,
            animationDuration: `${20 + Math.random() * 20}s`,
            animationDelay: `${Math.random() * 10}s`,
            filter: "blur(2px)",
            opacity: Math.random() * 0.1 + 0.2
          }}
        >
          {Math.random() > 0.5 ? "🍃" : "🍂"}
        </div>
      ))}


    <div className="home-container">
      <h1>🌾 Smart Crop Recommendation</h1>
      <h2>Find the best crop to grow using AI & real-time weather data</h2>

      <div className="steps">
        <h2>How it works</h2>

        <div className="step-container">

          <div className="step">
            <span>📍</span>
            <h4>Select State</h4>
            <p>Choose your farming location</p>
          </div>

          <div className="step">
            <span>🌦</span>
            <h4>Analyze Data</h4>
            <p>We fetch weather & soil data</p>
          </div>

          <div className="step">
            <span>🌾</span>
            <h4>Get Recommendation</h4>
            <p>AI suggests the best crop</p>
          </div>

        </div>
      </div>


      <div className="search-wrapper">
        <input
          type="text"
          list="states"
          placeholder="Enter or Select State"
          value={stateName}
          onChange={(e) => setStateName(e.target.value)}
        />

        <datalist id="states">
          {statesOfIndia.map((state) => (
            <option key={state} value={state} />
          ))}
        </datalist>

        <button onClick={handleSearch}>Search</button>



      </div>




      {formData.temperature && (
        <div className="result-section">

          <h2>🌿 Your Result</h2>

          <div className="main-result">
            {prediction?.crop} 🌾
          </div>

          <div className="subtext">
            Based on real-time conditions
          </div>

          {/* WEATHER */}
          <div className="section-title">🌤 Weather Data</div>

          <div className="weather-strip">

            <div className="weather-pill">
              <div className="weather-left">
                <span className="weather-icon">🌡</span>
                <span>Temperature</span>
              </div>
              <div className="weather-value">
                {formData.temperature}°C
              </div>
            </div>

            <div className="weather-pill">
              <div className="weather-left">
                <span className="weather-icon">💧</span>
                <span>Humidity</span>
              </div>
              <div className="weather-value">
                {formData.humidity}%
              </div>
            </div>

            <div className="weather-pill">
              <div className="weather-left">
                <span className="weather-icon">🌧</span>
                <span>Rain</span>
              </div>
              <div className="weather-value">
                {formData.rain} mm
              </div>
            </div>

            <div className="weather-pill">
              <div className="weather-left">
                <span className="weather-icon">💨</span>
                <span>Wind</span>
              </div>
              <div className="weather-value">
                {formData.wind_speed} m/s
              </div>
            </div>

          </div>

          {/* SOIL MOISTURE */}
          <div className="section-title">🌱 Soil Moisture</div>

          <div className="moisture-container">

            <div className="moisture-item">
              <div className="moisture-label">
                0-1 cm <span>{(formData.soil_moisture_0_1cm * 100).toFixed(1)}%</span>
              </div>
              <div className="moisture-bar">
                <div
                  className="moisture-fill"
                  style={{ width: `${formData.soil_moisture_0_1cm * 100}%` }}
                >
                  <span className="moisture-text">
                    {(formData.soil_moisture_0_1cm * 100).toFixed(0)}%
                  </span>
                </div>
              </div>
            </div>

            <div className="moisture-item">
              <div className="moisture-label">
                1-3 cm <span>{(formData.soil_moisture_1_3cm * 100).toFixed(1)}%</span>
              </div>
              <div className="moisture-bar">
                <div
                  className="moisture-fill"
                  style={{ width: `${formData.soil_moisture_1_3cm * 100}%` }}
                >
                  <span className="moisture-text">
                    {(formData.soil_moisture_1_3cm * 100).toFixed(0)}%
                  </span>
                </div>
              </div>
            </div>

            <div className="moisture-item">
              <div className="moisture-label">
                3-9 cm <span>{(formData.soil_moisture_3_9cm * 100).toFixed(1)}%</span>
              </div>
              <div className="moisture-bar">
                <div
                  className="moisture-fill"
                  style={{ width: `${formData.soil_moisture_3_9cm * 100}%` }}
                >
                  <span className="moisture-text">
                    {(formData.soil_moisture_3_9cm * 100).toFixed(0)}%
                  </span>
                </div>
              </div>
            </div>

          </div>

          {/* SOIL CONDITIONS */}
          {prediction && (
            <>
              <div className="section-title">🧪 Soil Conditions</div>

              <div className="soil-list">
                <div className="soil-item">
                  <span>Nitrogen</span>
                  <span>{prediction.N}</span>
                </div>
                <div className="soil-item">
                  <span>Phosphorus</span>
                  <span>{prediction.P}</span>
                </div>
                <div className="soil-item">
                  <span>Potassium</span>
                  <span>{prediction.K}</span>
                </div>
                <div className="soil-item">
                  <span>Soil pH</span>
                  <span>{prediction.ph}</span>
                </div>
                <div className="soil-item">
                  <span>Rainfall Requirement</span>
                  <span>{prediction.rainfall}</span>
                </div>
              </div>
            </>
          )}

        </div>
      )}
      {/* {prediction && (
        <div className="prediction-box">
          <h3>🌾 Crop Recommendation</h3>
          <p><strong>Crop:</strong> {prediction.crop}</p>

          <h4>Required Soil Conditions</h4>
          <p>Nitrogen (N): {prediction.N}</p>
          <p>Phosphorus (P): {prediction.P}</p>
          <p>Potassium (K): {prediction.K}</p>
          <p>Soil pH: {prediction.ph}</p>
          <p>Rainfall: {prediction.rainfall} mm</p>

        </div>
      )} */}

      <button onClick={() => setPage("predict")}>
        Go to Predict Page
      </button>
    </div>
  </>

  );
}

export default Home;