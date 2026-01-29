# 🚨 PYTHON 3.14 COMPATIBILITY FIX

## The Problem

```
❌ Python 3.14.2 is TOO NEW for TensorFlow/DeepFace
❌ Error: ModuleNotFoundError: No module named 'imp'
```

**Why?** The `imp` module was removed in Python 3.12+, and TensorFlow doesn't support Python 3.14 yet.

## The Solution: Use Python 3.11 with Virtual Environment

### Option 1: Automated Setup (RECOMMENDED)

Just run this script:
```bash
setup-deepface-venv.bat
```

This will:
1. Guide you to install Python 3.11 (if needed)
2. Create a virtual environment
3. Install all dependencies
4. Start the server

### Option 2: Manual Setup

#### Step 1: Install Python 3.11

1. Download Python 3.11 from: https://www.python.org/downloads/release/python-3110/
2. Download: **"Windows installer (64-bit)"**
3. During installation:
   - ✅ CHECK "Add Python 3.11 to PATH"
   - Click "Install Now"
4. After installation, verify:
   ```bash
   python --version
   # Should show: Python 3.11.x
   ```

#### Step 2: Create Virtual Environment

```bash
cd C:\Users\maffa\PKL\psikotes-monolith

# Create virtual environment
python -m venv venv_deepface

# Activate it
venv_deepface\Scripts\activate.bat
```

#### Step 3: Install Dependencies

```bash
# Make sure you're in the virtual environment (you should see (venv_deepface) in prompt)

# Upgrade pip
python -m pip install --upgrade pip

# Install packages
pip install flask flask-cors
pip install opencv-python-headless
pip install tensorflow
pip install deepface
pip install pillow numpy pandas
```

#### Step 4: Start Server

```bash
python deepface-server.py
```

## Quick Start After Setup

Once you've done the setup above (only needed once), to start the server in the future:

```bash
start-deepface-venv.bat
```

## Why Virtual Environment?

A virtual environment:
- ✅ Isolates Python 3.11 from your system Python 3.14
- ✅ Avoids conflicts between different Python versions
- ✅ Keeps project dependencies separate
- ✅ Makes it easy to reproduce the setup

## How It Works

```
Your System                Virtual Environment
┌─────────────────┐       ┌──────────────────────┐
│ Python 3.14.2   │       │ Python 3.11.x        │
│ (System)        │       │ (Isolated)           │
│                 │       │                      │
│ ❌ Too new for  │       │ ✅ Works with        │
│    TensorFlow   │       │    TensorFlow        │
└─────────────────┘       │                      │
                          │ Dependencies:         │
                          │ - deepface           │
                          │ - tensorflow         │
                          │ - flask              │
                          │ - opencv             │
                          └──────────────────────┘
```

## File Structure

After setup, your directory will look like:

```
psikotes-monolith/
├── venv_deepface/              ← Virtual environment folder
│   ├── Scripts/
│   │   ├── python.exe         ← Python 3.11
│   │   └── activate.bat       ← Activation script
│   └── Lib/
│       └── site-packages/     ← Installed packages
├── deepface-server.py          ← The server
├── setup-deepface-venv.bat     ← One-time setup
└── start-deepface-venv.bat     ← Daily starter
```

## Supported Python Versions for DeepFace

| Python Version | TensorFlow | DeepFace | Status |
|----------------|------------|----------|--------|
| 3.14.x | ❌ No | ❌ No | Too new |
| 3.13.x | ❌ No | ❌ No | Too new |
| 3.12.x | ❌ No | ❌ No | Too new |
| **3.11.x** | ✅ Yes | ✅ Yes | **RECOMMENDED** |
| 3.10.x | ✅ Yes | ✅ Yes | Good |
| 3.9.x | ✅ Yes | ✅ Yes | Good |
| 3.8.x | ⚠️ Deprecated | ⚠️ Old | Not recommended |

## Troubleshooting

### "Python was not found"

**Solution:** Install Python 3.11 and make sure to check "Add Python to PATH"

### "No module named 'venv'"

**Solution:** 
```bash
# venv should be included with Python 3.11
# If not, reinstall Python 3.11 and check "pip" during installation
```

### Virtual environment activation shows nothing

**Solution:**
```bash
# Your prompt should change to show (venv_deepface)
# If not, try:
venv_deepface\Scripts\activate.bat

# Or use full path:
C:\Users\maffa\PKL\psikotes-monolith\venv_deepface\Scripts\activate.bat
```

### Packages install but server still fails

**Solution:**
```bash
# Make sure you activated the venv first!
venv_deepface\Scripts\activate.bat

# Then verify Python version
python --version
# Should show 3.11.x, NOT 3.14.x

# If it shows 3.14, you're not in the venv
```

### "Permission denied" when creating venv

**Solution:**
```bash
# Run Command Prompt as Administrator
# Right-click Command Prompt → "Run as administrator"
```

### Installation is very slow

**Solution:**
```bash
# This is normal! Installing TensorFlow and its dependencies takes 5-10 minutes
# Be patient, it's downloading ~500MB of packages
```

## After Setup Works

Once you have the server running:

1. **Test it:** http://localhost:5005
2. **Expected output:**
   ```json
   {
     "message": "Welcome to DeepFace API!",
     "status": "running",
     "version": "1.0.0"
   }
   ```
3. **Use your React app!**

## Daily Usage

Every time you want to use DeepFace:

```bash
# Just run this:
start-deepface-venv.bat

# That's it! No need to run setup again
```

## Alternative: Using Docker (If You Want)

If you don't want to deal with Python versions, you can still use Docker, but with this fix:

```bash
# Use the official Docker image but with correct port mapping
docker run -d --name deepface -p 5005:5000 serengil/deepface
```

Note the port mapping: `5005:5000` (not `5005:5005`)

But honestly, the Python venv approach is more reliable for development.

## Summary

**What went wrong:**
- Python 3.14 is too new
- TensorFlow doesn't support it yet
- The `imp` module was removed

**The fix:**
1. Install Python 3.11
2. Create virtual environment
3. Install dependencies in the venv
4. Run server from the venv

**Files to use:**
- **First time:** `setup-deepface-venv.bat`
- **Every other time:** `start-deepface-venv.bat`

## Quick Commands

```bash
# First time setup
setup-deepface-venv.bat

# Start server (after setup)
start-deepface-venv.bat

# Stop server
# Press CTRL+C in the terminal

# Delete venv (if you want to start over)
rmdir /s /q venv_deepface
```

## Need Help?

If setup still fails:
1. Make sure Python 3.11 is installed
2. Run Command Prompt as Administrator
3. Check antivirus isn't blocking the installation
4. Make sure you have stable internet (downloads ~500MB)
5. Try manual setup steps above

Good luck! 🚀
