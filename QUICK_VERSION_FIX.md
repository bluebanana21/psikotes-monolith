# ⚡ QUICK FIX: Python 3.14 Too New

## The Problem
```
❌ Python 3.14 → TensorFlow doesn't support it yet
❌ Error: No module named 'imp'
```

## The Solution (2 Steps)

### Step 1: Install Python 3.11

1. Go to: https://www.python.org/downloads/release/python-3110/
2. Download: **"Windows installer (64-bit)"**
3. Run installer
4. ✅ **IMPORTANT:** Check "Add Python 3.11 to PATH"
5. Click "Install Now"

### Step 2: Run Setup Script

```bash
cd C:\Users\maffa\PKL\psikotes-monolith
setup-deepface-venv.bat
```

This creates a virtual environment with Python 3.11 and installs everything.

## Daily Usage (After Setup)

```bash
start-deepface-venv.bat
```

That's it!

## What's a Virtual Environment?

Think of it as a separate Python installation just for this project:

```
┌──────────────────────────┐
│ Your Computer            │
│                          │
│ System Python 3.14 ──┐   │
│ (too new)            │   │
│                      │   │
│  ┌───────────────────┼──┐│
│  │ Virtual Env       │  ││
│  │ Python 3.11 ◄────┘  ││
│  │ (just right!)       ││
│  │                     ││
│  │ DeepFace works ✅   ││
│  └─────────────────────┘│
└──────────────────────────┘
```

## Verify It's Working

After running `start-deepface-venv.bat`, you should see:

```
======================================================================
                    DeepFace API Server
======================================================================

  Server URL: http://localhost:5005
```

Then open browser: http://localhost:5005

Should show: `{"message": "Welcome to DeepFace API!", "status": "running"}`

## Why Not Just Downgrade System Python?

You could, but then:
- ❌ Other projects might break
- ❌ System apps might break
- ❌ Need to reinstall everything

Virtual environment is safer! ✅

## Files Created

- `setup-deepface-venv.bat` - Run once to setup
- `start-deepface-venv.bat` - Run daily to start server
- `venv_deepface/` - The virtual environment folder

## Troubleshooting One-Liners

**Can't find Python 3.11?**
```bash
# During setup, choose option 2 and specify:
C:\Python311\python.exe
```

**Setup fails?**
```bash
# Run as Administrator
# Right-click Command Prompt → Run as administrator
```

**Takes forever?**
```bash
# Normal! Downloads ~500MB of AI models
# Be patient for 5-10 minutes
```

## That's It!

1. Install Python 3.11
2. Run `setup-deepface-venv.bat`
3. Run `start-deepface-venv.bat` daily

Your face recognition system is ready! 🎉
