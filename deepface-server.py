from flask import Flask, request, jsonify
from flask_cors import CORS
from deepface import DeepFace
import os
import tempfile
import traceback

app = Flask(__name__)
CORS(app)  # Enable CORS for all routes

@app.route('/', methods=['GET'])
def home():
    return jsonify({
        "message": "Welcome to DeepFace API!",
        "status": "running",
        "version": "1.0.0"
    })

@app.route('/verify', methods=['POST'])
def verify():
    """
    Verify if two faces belong to the same person
    
    Parameters:
    - img1: First image file
    - img2: Second image file
    - model_name: Face recognition model (default: Facenet512)
    - detector_backend: Face detector (default: opencv)
    - distance_metric: Distance metric (default: cosine)
    """
    try:
        # Get uploaded files
        img1 = request.files.get('img1')
        img2 = request.files.get('img2')
        
        if not img1 or not img2:
            return jsonify({"error": "Both img1 and img2 are required"}), 400
        
        # Get optional parameters
        model_name = request.form.get('model_name', 'Facenet512')
        detector_backend = request.form.get('detector_backend', 'opencv')
        distance_metric = request.form.get('distance_metric', 'cosine')
        
        print(f"Verification request:")
        print(f"  Model: {model_name}")
        print(f"  Detector: {detector_backend}")
        print(f"  Metric: {distance_metric}")
        
        # Save files temporarily
        with tempfile.NamedTemporaryFile(delete=False, suffix='.jpg') as tmp1:
            img1.save(tmp1.name)
            img1_path = tmp1.name
        
        with tempfile.NamedTemporaryFile(delete=False, suffix='.jpg') as tmp2:
            img2.save(tmp2.name)
            img2_path = tmp2.name
        
        try:
            # Perform verification
            print("Running DeepFace.verify...")
            result = DeepFace.verify(
                img1_path=img1_path,
                img2_path=img2_path,
                model_name=model_name,
                detector_backend=detector_backend,
                distance_metric=distance_metric
            )
            
            print(f"Verification result: {result['verified']}")
            return jsonify(result)
        
        finally:
            # Clean up temp files
            try:
                os.unlink(img1_path)
                os.unlink(img2_path)
            except:
                pass
    
    except Exception as e:
        print(f"Error in verify: {str(e)}")
        traceback.print_exc()
        return jsonify({"error": str(e)}), 500

@app.route('/analyze', methods=['POST'])
def analyze():
    """
    Analyze facial attributes (age, gender, emotion, race)
    
    Parameters:
    - img: Image file
    - actions: JSON array of actions (default: ["age", "gender", "emotion", "race"])
    - detector_backend: Face detector (default: opencv)
    """
    try:
        # Get uploaded file
        img = request.files.get('img')
        
        if not img:
            return jsonify({"error": "img is required"}), 400
        
        # Get optional parameters
        actions_str = request.form.get('actions', '["age", "gender", "emotion", "race"]')
        detector_backend = request.form.get('detector_backend', 'opencv')
        
        print(f"Analysis request:")
        print(f"  Actions: {actions_str}")
        print(f"  Detector: {detector_backend}")
        
        # Parse actions
        import json
        actions = json.loads(actions_str)
        
        # Save file temporarily
        with tempfile.NamedTemporaryFile(delete=False, suffix='.jpg') as tmp:
            img.save(tmp.name)
            img_path = tmp.name
        
        try:
            # Perform analysis
            print("Running DeepFace.analyze...")
            result = DeepFace.analyze(
                img_path=img_path,
                actions=actions,
                detector_backend=detector_backend,
                enforce_detection=True
            )
            
            print(f"Analysis complete")
            return jsonify(result)
        
        finally:
            # Clean up temp file
            try:
                os.unlink(img_path)
            except:
                pass
    
    except Exception as e:
        print(f"Error in analyze: {str(e)}")
        traceback.print_exc()
        return jsonify({"error": str(e)}), 500

@app.route('/represent', methods=['POST'])
def represent():
    """
    Get face embedding/representation
    
    Parameters:
    - img: Image file
    - model_name: Face recognition model (default: Facenet512)
    - detector_backend: Face detector (default: opencv)
    """
    try:
        # Get uploaded file
        img = request.files.get('img')
        
        if not img:
            return jsonify({"error": "img is required"}), 400
        
        # Get optional parameters
        model_name = request.form.get('model_name', 'Facenet512')
        detector_backend = request.form.get('detector_backend', 'opencv')
        
        print(f"Represent request:")
        print(f"  Model: {model_name}")
        print(f"  Detector: {detector_backend}")
        
        # Save file temporarily
        with tempfile.NamedTemporaryFile(delete=False, suffix='.jpg') as tmp:
            img.save(tmp.name)
            img_path = tmp.name
        
        try:
            # Get face embedding
            print("Running DeepFace.represent...")
            embedding = DeepFace.represent(
                img_path=img_path,
                model_name=model_name,
                detector_backend=detector_backend
            )
            
            print(f"Embedding generated")
            return jsonify(embedding)
        
        finally:
            # Clean up temp file
            try:
                os.unlink(img_path)
            except:
                pass
    
    except Exception as e:
        print(f"Error in represent: {str(e)}")
        traceback.print_exc()
        return jsonify({"error": str(e)}), 500

@app.route('/health', methods=['GET'])
def health():
    """Health check endpoint"""
    return jsonify({
        "status": "healthy",
        "service": "DeepFace API"
    })

if __name__ == '__main__':
    print("=" * 70)
    print(" " * 20 + "DeepFace API Server")
    print("=" * 70)
    print()
    print("  Server URL: http://localhost:5005")
    print("  Health check: http://localhost:5005/health")
    print()
    print("  Available endpoints:")
    print("    POST /verify   - Verify if two faces match")
    print("    POST /analyze  - Analyze facial attributes")
    print("    POST /represent - Get face embedding")
    print()
    print("  Press CTRL+C to stop the server")
    print()
    print("=" * 70)
    print()
    
    # Run the Flask app
    app.run(host='0.0.0.0', port=5005, debug=True, threaded=True)
