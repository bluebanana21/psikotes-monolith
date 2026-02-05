# DeepFace Identity Validation - Complete Setup

## Files in This Directory

### Main Files
- **`deepface-server.py`** - The Flask API server for face recognition
- **`setup-deepface-venv.bat`** - One-time setup script (creates virtual environment)
- **`start-deepface-venv.bat`** - Daily starter script (runs the server)

### React Component
- **`frontend/src/pages/test/WebcamCapture.tsx`** - React component for face verification and analysis

### Documentation
- **`PYTHON_VERSION_FIX.md`** - Detailed guide for Python 3.14 compatibility issue
- **`QUICK_VERSION_FIX.md`** - Quick reference guide
- **`DEEPFACE_SETUP_GUIDE.md`** - Complete DeepFace setup guide
- **`DEEPFACE_IMPLEMENTATION_SUMMARY.md`** - Implementation overview
- **`FIX_EMPTY_RESPONSE.md`** - Guide for Docker ERR_EMPTY_RESPONSE fix

## Quick Start Guide

### Prerequisites
- Python 3.11 (NOT 3.14!) - Download from: https://www.python.org/downloads/release/python-3110/
- During installation, CHECK "Add Python 3.11 to PATH"

### First Time Setup (One Time Only)

```bash
# Navigate to project directory
cd C:\Users\maffa\PKL\psikotes-monolith

# Run setup script
setup-deepface-venv.bat
```

The setup script will:
1. Create a virtual environment with Python 3.11
2. Install all required packages (TensorFlow, DeepFace, Flask, etc.)
3. Start the server automatically

**Note:** First installation takes 5-10 minutes (downloading ~500MB)

### Daily Usage (Every Time After Setup)

```bash
start-deepface-venv.bat
```

That's it! The server will start on http://localhost:5005

## Verifying Setup

### 1. Check Server is Running
Open browser and go to: http://localhost:5005

You should see:
```json
{
  "message": "Welcome to DeepFace API!",
  "status": "running",
  "version": "1.0.0"
}
```

### 2. Check Health Endpoint
Go to: http://localhost:5005/health

Should return:
```json
{
  "status": "healthy",
  "service": "DeepFace API"
}
```

### 3. Test React Component
1. Start frontend: `npm run dev:frontend`
2. Navigate to WebcamCapture page
3. Allow webcam access
4. Try verification or analysis mode

## API Endpoints

### POST /verify
Verify if two faces belong to the same person

**Parameters:**
- `img1` - First image file
- `img2` - Second image file
- `model_name` - (optional) Face recognition model (default: Facenet512)
- `detector_backend` - (optional) Face detector (default: opencv)
- `distance_metric` - (optional) Distance metric (default: cosine)

**Response:**
```json
{
  "verified": true,
  "distance": 0.4234,
  "threshold": 0.4,
  "model": "Facenet512",
  "detector_backend": "opencv",
  "similarity_metric": "cosine"
}
```

### POST /analyze
Analyze facial attributes

**Parameters:**
- `img` - Image file
- `actions` - (optional) JSON array: ["age", "gender", "emotion", "race"]
- `detector_backend` - (optional) Face detector (default: opencv)

**Response:**
```json
[
  {
    "age": 25,
    "gender": {"Woman": 0.2, "Man": 99.8},
    "dominant_gender": "Man",
    "emotion": {
      "angry": 0.1,
      "disgust": 0.0,
      "fear": 0.2,
      "happy": 95.5,
      "sad": 0.5,
      "surprise": 1.2,
      "neutral": 2.5
    },
    "dominant_emotion": "happy",
    "race": {
      "asian": 10.5,
      "indian": 5.2,
      "black": 2.1,
      "white": 75.8,
      "middle_eastern": 4.2,
      "latino_hispanic": 2.2
    },
    "dominant_race": "white"
  }
]
```

### POST /represent
Get face embedding vector

**Parameters:**
- `img` - Image file
- `model_name` - (optional) Face recognition model
- `detector_backend` - (optional) Face detector

## Troubleshooting

### "Python 3.14 is too new" Error
**Solution:** Install Python 3.11 and run `setup-deepface-venv.bat`

### "Virtual environment not found"
**Solution:** Run `setup-deepface-venv.bat` first

### "Port 5005 already in use"
**Solution:**
```bash
# Find and kill the process
netstat -ano | findstr :5005
taskkill /PID <process_id> /F
```

### "No face detected"
**Solutions:**
- Ensure good lighting
- Face clearly visible
- Try different detector: 'mtcnn', 'retinaface', or 'mediapipe'

### Server is slow on first run
**Normal!** DeepFace downloads model weights on first use:
- First verification: Downloads ~100-500MB (2-10 minutes)
- Subsequent runs: Instant (models cached)

## Available Models

### Face Recognition Models
- **Facenet512** (default) - Most accurate, 99.65%
- **ArcFace** - 99.41% accuracy
- **Facenet** - 99.20% accuracy, faster
- **VGG-Face** - 98.95% accuracy
- **OpenFace** - 92.90% accuracy, fastest
- **DeepFace** - Facebook's model
- **DeepID** - Good balance
- **Dlib** - Classic approach
- **SFace** - Edge devices
- **GhostFaceNet** - Lightweight

### Face Detectors
- **opencv** (default) - Fast, good for clear images
- **retinaface** - Most accurate
- **mtcnn** - Good balance
- **ssd** - Fast
- **dlib** - Classic
- **mediapipe** - Google's detector
- **yolov8** - YOLO detection
- **yunet** - OpenCV neural network

## Project Structure

```
psikotes-monolith/
├── venv_deepface/              # Virtual environment (created by setup)
│   ├── Scripts/
│   │   ├── python.exe         # Python 3.11
│   │   └── activate.bat       # Activation script
│   └── Lib/
│       └── site-packages/     # Installed packages
├── deepface-server.py          # Flask API server
├── setup-deepface-venv.bat     # One-time setup
├── start-deepface-venv.bat     # Daily starter
└── frontend/
    └── src/
        └── pages/
            └── test/
                └── WebcamCapture.tsx  # React component
```

## Virtual Environment

The virtual environment (`venv_deepface/`) keeps Python 3.11 and all dependencies isolated from your system Python 3.14.

**Commands:**
```bash
# Activate manually (usually not needed)
venv_deepface\Scripts\activate.bat

# Deactivate
deactivate

# Delete and recreate
rmdir /s /q venv_deepface
setup-deepface-venv.bat
```

## Integration Example

```typescript
// In your React component
const verifyIdentity = async (capturedImage, referenceImage) => {
  const formData = new FormData();
  formData.append("img1", base64ToBlob(capturedImage), "captured.jpg");
  formData.append("img2", base64ToBlob(referenceImage), "reference.jpg");
  formData.append("model_name", "Facenet512");
  
  const response = await fetch("http://localhost:5005/verify", {
    method: "POST",
    body: formData,
  });
  
  const result = await response.json();
  
  if (result.verified) {
    console.log("✅ Identity verified!");
    // Allow quiz to proceed
  } else {
    console.log("❌ Verification failed!");
    // Block quiz
  }
};
```

## Production Considerations

For production deployment:
- [ ] Use HTTPS
- [ ] Add authentication to API endpoints
- [ ] Use gunicorn instead of Flask dev server
- [ ] Set up proper logging
- [ ] Implement rate limiting
- [ ] Store face embeddings in database
- [ ] Add monitoring and alerts
- [ ] Use environment variables for configuration
- [ ] Deploy behind nginx reverse proxy

## Support

If you encounter issues:
1. Check the server terminal for error messages
2. Check browser console (F12) for frontend errors
3. Read the documentation files in this directory
4. Ensure Python 3.11 is installed correctly
5. Verify virtual environment is activated

## Quick Commands Reference

```bash
# Setup (first time only)
setup-deepface-venv.bat

# Start server (daily use)
start-deepface-venv.bat

# Stop server
Press CTRL+C in the terminal

# Test server
curl http://localhost:5005

# Check health
curl http://localhost:5005/health
```

## License & Credits

- **DeepFace:** https://github.com/serengil/deepface
- **This Implementation:** Custom integration for psikotes-monolith

## Version History

- **v1.0.0** - Initial implementation with verification and analysis
- Python 3.11 compatibility fix
- Virtual environment setup

---

**Need help?** Check the documentation files or read the detailed guides!
