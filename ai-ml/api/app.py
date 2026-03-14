from flask import Flask, request, jsonify
from flask_cors import CORS
import os
from dotenv import load_dotenv
from models.disease_predictor import disease_predictor
from models.image_analyzer import medical_image_analyzer
from models.nlp_assistant import medical_nlp_assistant

load_dotenv()

app = Flask(__name__)
CORS(app)

@app.route('/api/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({
        'status': 'ok',
        'service': 'AI/ML Service',
        'message': 'Healthcare AI/ML Service is running',
    }), 200

@app.route('/api/predict/disease', methods=['POST'])
def predict_disease():
    """Predict disease risk based on symptoms"""
    try:
        data = request.get_json()
        disease = data.get('disease', '').lower()
        features = data.get('features', {})
        
        if not disease:
            return jsonify({'error': 'Disease type not provided'}), 400
        
        result = disease_predictor.predict(disease, features)
        return jsonify(result), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/analyze/image', methods=['POST'])
def analyze_image():
    """Analyze medical image"""
    try:
        if 'file' not in request.files:
            return jsonify({'error': 'No image provided'}), 400
        
        file = request.files['file']
        
        if file.filename == '':
            return jsonify({'error': 'No file selected'}), 400
        
        # Read file
        image_data = file.read()
        
        # Analyze image
        result = medical_image_analyzer.analyze_image(image_data)
        
        return jsonify(result), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/analyze/symptoms', methods=['POST'])
def analyze_symptoms():
    """Analyze symptoms and predict possible conditions"""
    try:
        data = request.get_json()
        symptoms = data.get('symptoms', [])
        
        if not symptoms:
            return jsonify({'error': 'No symptoms provided'}), 400
        
        result = medical_nlp_assistant.analyze_symptoms(symptoms)
        return jsonify(result), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/chat', methods=['POST'])
def chat():
    """Chat with medical AI assistant"""
    try:
        data = request.get_json()
        query = data.get('query', '')
        message_type = data.get('type', 'general')  # general, symptom, medication, etc.
        
        if not query:
            return jsonify({'error': 'No query provided'}), 400
        
        if message_type == 'symptom':
            # Parse symptoms from query
            symptoms = query.lower().split(',')
            result = medical_nlp_assistant.analyze_symptoms(symptoms)
        else:
            # General medical information
            response = medical_nlp_assistant.generate_response(query)
            result = {
                'query': query,
                'response': response,
                'messageType': 'general',
            }
        
        return jsonify(result), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/medical-info/<topic>', methods=['GET'])
def get_medical_info(topic):
    """Get medical information on a topic"""
    try:
        info = medical_nlp_assistant.get_medical_information(topic)
        return jsonify({
            'topic': topic,
            'information': info,
        }), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/predict/diabetes', methods=['POST'])
def predict_diabetes():
    """Specific endpoint for diabetes prediction"""
    try:
        data = request.get_json()
        features = data.get('features', {})
        
        result = disease_predictor.predict('diabetes', features)
        return jsonify(result), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/predict/heart-disease', methods=['POST'])
def predict_heart_disease():
    """Specific endpoint for heart disease prediction"""
    try:
        data = request.get_json()
        features = data.get('features', {})
        
        result = disease_predictor.predict('heart_disease', features)
        return jsonify(result), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/predict/hypertension', methods=['POST'])
def predict_hypertension():
    """Specific endpoint for hypertension prediction"""
    try:
        data = request.get_json()
        features = data.get('features', {})
        
        result = disease_predictor.predict('hypertension', features)
        return jsonify(result), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.errorhandler(404)
def not_found(error):
    return jsonify({'error': 'Endpoint not found'}), 404

@app.errorhandler(500)
def internal_error(error):
    return jsonify({'error': 'Internal server error'}), 500

if __name__ == '__main__':
    port = int(os.getenv('PORT', 5001))
    debug = os.getenv('DEBUG', 'False') == 'True'
    app.run(host='0.0.0.0', port=port, debug=debug)
