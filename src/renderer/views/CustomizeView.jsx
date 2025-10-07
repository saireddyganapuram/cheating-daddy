import React from 'react';
import './CustomizeView.css';

function CustomizeView({ 
    selectedProfile, 
    selectedLanguage, 
    selectedScreenshotInterval,
    selectedImageQuality,
    layoutMode,
    advancedMode,
    onProfileChange, 
    onLanguageChange,
    onScreenshotIntervalChange,
    onImageQualityChange,
    onLayoutModeChange,
    onAdvancedModeChange
}) {
    const profiles = ['interview', 'sales', 'meeting', 'presentation', 'negotiation', 'exam'];
    const languages = [
        { code: 'en-US', name: 'English (US)' },
        { code: 'es-ES', name: 'Spanish' },
        { code: 'fr-FR', name: 'French' },
        { code: 'de-DE', name: 'German' },
        { code: 'ja-JP', name: 'Japanese' },
        { code: 'zh-CN', name: 'Chinese' }
    ];
    const intervals = ['3', '5', '10', '15', '30', 'manual'];
    const qualities = ['low', 'medium', 'high'];

    return (
        <div className="customize-view">
            <h2>⚙️ Settings</h2>

            <div className="setting-group">
                <label>Profile</label>
                <select value={selectedProfile} onChange={(e) => onProfileChange(e.target.value)}>
                    {profiles.map(p => (
                        <option key={p} value={p}>{p.charAt(0).toUpperCase() + p.slice(1)}</option>
                    ))}
                </select>
            </div>

            <div className="setting-group">
                <label>Language</label>
                <select value={selectedLanguage} onChange={(e) => onLanguageChange(e.target.value)}>
                    {languages.map(l => (
                        <option key={l.code} value={l.code}>{l.name}</option>
                    ))}
                </select>
            </div>

            <div className="setting-group">
                <label>Screenshot Interval (seconds)</label>
                <select value={selectedScreenshotInterval} onChange={(e) => onScreenshotIntervalChange(e.target.value)}>
                    {intervals.map(i => (
                        <option key={i} value={i}>{i === 'manual' ? 'Manual' : `${i}s`}</option>
                    ))}
                </select>
            </div>

            <div className="setting-group">
                <label>Image Quality</label>
                <select value={selectedImageQuality} onChange={(e) => onImageQualityChange(e.target.value)}>
                    {qualities.map(q => (
                        <option key={q} value={q}>{q.charAt(0).toUpperCase() + q.slice(1)}</option>
                    ))}
                </select>
            </div>

            <div className="setting-group">
                <label>Layout Mode</label>
                <select value={layoutMode} onChange={(e) => onLayoutModeChange(e.target.value)}>
                    <option value="normal">Normal</option>
                    <option value="compact">Compact</option>
                </select>
            </div>

            <div className="setting-group checkbox-group">
                <label>
                    <input 
                        type="checkbox" 
                        checked={advancedMode} 
                        onChange={(e) => onAdvancedModeChange(e.target.checked)}
                    />
                    <span>Enable Advanced Mode</span>
                </label>
            </div>
        </div>
    );
}

export default CustomizeView;
