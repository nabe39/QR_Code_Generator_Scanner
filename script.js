// Simple QR Code Generator & Scanner
class QRApp {
  constructor() {
    this.camera = null;
    this.isScanning = false;
    this.currentResult = "";
    this.init();
  }

  init() {
    this.setupEventListeners();
  }

  setupEventListeners() {
    // Tab switching
    document.querySelectorAll(".tab-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        this.switchTab(e.target.dataset.tab);
      });
    });

    // Generate QR Code
    document.getElementById("generate-btn").addEventListener("click", () => {
      this.generateQRCode();
    });

    // Download QR Code
    document.getElementById("download-btn").addEventListener("click", () => {
      this.downloadQRCode();
    });

    // Camera controls
    document
      .getElementById("start-camera-btn")
      .addEventListener("click", () => {
        this.startCamera();
      });

    document.getElementById("stop-camera-btn").addEventListener("click", () => {
      this.stopCamera();
    });

    // Image upload
    document.getElementById("image-upload").addEventListener("change", (e) => {
      this.handleImageUpload(e);
    });

    // Copy result
    document.getElementById("copy-btn").addEventListener("click", () => {
      this.copyResult();
    });

    // Real-time QR generation
    document.getElementById("text-input").addEventListener("input", () => {
      const text = document.getElementById("text-input").value.trim();
      if (text) {
        this.generateQRCode();
      }
    });
  }

  switchTab(tabName) {
    // Update tab buttons
    document.querySelectorAll(".tab-btn").forEach((btn) => {
      btn.classList.remove("active");
    });
    document.querySelector(`[data-tab="${tabName}"]`).classList.add("active");

    // Update tab content
    document.querySelectorAll(".tab-content").forEach((content) => {
      content.classList.remove("active");
    });
    document.getElementById(tabName).classList.add("active");

    // Stop camera when switching away from scan tab
    if (tabName !== "scan" && this.isScanning) {
      this.stopCamera();
    }
  }

  generateQRCode() {
    const text = document.getElementById("text-input").value.trim();
    if (!text) {
      this.showToast("Please enter some text!", "error");
      return;
    }

    try {
      const canvas = document.getElementById("qr-canvas");
      const qr = new QRious({
        element: canvas,
        value: text,
        size: 300,
        foreground: "#000000",
        background: "#ffffff",
        level: "M",
      });

      document.getElementById("download-btn").style.display = "inline-block";
      this.showToast("QR Code generated successfully!");
    } catch (error) {
      this.showToast("Error generating QR Code: " + error.message, "error");
    }
  }

  downloadQRCode() {
    const canvas = document.getElementById("qr-canvas");
    const link = document.createElement("a");
    link.download = `qrcode-${Date.now()}.png`;
    link.href = canvas.toDataURL();
    link.click();
    this.showToast("QR Code downloaded!");
  }

  async startCamera() {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" },
      });

      const video = document.getElementById("camera");
      video.srcObject = stream;
      this.camera = stream;
      this.isScanning = true;

      document.getElementById("start-camera-btn").style.display = "none";
      document.getElementById("stop-camera-btn").style.display = "inline-block";

      // Start scanning after video loads
      video.addEventListener("loadedmetadata", () => {
        this.scanFromCamera();
      });

      this.showToast("Camera started!");
    } catch (error) {
      this.showToast("Cannot access camera: " + error.message, "error");
    }
  }

  stopCamera() {
    if (this.camera) {
      this.camera.getTracks().forEach((track) => track.stop());
      this.camera = null;
    }

    this.isScanning = false;
    document.getElementById("start-camera-btn").style.display = "inline-block";
    document.getElementById("stop-camera-btn").style.display = "none";

    const video = document.getElementById("camera");
    video.srcObject = null;

    this.showToast("Camera stopped!");
  }

  scanFromCamera() {
    if (!this.isScanning) return;

    const video = document.getElementById("camera");
    const canvas = document.getElementById("camera-canvas");
    const context = canvas.getContext("2d");

    if (video.readyState === video.HAVE_ENOUGH_DATA) {
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      context.drawImage(video, 0, 0, canvas.width, canvas.height);

      const imageData = context.getImageData(0, 0, canvas.width, canvas.height);
      const code = jsQR(imageData.data, imageData.width, imageData.height);

      if (code) {
        this.displayResult(code.data);
        this.stopCamera();
        return;
      }
    }

    requestAnimationFrame(() => this.scanFromCamera());
  }

  handleImageUpload(event) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        // Display preview
        const preview = document.getElementById("upload-preview");
        preview.innerHTML = `<img src="${e.target.result}" alt="Uploaded QR Code">`;

        // Scan the image
        this.scanFromImage(img);
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  }

  scanFromImage(img) {
    const canvas = document.createElement("canvas");
    const context = canvas.getContext("2d");

    canvas.width = img.width;
    canvas.height = img.height;
    context.drawImage(img, 0, 0);

    const imageData = context.getImageData(0, 0, canvas.width, canvas.height);
    const code = jsQR(imageData.data, imageData.width, imageData.height);

    if (code) {
      this.displayResult(code.data);
      this.showToast("QR Code scanned from image!");
    } else {
      this.showToast("No QR Code found in image!", "error");
    }
  }

  displayResult(text) {
    document.getElementById("result-text").textContent = text;
    document.getElementById("scan-result").style.display = "block";
    this.currentResult = text;
  }

  copyResult() {
    if (this.currentResult) {
      navigator.clipboard
        .writeText(this.currentResult)
        .then(() => {
          this.showToast("Result copied to clipboard!");
        })
        .catch(() => {
          this.showToast("Failed to copy!", "error");
        });
    }
  }

  showToast(message, type = "success") {
    const toast = document.getElementById("toast");
    toast.textContent = message;
    toast.className = type === "error" ? "error" : "";
    toast.classList.add("show");

    setTimeout(() => {
      toast.classList.remove("show");
    }, 3000);
  }
}

// Initialize app when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  new QRApp();
});
