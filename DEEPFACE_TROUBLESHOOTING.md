# DeepFace Docker Troubleshooting & Fix

## Problem
The DeepFace Docker container runs but returns `ERR_EMPTY_RESPONSE` when accessing http://localhost:5005

## Root Cause
The default `serengil/deepface` Docker image may not expose the Flask API properly or needs additional configuration.

## Solution Options

### Option 1: Use the Correct Docker Command (RECOMMENDED)

The issue is likely that the container is running but the API server inside isn't starting properly. Try this:

```bash
# Stop and remove existing container
docker stop deepface
docker rm deepface

# Run with proper environment variables and configuration
docker run -d ^
  --name deepface ^
  -p 5005:5000 ^
  -e DEEPFACE_HOME=/root/.deepface ^
  serengil/deepface
```

**Note:** The internal port might be 5000, not 5005. Try mapping 5005:5000.

### Option 2: Run DeepFace with Python Directly (MOST RELIABLE)

This is more reliable than Docker for testing:

#### Step 1: Install Python Requirements
```bash
pip install deepface
pip install flask
pip install flask-cors
pip install tf-keras
```

#### Step 2: Create the API Server

Save this as `deepface-server.py` in your project root:

```python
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
        "status": "running"
    })

@app.route('/verify', methods=['POST'])
def verify():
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
        
        # Save files temporarily
        with tempfile.NamedTemporaryFile(delete=False, suffix='.jpg') as tmp1:
            img1.save(tmp1.name)
            img1_path = tmp1.name
        
        with tempfile.NamedTemporaryFile(delete=False, suffix='.jpg') as tmp2:
            img2.save(tmp2.name)
            img2_path = tmp2.name
        
        try:
            # Perform verification
            result = DeepFace.verify(
                img1_path=img1_path,
                img2_path=img2_path,
                model_name=model_name,
                detector_backend=detector_backend,
                distance_metric=distance_metric
            )
            
            return jsonify(result)
        
        finally:
            # Clean up temp files
            os.unlink(img1_path)
            os.unlink(img2_path)
    
    except Exception as e:
        print(f"Error in verify: {str(e)}")
        traceback.print_exc()
        return jsonify({"error": str(e)}), 500

@app.route('/analyze', methods=['POST'])
def analyze():
    try:
        # Get uploaded file
        img = request.files.get('img')
        
        if not img:
            return jsonify({"error": "img is required"}), 400
        
        # Get optional parameters
        actions_str = request.form.get('actions', '["age", "gender", "emotion", "race"]')
        detector_backend = request.form.get('detector_backend', 'opencv')
        
        # Parse actions
        import json
        actions = json.loads(actions_str)
        
        # Save file temporarily
        with tempfile.NamedTemporaryFile(delete=False, suffix='.jpg') as tmp:
            img.save(tmp.name)
            img_path = tmp.name
        
        try:
            # Perform analysis
            result = DeepFace.analyze(
                img_path=img_path,
                actions=actions,
                detector_backend=detector_backend
            )
            
            return jsonify(result)
        
        finally:
            # Clean up temp file
            os.unlink(img_path)
    
    except Exception as e:
        print(f"Error in analyze: {str(e)}")
        traceback.print_exc()
        return jsonify({"error": str(e)}), 500

@app.route('/represent', methods=['POST'])
def represent():
    try:
        # Get uploaded file
        img = request.files.get('img')
        
        if not img:
            return jsonify({"error": "img is required"}), 400
        
        # Get optional parameters
        model_name = request.form.get('model_name', 'Facenet512')
        detector_backend = request.form.get('detector_backend', 'opencv')
        
        # Save file temporarily
        with tempfile.NamedTemporaryFile(delete=False, suffix='.jpg') as tmp:
            img.save(tmp.name)
            img_path = tmp.name
        
        try:
            # Get face embedding
            embedding = DeepFace.represent(
                img_path=img_path,
                model_name=model_name,
                detector_backend=detector_backend
            )
            
            return jsonify(embedding)
        
        finally:
            # Clean up temp file
            os.unlink(img_path)
    
    except Exception as e:
        print(f"Error in represent: {str(e)}")
        traceback.print_exc()
        return jsonify({"error": str(e)}), 500

if __name__ == '__main__':
    print("=" * 60)
    print("DeepFace API Server Starting...")
    print("=" * 60)
    print("Server will be available at: http://localhost:5005")
    print("Press CTRL+C to stop the server")
    print("=" * 60)
    app.run(host='0.0.0.0', port=5005, debug=True)
```

#### Step 3: Run the Server
```bash
python deepface-server.py
```

You should see:
```
============================================================
DeepFace API Server Starting...
============================================================
Server will be available at: http://localhost:5005
Press CTRL+C to stop the server
============================================================
 * Running on http://0.0.0.0:5005
```

### Option 3: Fix Docker Configuration

If you want to stick with Docker, try this Dockerfile approach:

Create a file called `Dockerfile.deepface`:

```dockerfile
FROM python:3.9-slim

WORKDIR /app

# Install system dependencies
RUN apt-get update && apt-get install -y \\
    libgl1-mesa-glx \\
    libglib2.0-0 \\
    && rm -rf /var/lib/apt/lists/*

# Install Python packages
RUN pip install --no-cache-dir \\
    deepface \\
    flask \\
    flask-cors \\
    tf-keras \\
    opencv-python-headless

# Copy the server script
COPY deepface-server.py /app/

# Expose port
EXPOSE 5005

# Run the server
CMD ["python", "deepface-server.py"]
```

Then build and run:

```bash
# Build the image
docker build -f Dockerfile.deepface -t my-deepface .

# Run the container
docker run -d --name deepface -p 5005:5005 my-deepface

# View logs
docker logs -f deepface
```

## Testing the Fix

Once you have the server running (using any of the options above), test it:

### Test 1: Check if server is responding
Open browser and go to: http://localhost:5005

You should see:
```json
{
  "message": "Welcome to DeepFace API!",
  "status": "running"
}
```

### Test 2: Command line test
```bash
curl http://localhost:5005/
```

Should return the JSON above.

### Test 3: Test with your React app
If the above works, your React app should now work!

## Common Issues and Solutions

### Issue 1: Port Already in Use
```bash
# Find what's using port 5005
netstat -ano | findstr :5005

# Kill the process (Windows)
taskkill /PID <process_id> /F

# Or use a different port
python deepface-server.py --port 5006
```

Then update your WebcamCapture.tsx:
```typescript
const DEEPFACE_API_URL = "http://localhost:5006";
```

### Issue 2: CORS Errors
Make sure Flask-CORS is installed:
```bash
pip install flask-cors
```

And enabled in the server:
```python
from flask_cors import CORS
CORS(app)  # This line is important!
```

### Issue 3: Module Not Found
```bash
# Install all required packages
pip install deepface flask flask-cors tf-keras opencv-python-headless
```

### Issue 4: TensorFlow/Keras Issues
```bash
# Uninstall old versions
pip uninstall tensorflow keras

# Install tf-keras (newer unified package)
pip install tf-keras
```

### Issue 5: First Run is Slow
The first time you run verification or analysis, DeepFace will download model weights (can be 100MB+). This is normal. Subsequent runs will be faster.

## Verification

After fixing, you should be able to:

1. ✅ Access http://localhost:5005 and see the welcome message
2. ✅ Capture photo in your React app
3. ✅ Upload reference image
4. ✅ Click "Verify Identity" without errors
5. ✅ See verification results

## Next Steps

1. Run the server using Option 2 (Python directly) - this is the most reliable
2. Test in browser: http://localhost:5005
3. Test with your React app
4. Once working, you can dockerize it properly using Option 3

## Quick Start Command

The fastest way to get started:

```bash
# Install dependencies
pip install deepface flask flask-cors tf-keras opencv-python-headless

# Create the server file (copy the Python code above to deepface-server.py)

# Run the server
python deepface-server.py
```

That's it! The server will be at http://localhost:5005
