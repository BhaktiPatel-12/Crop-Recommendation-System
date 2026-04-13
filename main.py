from flask import Flask, request, jsonify
from flask_cors import CORS
import pandas as pd
import numpy as np
from model import predict_crop

app = Flask(__name__)
CORS(app)

# Load dataset
df = pd.read_csv("C:/Users/Bhakti/Downloads/Crop_recommendation.csv")

@app.route("/predict", methods=["POST"])
def predict():

    data = request.json

    temp_input = float(data["temperature"])
    humidity_input = float(data["humidity"])

    # Round values
    df["temperature"] = df["temperature"].round(1)
    df["humidity"] = df["humidity"].round(1)

    # Exact match
    results = df[
        (df["temperature"] == round(temp_input,1)) &
        (df["humidity"] == round(humidity_input,1))
    ]

    if not results.empty:

        crop = results["label"].mode()[0]
        crop_data = df[df["label"] == crop]

    else:

        # Calculate distance
        df["distance"] = np.sqrt(
            (df["temperature"] - temp_input)**2 +
            (df["humidity"] - humidity_input)**2
        )

        nearest = df.sort_values("distance").head(45)

        crop = nearest["label"].value_counts().idxmax()

        crop_data = df[df["label"] == crop]

    # Median values
    median_values = crop_data[["N","P","K","ph","rainfall"]].median()

    result = {
        "crop": crop,
        "N": float(median_values["N"]),
        "P": float(median_values["P"]),
        "K": float(median_values["K"]),
        "temperature": temp_input,
        "humidity": humidity_input,
        "ph": float(median_values["ph"]),
        "rainfall": float(median_values["rainfall"])
    }

    return jsonify(result)

@app.route("/model-predict", methods=["POST"])
def model_predict():

    data = request.json

    N = float(data["N"])
    P = float(data["P"])
    K = float(data["K"])
    temperature = float(data["temperature"])
    humidity = float(data["humidity"])
    ph = float(data["ph"])
    rainfall = float(data["rainfall"])

    crop = predict_crop(N, P, K, temperature, humidity, ph, rainfall)

    return jsonify({
        "crop": crop
    })

if __name__ == "__main__":
    app.run(debug=True)