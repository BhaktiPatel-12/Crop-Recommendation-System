import pandas as pd
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score
from sklearn.model_selection import train_test_split

df = pd.read_csv("C:/Users/Bhakti/Downloads/Crop_recommendation.csv")

X = df.drop("label", axis=1)
y = df["label"]

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)

model = RandomForestClassifier()
# model.fit(X, y)
model.fit(X_train, y_train)
print("Model trained successfully!")

#evalution matriz
# y_pred = model.predict(X_test)
# accuracy = accuracy_score(y_test, y_pred)
# print("Model Accuracy:", accuracy)

def predict_crop(N, P, K, temperature, humidity, ph, rainfall):

    features = [[N, P, K, temperature, humidity, ph, rainfall]]

    prediction = model.predict(features)[0]

    return prediction