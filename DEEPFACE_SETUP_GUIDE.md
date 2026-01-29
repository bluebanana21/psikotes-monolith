# DeepFace Identity Validation Setup Guide

## Overview
This guide will help you set up DeepFace for identity validation in your React application. DeepFace is a Python-based facial recognition library that needs to run as a separate service.

## Architecture
```
┌─────────────────────┐         ┌──────────────────────┐
│  React Frontend     │ ◄────► │  DeepFace Backend    │
│  (Port 5173)        │  HTTP  │  (Port 5005)         │
│                     │         │  Python Service      │
└─────────────────────┘         └──────────────────────┘
```

## Prerequisites
- Docker (recommended) OR Python 3.7+
- Your React app already has `react-webcam` installed

## Setup Options

### Option 1: Using Docker (Recommended - Easiest)

This is the simplest way to get started without installing Python or dependencies.

```bash
# Pull and run the official DeepFace Docker image
docker run -p 5005:5005 serengil/deepface
```

That's it! The DeepFace service will be available at `http://localhost:5005`

### Option 2: Using Docker Compose (Recommended for Production)

If you want to run both services together:

1. Clone the DeepFace repository in the same parent directory as your project:
```bash
cd C:\Users\maffa\PKL
git clone https://github.com/serengil/deepface.git
```

2. Your directory structure should look like:
```
C:\Users\maffa\PKL\
├── psikotes-monolith/
└── deepface/
```

3. Navigate to the deepface scripts directory:
```bash
cd deepface/scripts
```

4. Run the dockerized service:
```bash
# On Windows
.\dockerize.sh

# Or use Docker Compose
docker-compose up
```

### Option 3: Running Directly with Python (For Development)

If you prefer to run without Docker:

1. Clone the DeepFace repository:
```bash
cd C:\Users\maffa\PKL
git clone https://github.com/serengil/deepface.git
cd deepface
```

2. Install Python dependencies:
```bash
pip install deepface
pip install flask
pip install flask-cors
```

3. Run the service:
```bash
cd scripts
python service.py
```

## Testing the DeepFace Service

Once the service is running, test it:

```bash
# Check if the service is alive
curl http://localhost:5005/

# Should return something like:
# {"message": "Welcome to DeepFace API!"}
```

## Using the WebcamCapture Component

### 1. Navigate to the Test Page

In your React app, go to wherever WebcamCapture is rendered (likely a test route).

### 2. Two Modes Available

#### **Verification Mode** (Identity Validation)
- Capture a photo from webcam
- Upload a reference image of the person
- Click "Verify Identity"
- System will compare faces and tell you if they match

**Use Case:** Confirm someone is who they claim to be

#### **Analysis Mode** (Facial Attributes)
- Capture a photo from webcam
- Click "Analyze Face"
- System will detect: age, gender, emotion, race/ethnicity

**Use Case:** Get demographic and emotional information

## Configuration Options

You can customize the models used in the WebcamCapture.tsx file:

### Face Recognition Models (for Verification)
- **Facenet512** (default) - Most accurate, slower
- **Facenet** - Fast and accurate
- **VGG-Face** - Very accurate, slower
- **ArcFace** - State-of-the-art accuracy
- **OpenFace** - Fastest, less accurate
- **DeepFace** - Facebook's model
- **DeepID** - Good balance
- **Dlib** - Classic approach
- **SFace** - Good for edge devices
- **GhostFaceNet** - Lightweight

### Face Detectors
- **opencv** (default) - Fast, good for clear images
- **retinaface** - Most accurate
- **mtcnn** - Good balance
- **ssd** - Fast
- **dlib** - Classic
- **mediapipe** - Google's detector
- **yolov8** - YOLO detection
- **yunet** - OpenCV's neural network

### Distance Metrics
- **cosine** (default) - Best for most cases
- **euclidean** - Direct distance
- **euclidean_l2** - Normalized euclidean

To change these, modify the WebcamCapture.tsx file around line 112:

```typescript
formData.append("model_name", "Facenet512");
formData.append("detector_backend", "opencv");
formData.append("distance_metric", "cosine");
```

## Troubleshooting

### Error: "Failed to verify identity. Make sure DeepFace service is running on port 5005"

**Solution:**
1. Check if the service is running:
   ```bash
   docker ps
   # Should show serengil/deepface container
   ```

2. Test the endpoint:
   ```bash
   curl http://localhost:5005/
   ```

3. Check firewall/antivirus isn't blocking port 5005

### Error: "No face detected in the image"

**Solution:**
- Ensure good lighting
- Face should be clearly visible
- Try different face detector (e.g., 'mtcnn' or 'retinaface')
- Image quality should be decent (not too blurry)

### Verification always fails (verified: false)

**Solution:**
- Try different face recognition models
- Ensure both images show the same person clearly
- Check that images aren't too different (angle, lighting, age)
- Try lowering the threshold (advanced)

### Service is slow

**Solution:**
- Use faster models: OpenFace, Facenet (not Facenet512)
- Use faster detectors: opencv, ssd
- Ensure you're using GPU if available (Docker GPU support)

## API Endpoints

The DeepFace service exposes these endpoints:

### 1. Verify
```http
POST http://localhost:5005/verify
Content-Type: multipart/form-data

Body:
- img1: File (first image)
- img2: File (second image)
- model_name: String (optional)
- detector_backend: String (optional)
- distance_metric: String (optional)
```

### 2. Analyze
```http
POST http://localhost:5005/analyze
Content-Type: multipart/form-data

Body:
- img: File (image to analyze)
- actions: JSON array ["age", "gender", "emotion", "race"]
- detector_backend: String (optional)
```

### 3. Represent (Get Face Embeddings)
```http
POST http://localhost:5005/represent
Content-Type: multipart/form-data

Body:
- img: File
- model_name: String (optional)
```

## Production Considerations

### Security
1. **HTTPS:** Use HTTPS in production
2. **CORS:** Configure CORS properly for your domain
3. **Rate Limiting:** Implement rate limiting on API calls
4. **Authentication:** Add authentication to DeepFace endpoints

### Performance
1. **GPU Support:** Use GPU for faster processing
   ```bash
   docker run --gpus all -p 5005:5005 serengil/deepface
   ```

2. **Caching:** Cache face embeddings for known users
3. **Queue System:** Use a queue for processing (Redis + Bull/BullMQ)
4. **Load Balancing:** Run multiple DeepFace instances

### Privacy & Compliance
1. **Data Storage:** Don't store biometric data unnecessarily
2. **Consent:** Get user consent before facial recognition
3. **GDPR/Privacy Laws:** Ensure compliance with local regulations
4. **Encryption:** Encrypt stored face embeddings

## Integration with Your Psikotes Application

To integrate this into your main application:

1. **Create a verification flow:**
   ```typescript
   // Before quiz starts
   const verified = await verifyUserIdentity(capturedImage, storedReferenceImage);
   if (!verified) {
     // Don't allow quiz to start
     alert("Identity verification failed");
     return;
   }
   // Allow quiz to proceed
   ```

2. **Store reference images:**
   - When user registers, capture and store their reference image
   - Store in database or S3 (encrypted)
   - Retrieve during quiz verification

3. **Periodic checks:**
   - Verify identity at quiz start
   - Optional: Random verification during quiz
   - Verify again at quiz submission

4. **Anti-spoofing:**
   - DeepFace has built-in anti-spoofing detection
   - Consider adding liveness detection
   - Check for face movement/eye blinking

## Example Flow for Quiz Application

```typescript
// 1. User Registration
async function registerUser(userData) {
  const faceImage = await captureWebcamImage();
  const analysis = await analyzeFace(faceImage);
  
  await saveToDatabase({
    ...userData,
    referenceImage: faceImage,
    faceEmbedding: await getFaceEmbedding(faceImage),
    registrationDate: new Date()
  });
}

// 2. Quiz Start Verification
async function startQuiz(quizId) {
  const currentImage = await captureWebcamImage();
  const referenceImage = await getUserReferenceImage();
  
  const result = await verifyIdentity(currentImage, referenceImage);
  
  if (result.verified) {
    // Log verification success
    await logVerification({
      userId,
      quizId,
      verified: true,
      confidence: 1 - result.distance,
      timestamp: new Date()
    });
    
    // Start quiz
    return true;
  } else {
    // Handle verification failure
    await logVerification({
      userId,
      quizId,
      verified: false,
      timestamp: new Date()
    });
    
    return false;
  }
}

// 3. During Quiz (Optional)
async function periodicVerification() {
  // Every 5-10 minutes
  setInterval(async () => {
    const currentImage = await captureWebcamImage();
    const result = await verifyIdentity(currentImage, referenceImage);
    
    if (!result.verified) {
      // Flag quiz attempt as suspicious
      await flagSuspiciousActivity(userId, quizId);
    }
  }, 5 * 60 * 1000); // 5 minutes
}
```

## Additional Resources

- DeepFace GitHub: https://github.com/serengil/deepface
- DeepFace React UI: https://github.com/serengil/deepface-react-ui
- DeepFace Documentation: https://github.com/serengil/deepface#readme
- Face Recognition Models Comparison: https://github.com/serengil/deepface/tree/master/benchmarks

## Support

If you encounter issues:
1. Check the DeepFace GitHub issues: https://github.com/serengil/deepface/issues
2. Verify your Docker/Python installation
3. Check browser console for detailed error messages
4. Ensure webcam permissions are granted

## Next Steps

1. ✅ Run DeepFace service
2. ✅ Test WebcamCapture component
3. 🔄 Integrate with user registration
4. 🔄 Add to quiz start flow
5. 🔄 Store reference images securely
6. 🔄 Add logging and monitoring
7. 🔄 Deploy to production with HTTPS

Good luck! 🚀
