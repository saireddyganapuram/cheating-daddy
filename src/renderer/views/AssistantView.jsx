import React, { useState, useEffect, useRef } from 'react';
import './AssistantView.css';

function AssistantView({ responses, currentResponseIndex, selectedProfile, onResponseIndexChange }) {
    const [textInput, setTextInput] = useState('');
    const responseRef = useRef(null);

    const currentResponse = responses[currentResponseIndex] || '';
    console.log('AssistantView render - responses:', responses.length, 'currentIndex:', currentResponseIndex, 'current:', currentResponse);

    useEffect(() => {
        console.log('Current response:', currentResponse);
        if (responseRef.current) {
            if (window.marked && currentResponse) {
                const html = window.marked.parse(currentResponse);
                responseRef.current.innerHTML = html;
                if (window.hljs) {
                    responseRef.current.querySelectorAll('pre code').forEach((block) => {
                        window.hljs.highlightElement(block);
                    });
                }
            } else if (currentResponse) {
                // Fallback if marked.js not loaded
                responseRef.current.textContent = currentResponse;
            }
        }
    }, [currentResponse]);

    const handleSendText = async () => {
        if (!textInput.trim()) return;
        
        if (window.cheddar && window.cheddar.sendTextMessage) {
            await window.cheddar.sendTextMessage(textInput);
            setTextInput('');
        }
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSendText();
        }
    };

    return (
        <div className="assistant-view">
            <div className="response-container">
                <div className="response-header">
                    <span className="profile-badge">{selectedProfile}</span>
                    {responses.length > 1 && (
                        <div className="response-nav">
                            <button 
                                onClick={() => onResponseIndexChange(Math.max(0, currentResponseIndex - 1))}
                                disabled={currentResponseIndex <= 0}
                                title="Previous response"
                            >
                                ← Prev
                            </button>
                            <span>Response {currentResponseIndex + 1} of {responses.length}</span>
                            <button 
                                onClick={() => onResponseIndexChange(Math.min(responses.length - 1, currentResponseIndex + 1))}
                                disabled={currentResponseIndex >= responses.length - 1}
                                title="Next response"
                            >
                                Next →
                            </button>
                        </div>
                    )}
                </div>
                
                <div className="response-content" ref={responseRef}>
                    {!currentResponse && <div className="placeholder">Waiting for AI response...</div>}
                </div>
            </div>

            <div className="input-container">
                <input
                    type="text"
                    className="text-input"
                    value={textInput}
                    onChange={(e) => setTextInput(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Type a message to AI..."
                />
                <button className="send-btn" onClick={handleSendText}>Send</button>
            </div>
        </div>
    );
}

export default AssistantView;
