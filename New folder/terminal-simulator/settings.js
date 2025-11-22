// Settings management for the terminal simulator
class SettingsManager {
    constructor() {
        this.settings = {
            theme: 'dark',
            prompt: 'user@linux-simulator:~$ ',
            autoSave: true,
            historySize: 1000
        };
        this.loadSettings();
    }

    loadSettings() {
        // Load settings from database
        const savedSettings = dbManager.loadAllSettings();
        Object.assign(this.settings, savedSettings);

        // Apply loaded settings
        this.applySettings();
    }

    saveSettings() {
        // Save all settings to database
        for (const [key, value] of Object.entries(this.settings)) {
            dbManager.saveSetting(key, value);
        }
    }

    getSetting(key) {
        return this.settings[key];
    }

    setSetting(key, value) {
        this.settings[key] = value;
        dbManager.saveSetting(key, value);
        this.applySettings();
    }

    applySettings() {
        // Apply theme
        document.body.className = this.settings.theme;

        // Apply prompt
        const promptElement = document.getElementById('prompt');
        if (promptElement) {
            promptElement.textContent = this.settings.prompt;
        }
    }

    listSettings() {
        let output = 'Current settings:\n';
        for (const [key, value] of Object.entries(this.settings)) {
            output += `${key}: ${value}\n`;
        }
        return output;
    }

    setSettingFromString(settingString) {
        const parts = settingString.split('=');
        if (parts.length === 2) {
            const key = parts[0].trim();
            const value = parts[1].trim();
            if (key in this.settings) {
                this.setSetting(key, value);
                return `Setting '${key}' updated to '${value}'`;
            } else {
                return `Unknown setting: ${key}`;
            }
        } else {
            return 'Invalid setting format. Use: key=value';
        }
    }
}

// Global settings instance
const settingsManager = new SettingsManager();
