import re
from typing import List, Dict

class MedicalNLPAssistant:
    """NLP-based Medical Assistant"""
    
    def __init__(self):
        self.symptom_database = {
            'fever': ['high temperature', 'chills', 'sweat'],
            'cough': ['throat irritation', 'wheezing', 'chest pain'],
            'headache': ['migraine', 'tension', 'vertigo'],
            'fatigue': ['weakness', 'lethargy', 'exhaustion'],
            'dizziness': ['vertigo', 'imbalance', 'lightheadedness'],
        }
        
        self.disease_symptoms = {
            'diabetes': ['excessive thirst', 'frequent urination', 'fatigue', 'blurred vision'],
            'hypertension': ['headache', 'dizziness', 'chest pain'],
            'covid-19': ['cough', 'fever', 'loss of smell', 'difficulty breathing'],
            'flu': ['fever', 'cough', 'body aches', 'fatigue'],
            'heart_disease': ['chest pain', 'shortness of breath', 'fatigue'],
        }
    
    def analyze_symptoms(self, symptoms: List[str]) -> Dict:
        """Analyze provided symptoms"""
        symptom_list = [s.lower().strip() for s in symptoms]
        
        # Match symptoms to disease
        disease_scores = {}
        for disease, disease_symptoms in self.disease_symptoms.items():
            matching_symptoms = sum(1 for sym in symptom_list if any(s in sym for s in disease_symptoms))
            if matching_symptoms > 0:
                score = (matching_symptoms / len(disease_symptoms)) * 100
                disease_scores[disease] = score
        
        # Get top matches
        top_diseases = sorted(disease_scores.items(), key=lambda x: x[1], reverse=True)[:3]
        
        return {
            'symptoms': symptom_list,
            'possibleConditions': [{'disease': d[0], 'probability': d[1]} for d in top_diseases],
            'advice': 'Please consult with a healthcare professional for proper diagnosis.',
            'disclaimer': 'This is not a medical diagnosis. Always consult a qualified healthcare provider.',
        }
    
    def generate_response(self, query: str) -> str:
        """Generate response for medical query"""
        query_lower = query.lower()
        
        # Medical information responses
        responses = {
            'diabetes': 'Diabetes is a chronic condition affecting blood sugar levels. Key management includes diet, exercise, and medication.',
            'hypertension': 'Hypertension (high blood pressure) is a major risk factor for heart disease. Regular monitoring and lifestyle changes are important.',
            'heart disease': 'Heart disease encompasses various conditions affecting the cardiovascular system. Consult a cardiologist for proper evaluation.',
            'covid-19': 'COVID-19 is a viral infection. Key symptoms include fever, cough, and loss of taste/smell.',
            'mental health': 'Mental health is as important as physical health. Seek professional help if experiencing anxiety, depression, or stress.',
            'exercise': 'Regular exercise (150 minutes per week) improves overall health and reduces disease risk.',
            'nutrition': 'A balanced diet rich in fruits, vegetables, whole grains, and lean proteins is essential for good health.',
        }
        
        for keyword, response in responses.items():
            if keyword in query_lower:
                return response
        
        return 'I can help with medical information. Please ask me about symptoms, diseases, medications, or health topics.'
    
    def get_medical_information(self, topic: str) -> Dict:
        """Get medical information on a topic"""
        information = {
            'diabetes': {
                'description': 'A metabolic disorder characterized by high blood sugar levels',
                'types': ['Type 1', 'Type 2', 'Gestational'],
                'symptoms': ['Excessive thirst', 'Frequent urination', 'Fatigue', 'Blurred vision'],
                'treatment': ['Insulin therapy', 'Oral medications', 'Diet control', 'Exercise'],
            },
            'hypertension': {
                'description': 'High blood pressure, major risk factor for cardiovascular disease',
                'types': ['Primary', 'Secondary'],
                'symptoms': ['Often asymptomatic', 'Headaches', 'Shortness of breath'],
                'treatment': ['Medications', 'Diet modification', 'Stress management', 'Exercise'],
            },
            'heart_disease': {
                'description': 'Various conditions affecting the heart and blood vessels',
                'types': ['Coronary artery disease', 'Heart failure', 'Arrhythmia'],
                'symptoms': ['Chest pain', 'Shortness of breath', 'Fatigue'],
                'treatment': ['Medications', 'Surgery', 'Lifestyle changes', 'Rehabilitation'],
            },
        }
        
        return information.get(topic.lower(), {
            'description': 'Information not available. Please consult a healthcare professional.',
        })


medical_nlp_assistant = MedicalNLPAssistant()
