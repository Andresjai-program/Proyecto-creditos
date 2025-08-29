import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LogisticRegression
from sklearn.preprocessing import StandardScaler
from sklearn.metrics import accuracy_score, confusion_matrix, roc_auc_score
import joblib
import os

# ============================
# 1. Cargar dataset
# ============================
df = pd.read_csv("prestamos.csv")

print("Columnas disponibles en el dataset:")
print(df.columns)

print("\nPrimeras filas del dataset:")
print(df.head())

# ============================
# 2. Definir columna objetivo
# ============================
target_col = "loan_status"   # ✅ nombre correcto en tu CSV

X = df.drop(columns=[target_col])
y = df[target_col]

# Convertir variables categóricas a numéricas
X = pd.get_dummies(X, drop_first=True)

# Escalar variables numéricas
scaler = StandardScaler()
X_scaled = scaler.fit_transform(X)

# ============================
# 3. División train/test
# ============================
X_train, X_test, y_train, y_test = train_test_split(
    X_scaled, y, test_size=0.2, random_state=42
)

# ============================
# 4. Entrenamiento
# ============================
model = LogisticRegression(max_iter=1000)
model.fit(X_train, y_train)

# ============================
# 5. Evaluación
# ============================
y_pred = model.predict(X_test)
acc = accuracy_score(y_test, y_pred)
roc = roc_auc_score(y_test, model.predict_proba(X_test)[:, 1])
cm = confusion_matrix(y_test, y_pred)

print(f"\n✅ Accuracy: {acc:.4f}")
print(f"✅ ROC-AUC: {roc:.4f}")
print("Matriz de confusión:")
print(cm)

# ============================
# 6. Guardar modelo y scaler
# ============================
os.makedirs("model", exist_ok=True)
joblib.dump(model, "model/modelo.pkl")
joblib.dump(scaler, "model/scaler.pkl")
print("✅ Modelo y scaler guardados en /model/")

# ============================
# 7. Función de predicción
# ============================
def predecir_credito(nuevos_datos: dict):
    df_input = pd.DataFrame([nuevos_datos])
    df_input = pd.get_dummies(df_input)
    df_input = df_input.reindex(columns=X.columns, fill_value=0)
    datos_scaled = scaler.transform(df_input)
    pred = model.predict(datos_scaled)[0]
    return "Aprobado ✅" if pred == 1 else "Rechazado ❌"

# Ejemplo de uso
ejemplo = X.iloc[0].to_dict()
print("Ejemplo de predicción:", predecir_credito(ejemplo))

print(f"\n📊 Dataset original: {df.shape[0]} filas, {df.shape[1]} columnas")
print(f"📊 Dataset después de preprocesamiento: {X.shape[0]} filas, {X.shape[1]} columnas")
