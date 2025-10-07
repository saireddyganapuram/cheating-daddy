import React from 'react';
import './HelpView.css';

function HelpView() {
    const openLink = (url) => {
        if (window.require) {
            const { ipcRenderer } = window.require('electron');
            ipcRenderer.invoke('open-external', url);
        }
    };

    return (
        <div className="help-view">
            <h2>❓ Help & Documentation</h2>

            <div className="help-section">
                <h3>Keyboard Shortcuts</h3>
                <div className="shortcut-list">
                    <div className="shortcut-item">
                        <kbd>Ctrl/Cmd + Arrow Keys</kbd>
                        <span>Move window</span>
                    </div>
                    <div className="shortcut-item">
                        <kbd>Ctrl/Cmd + \</kbd>
                        <span>Toggle visibility</span>
                    </div>
                    <div className="shortcut-item">
                        <kbd>Ctrl/Cmd + M</kbd>
                        <span>Click-through mode</span>
                    </div>
                    <div className="shortcut-item">
                        <kbd>Ctrl/Cmd + Enter</kbd>
                        <span>Next step</span>
                    </div>
                    <div className="shortcut-item">
                        <kbd>Ctrl/Cmd + Shift + E</kbd>
                        <span>Emergency erase</span>
                    </div>
                </div>
            </div>

            <div className="help-section">
                <h3>Getting Started</h3>
                <ol>
                    <li>Get your Gemini API key from <a href="#" onClick={(e) => { e.preventDefault(); openLink('https://aistudio.google.com/apikey'); }}>Google AI Studio</a></li>
                    <li>Enter the API key in the main screen</li>
                    <li>Choose your profile and language in Settings</li>
                    <li>Click "Start Session" to begin</li>
                </ol>
            </div>

            <div className="help-section">
                <h3>Resources</h3>
                <ul>
                    <li><a href="#" onClick={(e) => { e.preventDefault(); openLink('https://github.com/sohzm/cheating-daddy'); }}>GitHub Repository</a></li>
                    <li><a href="#" onClick={(e) => { e.preventDefault(); openLink('https://www.recall.ai/product/desktop-recording-sdk/'); }}>Recall.ai - Desktop Recording API</a></li>
                </ul>
            </div>
        </div>
    );
}

export default HelpView;
