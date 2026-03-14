# Healthcare Platform AI/ML

Python-based AI and Machine Learning services for the Healthcare Platform.

## Features

### 🧠 Disease Prediction Models
- **Diabetes Prediction**: Risk assessment based on glucose, BMI, family history
- **Heart Disease Prediction**: Cardiovascular risk scoring
- **Hypertension Prediction**: Blood pressure risk analysis
- **Kidney Disease Prediction**: Renal function assessment
- **Stroke Risk Assessment**: Neurological risk scoring

### 🖼️ Medical Image Analysis
- X-ray analysis
- MRI scan interpretation
- CT scan analysis
- Anomaly detection with heatmaps
- Confidence scoring

### 🤖 NLP Medical Assistant
- Symptom analysis
- Disease matching
- Medical information retrieval
- Chatbot responses
- Health recommendations

## Architecture

### Models
- `DiseasePredictor`: ML models for disease risk assessment
- `MedicalImageAnalyzer`: Deep learning for medical imaging
- `MedicalNLPAssistant`: Natural language processing for medical queries

### API Endpoints

```
GET    /api/health                    - Health check
POST   /api/predict/disease           - General disease prediction
POST   /api/predict/diabetes          - Specific diabetes prediction
POST   /api/predict/heart-disease     - Heart disease prediction
POST   /api/predict/hypertension      - Hypertension prediction
POST   /api/analyze/image             - Medical image analysis
POST   /api/analyze/symptoms          - Symptom analysis
POST   /api/chat                      - Medical chatbot
GET    /api/medical-info/<topic>      - Medical information
```

## Technologies

- **Flask**: Web framework
- **TensorFlow**: Deep learning
- **Scikit-learn**: Machine learning
- **OpenCV**: Image processing
- **NLTK**: Natural language processing
- **NumPy/Pandas**: Data processing

## Installation

```bash
# Create virtual environment
python -m venv venv

# Activate virtual environment
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Run the service
python api/app.py
```

## Environment Variables

Create a `.env` file:

```env
PORT=5001
DEBUG=False
BACKEND_URL=http://localhost:5000
MODEL_PATH=./models
```

## Model Files

Place pre-trained models in `models/`:
- `diabetes_model.pkl`
- `heart_disease_model.pkl`
- `hypertension_model.pkl`
- `kidney_disease_model.pkl`
- `stroke_model.pkl`

## API Usage

### Disease Prediction

```bash
curl -X POST http://localhost:5001/api/predict/diabetes \
  -H "Content-Type: application/json" \
  -d '{
    "features": {
      "age": 45,
      "glucose": 120,
      "blood_pressure": 80,
      "bmi": 25.5,
      "family_history": 1
    }
  }'
```

### Medical Image Analysis

```bash
curl -X POST http://localhost:5001/api/analyze/image \
  -F "file=@xray.jpg"
```

### Symptom Analysis

```bash
curl -X POST http://localhost:5001/api/analyze/symptoms \
  -H "Content-Type: application/json" \
  -d '{
    "symptoms": ["fever", "cough", "fatigue"]
  }'
```

### Medical Chatbot

```bash
curl -X POST http://localhost:5001/api/chat \
  -H "Content-Type: application/json" \
  -d '{
    "query": "What are symptoms of diabetes?",
    "type": "general"
  }'
```

## Model Training

Models are pre-trained on medical datasets. To retrain:

```bash
python models/train_models.py
```

## Performance

- Disease prediction: < 500ms
- Image analysis: < 2s
- NLP responses: < 1s

## Data Privacy

- No data storage (except in backend)
- All processing is stateless
- GDPR/HIPAA compliant architecture

---

Built with ❤️ for healthcare
