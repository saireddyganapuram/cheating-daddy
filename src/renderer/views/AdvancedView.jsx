import React, { useState } from 'react';
import './AdvancedView.css';

function AdvancedView() {
    const [customPrompt, setCustomPrompt] = useState(localStorage.getItem('customPrompt') || '');
    const [googleSearchEnabled, setGoogleSearchEnabled] = useState(
        localStorage.getItem('googleSearchEnabled') !== 'false'
    );

    const handleSavePrompt = () => {
        localStorage.setItem('customPrompt', customPrompt);
        alert('Custom prompt saved!');
    };

    const handleToggleSearch = (enabled) => {
        setGoogleSearchEnabled(enabled);
        localStorage.setItem('googleSearchEnabled', enabled.toString());
    };

    return (
        <div className="advanced-view">
            <h2>🔧 Advanced Settings</h2>

            <div className="advanced-section">
                <h3>Custom System Prompt</h3>
                <p className="section-description">
                    Add custom instructions to guide the AI's behavior. This will be appended to the profile prompt.
                </p>
                <textarea
                    className="custom-prompt-input"
                    value={customPrompt}
                    onChange={(e) => setCustomPrompt(e.target.value)}
                    placeholder="Enter custom instructions for the AI..."
                    rows={8}
                />
                <button className="save-btn" onClick={handleSavePrompt}>Save Prompt</button>
            </div>

            <div className="advanced-section">
                <h3>Google Search Integration</h3>
                <p className="section-description">
                    Enable Google Search to allow the AI to fetch real-time information.
                </p>
                <label className="toggle-label">
                    <input
                        type="checkbox"
                        checked={googleSearchEnabled}
                        onChange={(e) => handleToggleSearch(e.target.checked)}
                    />
                    <span>Enable Google Search</span>
                </label>
            </div>
        </div>
    );
}

export default AdvancedView;
