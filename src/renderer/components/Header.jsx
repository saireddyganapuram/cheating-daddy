import React, { useState, useEffect } from 'react';
import './Header.css';

function Header({ 
    currentView, 
    statusText, 
    startTime, 
    advancedMode,
    isClickThrough,
    onCustomizeClick, 
    onHelpClick, 
    onHistoryClick,
    onAdvancedClick,
    onCloseClick,
    onBackClick 
}) {
    const [elapsedTime, setElapsedTime] = useState('00:00');

    useEffect(() => {
        if (!startTime) return;
        
        const interval = setInterval(() => {
            const elapsed = Math.floor((Date.now() - startTime) / 1000);
            const minutes = Math.floor(elapsed / 60);
            const seconds = elapsed % 60;
            setElapsedTime(`${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`);
        }, 1000);

        return () => clearInterval(interval);
    }, [startTime]);

    const showBackButton = ['customize', 'help', 'history', 'advanced'].includes(currentView);
    const showNavButtons = currentView === 'main';
    const showTimer = currentView === 'assistant';

    return (
        <div className="header">
            <div className="header-left">
                <span className="app-title">Cheating Daddy</span>
                {showTimer && <span className="timer">{elapsedTime}</span>}
            </div>
            
            <div className="header-center">
                {statusText && <span className="status-text">{statusText}</span>}
                {isClickThrough && <span className="click-through-badge">Click-Through</span>}
            </div>

            <div className="header-right">
                {showNavButtons && (
                    <>
                        <button className="header-btn" onClick={onCustomizeClick}>⚙️ Settings</button>
                        <button className="header-btn" onClick={onHelpClick}>❓ Help</button>
                        <button className="header-btn" onClick={onHistoryClick}>📜 History</button>
                        {advancedMode && (
                            <button className="header-btn" onClick={onAdvancedClick}>🔧 Advanced</button>
                        )}
                    </>
                )}
                {showBackButton && (
                    <button className="header-btn" onClick={onBackClick}>← Back</button>
                )}
                <button className="header-btn close-btn" onClick={onCloseClick}>✕</button>
            </div>
        </div>
    );
}

export default Header;
