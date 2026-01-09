document.addEventListener('DOMContentLoaded', () => {
    // Load settings
    loadSettings();

    // Setup toggle switches
    setupToggles();
    
    // Clear data button
    document.getElementById('clearDataBtn')?.addEventListener('click', clearAllData);
});

function loadSettings() {
    const defaultSettings = {
        orderBlocks: true,
        fvg: true,
        bos: true,
        choch: true,
        liquidity: true,
        marketStructure: true,
        newsAnalysis: true,
        currencyStrength: true,
        autoGenerate: false
    };

    const savedSettings = localStorage.getItem('smcSettings');
    const settings = savedSettings ? JSON.parse(savedSettings) : defaultSettings;

    // Apply settings to toggles
    document.querySelectorAll('.toggle-switch').forEach(toggle => {
        const setting = toggle.getAttribute('data-setting');
        if (settings[setting]) {
            toggle.classList.add('active');
        } else {
            toggle.classList.remove('active');
        }
    });

    return settings;
}

function setupToggles() {
    document.querySelectorAll('.toggle-switch').forEach(toggle => {
        toggle.addEventListener('click', () => {
            toggle.classList.toggle('active');
            saveSettings();
        });
    });
}

function saveSettings() {
    const settings = {};

    document.querySelectorAll('.toggle-switch').forEach(toggle => {
        const setting = toggle.getAttribute('data-setting');
        settings[setting] = toggle.classList.contains('active');
    });

    localStorage.setItem('smcSettings', JSON.stringify(settings));
    console.log('Settings saved:', settings);
}

function clearAllData() {
    if (!confirm('Are you sure you want to clear all signals and data? This cannot be undone!')) {
        return;
    }
    
    try {
        localStorage.removeItem('tradingSignals');
        localStorage.removeItem('currentSymbol');
        localStorage.removeItem('currentTimeframe');
        
        alert('All data cleared successfully!');
        
        // Reload page
        window.location.reload();
    } catch (error) {
        console.error('Error clearing data:', error);
        alert('Failed to clear data');
    }
}
