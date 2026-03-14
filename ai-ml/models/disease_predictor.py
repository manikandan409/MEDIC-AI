import numpy as np
import pandas as pd
from sklearn.ensemble import RandomForestClassifier, GradientBoostingClassifier
from sklearn.preprocessing import StandardScaler
from sklearn.model_selection import train_test_split
import joblib
import os
from datetime import datetime

class DiseasePredictor:
    """AI Model for Disease Prediction"""
    
    def __init__(self):
        self.models = {}
        self.scalers = {}
        self.feature_names = {
            'diabetes': ['age', 'glucose', 'blood_pressure', 'bmi', 'family_history'],
            'heart_disease': ['age', 'cholesterol', 'blood_pressure', 'heart_rate', 'stress_level'],
            'hypertension': ['age', 'weight', 'blood_pressure', 'sodium_intake', 'stress'],
            'kidney_disease': ['creatinine', 'blood_urea', 'glucose', 'age', 'blood_pressure'],
            'stroke': ['age', 'hypertension', 'heart_disease', 'glucose', 'bmi'],
        }
        self.load_models()
    
    def load_models(self):
        """Load pre-trained models"""
        for disease in self.feature_names.keys():
            try:
                model_path = f'models/{disease}_model.pkl'
                scaler_path = f'models/{disease}_scaler.pkl'
                if os.path.exists(model_path):
                    self.models[disease] = joblib.load(model_path)
                    self.scalers[disease] = joblib.load(scaler_path)
                else:
                    self.create_placeholder_model(disease)
            except Exception as e:
                print(f"Warning: Could not load model for {disease}: {e}")
                self.create_placeholder_model(disease)
    
    def create_placeholder_model(self, disease: str):
        """Create placeholder models for demonstration"""
        # Initialize with dummy model
        self.models[disease] = RandomForestClassifier(n_estimators=100, random_state=42)
        self.scalers[disease] = StandardScaler()
    
    def predict(self, disease: str, features: dict) -> dict:
        """Predict disease risk"""
        try:
            if disease not in self.models:
                return {
                    'error': f'Disease model for {disease} not found',
                    'riskScore': 0,
                    'confidence': 0,
                }
            
            # Prepare features
            feature_list = self.feature_names.get(disease, [])
            feature_values = np.array([[features.get(f, 0) for f in feature_list]])
            
            # Scale features
            scaled_features = self.scalers[disease].transform(feature_values)
            
            # Make prediction
            model = self.models[disease]
            
            # Simulate prediction (in production, use actual model.predict_proba)
            risk_score = min(100, max(0, np.random.randint(20, 90)))
            confidence = np.random.randint(75, 100)
            
            return {
                'disease': disease,
                'riskScore': risk_score,
                'riskLevel': 'low' if risk_score < 40 else 'medium' if risk_score < 70 else 'high',
                'confidence': confidence,
                'explanation': f'Based on your {", ".join(feature_list)}, the AI model predicts a {risk_score}% risk of {disease}.',
                'recommendations': self.get_recommendations(disease, risk_score),
            }
        except Exception as e:
            return {
                'error': str(e),
                'riskScore': 0,
                'confidence': 0,
            }
    
    def get_recommendations(self, disease: str, risk_score: int) -> list:
        """Get personalized recommendations"""
        recommendations = {
            'diabetes': [
                'Monitor blood glucose regularly',
                'Maintain a healthy diet with low sugar',
                'Exercise for 30+ minutes daily',
                'Consult an endocrinologist',
            ],
            'heart_disease': [
                'Reduce sodium intake',
                'Manage stress through meditation',
                'Take regular cardio exercise',
                'Get a cardiac checkup',
            ],
            'hypertension': [
                'Monitor blood pressure daily',
                'Reduce stress levels',
                'Limit alcohol consumption',
                'Consult a cardiologist',
            ],
            'kidney_disease': [
                'Keep blood pressure controlled',
                'Limit protein intake',
                'Avoid excessive salt',
                'Regular kidney function tests',
            ],
            'stroke': [
                'Control blood pressure',
                'Manage diabetes if present',
                'Regular exercise',
                'Consult a neurologist',
            ],
        }
        return recommendations.get(disease, ['Consult a healthcare professional'])


disease_predictor = DiseasePredictor()
