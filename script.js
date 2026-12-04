// =========================================
// Immersive Reader
// SWTC Capstone Project
// =========================================

// Elements
const readerText = document.getElementById("readerText");

const fontSizeSlider = document.getElementById("fontSize");
const lineSpacingSlider = document.getElementById("lineSpacing");

const fontSizeValue = document.getElementById("fontSizeValue");
const lineSpacingValue = document.getElementById("lineSpacingValue");

const themeToggleBtn = document.getElementById("themeToggle");
const readAloudBtn = document.getElementById("readAloudBtn");
const stopReadingBtn = document.getElementById("stopReadingBtn");
const resetBtn = document.getElementById("resetBtn");

const statusMessage = document.getElementById("statusMessage");

// =========================================
// Load Saved Settings
// =========================================

window.addEventListener("DOMContentLoaded", () => {
    loadSettings();
    updateStatus("Settings loaded successfully.");
});

// =========================================
// Font Size Control
// =========================================

fontSizeSlider.addEventListener("input", () => {
    const fontSize = fontSizeSlider.value;

    readerText.style.fontSize = `${fontSize}px`;
    fontSizeValue.textContent = `${fontSize}px`;

    saveSettings();

    updateStatus(`Font size changed to ${fontSize}px.`);
});

// =========================================
// Line Spacing Control
// =========================================

lineSpacingSlider.addEventListener("input", () => {
    const lineSpacing = lineSpacingSlider.value;

    readerText.style.lineHeight = lineSpacing;
    lineSpacingValue.textContent = lineSpacing;

    saveSettings();

    updateStatus(`Line spacing changed to ${lineSpacing}.`);
});

// =========================================
// Theme Toggle
// =========================================

themeToggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");

    const darkModeEnabled =
        document.body.classList.contains("dark-mode");

    saveSettings();

    updateStatus(
        darkModeEnabled
            ? "Dark mode enabled."
            : "Light mode enabled."
    );
});

// =========================================
// Read Aloud Feature
// =========================================

readAloudBtn.addEventListener("click", () => {
    speechSynthesis.cancel();

    const textToRead = readerText.innerText;

    const speech = new SpeechSynthesisUtterance(textToRead);

    speech.rate = 1;
    speech.pitch = 1;
    speech.volume = 1;

    speech.onstart = () => {
        updateStatus("Reading started.");
    };

    speech.onend = () => {
        updateStatus("Reading completed.");
    };

    speechSynthesis.speak(speech);
});

// =========================================
// Stop Reading
// =========================================

stopReadingBtn.addEventListener("click", () => {
    speechSynthesis.cancel();

    updateStatus("Reading stopped.");
});

// =========================================
// Reset Settings
// =========================================

resetBtn.addEventListener("click", () => {
    // Default Values
    fontSizeSlider.value = 20;
    lineSpacingSlider.value = 1.6;

    readerText.style.fontSize = "20px";
    readerText.style.lineHeight = "1.6";

    fontSizeValue.textContent = "20px";
    lineSpacingValue.textContent = "1.6";

    document.body.classList.remove("dark-mode");

    localStorage.removeItem("readerSettings");

    updateStatus("Settings reset to default values.");
});

// =========================================
// Save Settings
// =========================================

function saveSettings() {
    const settings = {
        fontSize: fontSizeSlider.value,
        lineSpacing: lineSpacingSlider.value,
        darkMode:
            document.body.classList.contains("dark-mode")
    };

    localStorage.setItem(
        "readerSettings",
        JSON.stringify(settings)
    );
}

// =========================================
// Load Settings
// =========================================

function loadSettings() {
    const savedSettings = localStorage.getItem(
        "readerSettings"
    );

    if (!savedSettings) {
        return;
    }

    const settings = JSON.parse(savedSettings);

    // Font Size
    readerText.style.fontSize =
        `${settings.fontSize}px`;

    fontSizeSlider.value =
        settings.fontSize;

    fontSizeValue.textContent =
        `${settings.fontSize}px`;

    // Line Spacing
    readerText.style.lineHeight =
        settings.lineSpacing;

    lineSpacingSlider.value =
        settings.lineSpacing;

    lineSpacingValue.textContent =
        settings.lineSpacing;

    // Dark Mode
    if (settings.darkMode) {
        document.body.classList.add("dark-mode");
    }
}

// =========================================
// Status Message Helper
// =========================================

function updateStatus(message) {
    statusMessage.textContent = message;
}

// =========================================
// Accessibility Improvements
// =========================================

// Keyboard shortcut:
// Ctrl + D = Toggle Dark Mode

document.addEventListener("keydown", (event) => {
    if (event.ctrlKey && event.key.toLowerCase() === "d") {
        event.preventDefault();

        document.body.classList.toggle("dark-mode");

        saveSettings();

        updateStatus(
            document.body.classList.contains(
                "dark-mode"
            )
                ? "Dark mode enabled via keyboard shortcut."
                : "Light mode enabled via keyboard shortcut."
        );
    }
});

// =========================================
// End of File
// =========================================