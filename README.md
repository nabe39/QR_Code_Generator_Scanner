# QR Code Generator & Scanner

A simple web application for generating and scanning QR codes, built using HTML, CSS, and JavaScript.

## Features

- **Generate QR codes** from text/URL
- **Scan QR codes** using device camera
- **Upload image scanning** - scan QR codes from uploaded images
- **Real-time generation** - QR codes generate as you type
- **Download QR codes** as PNG files
- **Copy scan results** to clipboard
- **Responsive design** for desktop and mobile
- **PWA support** - works offline and installable

## Technologies

- HTML5, CSS3, JavaScript ES6+
- [QRious](https://github.com/neocotic/qrious) for QR code generation
- [jsQR](https://github.com/cozmo/jsQR) for QR code scanning
- Service Worker for offline support
- Camera API for live scanning
- File API for image upload scanning

## Setup

1. Clone or download the project files
2. Start a local server:

```bash
# Using Python
python -m http.server 8000

# Using Node.js
npx http-server

# Using PHP
php -S localhost:8000
```

3. Open browser and go to `http://localhost:8000`

## Usage

### Generate QR Code

1. Click "Generate QR" tab
2. Enter your text or URL in the textarea
3. QR code generates automatically as you type
4. Click "Download QR Code" to save as PNG

### Scan QR Code

1. Click "Scan QR" tab
2. **Camera scanning:**
   - Click "Start Camera"
   - Point camera at QR code
   - Result appears automatically
3. **Image upload scanning:**
   - Click "Choose File" to upload QR image
   - Image preview shows and scans automatically
4. Click "Copy Result" to copy to clipboard

## File Structure

```
qr-code-app/
├── index.html          # Main HTML file
├── style.css           # Styling and responsive design
├── script.js           # Application logic
├── sw.js              # Service Worker for PWA
├── manifest.json      # PWA manifest
└── README.md          # This file
```
