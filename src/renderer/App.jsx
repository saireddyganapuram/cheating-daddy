import React, { useState, useEffect } from 'react';
import './App.css';
import Header from './components/Header';
import MainView from './views/MainView';
import CustomizeView from './views/CustomizeView';
import HelpView from './views/HelpView';
import HistoryView from './views/HistoryView';
import AssistantView from './views/AssistantView';
import OnboardingView from './views/OnboardingView';
import AdvancedView from './views/AdvancedView';

const { ipcRenderer } = window.require ? window.require('electron') : { ipcRenderer: null };

console.log('React App loaded!');

function App() {
    console.log('App component rendering...');
    const [currentView, setCurrentView] = useState(
        localStorage.getItem('onboardingCompleted') ? 'main' : 'onboarding'
    );
    const [statusText, setStatusText] = useState('');
    const [startTime, setStartTime] = useState(null);
    const [sessionActive, setSessionActive] = useState(false);
    const [selectedProfile, setSelectedProfile] = useState(localStorage.getItem('selectedProfile') || 'interview');
    const [selectedLanguage, setSelectedLanguage] = useState(localStorage.getItem('selectedLanguage') || 'en-US');
    const [selectedScreenshotInterval, setSelectedScreenshotInterval] = useState(localStorage.getItem('selectedScreenshotInterval') || '5');
    const [selectedImageQuality, setSelectedImageQuality] = useState(localStorage.getItem('selectedImageQuality') || 'medium');
    const [layoutMode, setLayoutMode] = useState(localStorage.getItem('layoutMode') || 'normal');
    const [advancedMode, setAdvancedMode] = useState(localStorage.getItem('advancedMode') === 'true');
    const [responses, setResponses] = useState([]);
    const [currentResponseIndex, setCurrentResponseIndex] = useState(-1);
    const [isClickThrough, setIsClickThrough] = useState(false);

    useEffect(() => {
        if (!ipcRenderer) return;

        const handleUpdateResponse = (_, response) => {
            console.log('Received response from IPC:', response);
            setResponses(prev => {
                const newResponses = [...prev, response];
                console.log('Updated responses:', newResponses);
                return newResponses;
            });
            setCurrentResponseIndex(prev => prev + 1);
        };

        const handleUpdateStatus = (_, status) => {
            console.log('Status update:', status);
            setStatusText(status);
        };

        const handleClickThroughToggled = (_, isEnabled) => {
            setIsClickThrough(isEnabled);
        };

        ipcRenderer.on('update-response', handleUpdateResponse);
        ipcRenderer.on('update-status', handleUpdateStatus);
        ipcRenderer.on('click-through-toggled', handleClickThroughToggled);

        return () => {
            ipcRenderer.removeAllListeners('update-response');
            ipcRenderer.removeAllListeners('update-status');
            ipcRenderer.removeAllListeners('click-through-toggled');
        };
    }, []);

    useEffect(() => {
        if (ipcRenderer) {
            ipcRenderer.send('view-changed', currentView);
        }
    }, [currentView]);

    useEffect(() => {
        document.documentElement.className = layoutMode === 'compact' ? 'compact-layout' : '';
    }, [layoutMode]);

    const handleStart = async () => {
        const apiKey = localStorage.getItem('apiKey')?.trim();
        if (!apiKey) {
            alert('Please enter your API key');
            return;
        }

        await window.cheddar.initializeGemini(selectedProfile, selectedLanguage);
        window.cheddar.startCapture(selectedScreenshotInterval, selectedImageQuality);
        setResponses([]);
        setCurrentResponseIndex(-1);
        setStartTime(Date.now());
        setSessionActive(true);
        setCurrentView('assistant');
    };

    const handleClose = async () => {
        if (currentView === 'customize' || currentView === 'help' || currentView === 'history' || currentView === 'advanced') {
            setCurrentView('main');
        } else if (currentView === 'assistant') {
            window.cheddar.stopCapture();
            if (ipcRenderer) {
                await ipcRenderer.invoke('close-session');
            }
            setSessionActive(false);
            setCurrentView('main');
        } else {
            if (ipcRenderer) {
                await ipcRenderer.invoke('quit-application');
            }
        }
    };

    const handleLayoutModeChange = async (mode) => {
        setLayoutMode(mode);
        localStorage.setItem('layoutMode', mode);
        if (ipcRenderer) {
            await ipcRenderer.invoke('update-sizes');
        }
    };

    const renderView = () => {
        switch (currentView) {
            case 'onboarding':
                return <OnboardingView onComplete={() => setCurrentView('main')} onClose={handleClose} />;
            case 'main':
                return <MainView onStart={handleStart} onLayoutModeChange={handleLayoutModeChange} />;
            case 'customize':
                return (
                    <CustomizeView
                        selectedProfile={selectedProfile}
                        selectedLanguage={selectedLanguage}
                        selectedScreenshotInterval={selectedScreenshotInterval}
                        selectedImageQuality={selectedImageQuality}
                        layoutMode={layoutMode}
                        advancedMode={advancedMode}
                        onProfileChange={(p) => { setSelectedProfile(p); localStorage.setItem('selectedProfile', p); }}
                        onLanguageChange={(l) => { setSelectedLanguage(l); localStorage.setItem('selectedLanguage', l); }}
                        onScreenshotIntervalChange={(i) => { setSelectedScreenshotInterval(i); localStorage.setItem('selectedScreenshotInterval', i); }}
                        onImageQualityChange={(q) => { setSelectedImageQuality(q); localStorage.setItem('selectedImageQuality', q); }}
                        onLayoutModeChange={handleLayoutModeChange}
                        onAdvancedModeChange={(a) => { setAdvancedMode(a); localStorage.setItem('advancedMode', a.toString()); }}
                    />
                );
            case 'help':
                return <HelpView />;
            case 'history':
                return <HistoryView />;
            case 'advanced':
                return <AdvancedView />;
            case 'assistant':
                return (
                    <AssistantView
                        responses={responses}
                        currentResponseIndex={currentResponseIndex}
                        selectedProfile={selectedProfile}
                        onResponseIndexChange={setCurrentResponseIndex}
                    />
                );
            default:
                return <div>Unknown view</div>;
        }
    };

    const mainContentClass = `main-content ${
        currentView === 'assistant' ? 'assistant-view' : 
        currentView === 'onboarding' ? 'onboarding-view' : 'with-border'
    }`;

    return (
        <div className="window-container">
            <div className="container">
                <Header
                    currentView={currentView}
                    statusText={statusText}
                    startTime={startTime}
                    advancedMode={advancedMode}
                    isClickThrough={isClickThrough}
                    onCustomizeClick={() => setCurrentView('customize')}
                    onHelpClick={() => setCurrentView('help')}
                    onHistoryClick={() => setCurrentView('history')}
                    onAdvancedClick={() => setCurrentView('advanced')}
                    onCloseClick={handleClose}
                    onBackClick={() => setCurrentView('main')}
                />
                <div className={mainContentClass}>
                    <div className="view-container">{renderView()}</div>
                </div>
            </div>
        </div>
    );
}

export default App;
