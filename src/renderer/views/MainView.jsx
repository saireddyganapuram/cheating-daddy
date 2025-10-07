import React, { useState } from 'react';
import './MainView.css';

function MainView({ onStart, onLayoutModeChange }) {
    const [apiKey, setApiKey] = useState(localStorage.getItem('apiKey') || '');
    const [error, setError] = useState(false);

    const handleApiKeyChange = (e) => {
        const value = e.target.value;
        setApiKey(value);
        localStorage.setItem('apiKey', value);
        setError(false);
    };

    const handleStart = () => {
        if (!apiKey.trim()) {
            setError(true);
            return;
        }
        onStart();
    };

    return (
        <div className="main-view">
            <div className="main-content-box">
                <h1 className="main-title">🎯 Cheating Daddy</h1>
                <p className="main-subtitle">Your AI-powered interview assistant</p>

                <div className="input-group">
                    <label>Gemini API Key</label>
                    <input
                        type="password"
                        className={`api-input ${error ? 'error' : ''}`}
                        value={apiKey}
                        onChange={handleApiKeyChange}
                        placeholder="Enter your Gemini API key..."
                    />
                    {error && <span className="error-text">API key is required</span>}
                    <a 
                        href="#" 
                        className="help-link"
                        onClick={(e) => {
                            e.preventDefault();
                            if (window.require) {
                                const { ipcRenderer } = window.require('electron');
                                ipcRenderer.invoke('open-external', 'https://aistudio.google.com/apikey');
                            }
                        }}
                    >
                        Get API Key →
                    </a>
                </div>

                <button className="start-button" onClick={handleStart}>
                    Start Session
                </button>

                <div className="features">
                    <div className="feature">
                        <span className="feature-icon">🎤</span>
                        <span>Real-time Audio Analysis</span>
                    </div>
                    <div className="feature">
                        <span className="feature-icon">📸</span>
                        <span>Screen Capture</span>
                    </div>
                    <div className="feature">
                        <span className="feature-icon">🤖</span>
                        <span>AI-Powered Responses</span>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default MainView;
