import React, { useState, useEffect } from 'react';
import './HistoryView.css';

function HistoryView() {
    const [sessions, setSessions] = useState([]);

    useEffect(() => {
        // Load conversation history from IndexedDB
        // This is a placeholder - you'd need to implement the actual IndexedDB logic
        setSessions([]);
    }, []);

    return (
        <div className="history-view">
            <h2>📜 Conversation History</h2>
            
            {sessions.length === 0 ? (
                <div className="empty-state">
                    <p>No conversation history yet.</p>
                    <p>Start a session to see your conversation history here.</p>
                </div>
            ) : (
                <div className="sessions-list">
                    {sessions.map((session, idx) => (
                        <div key={idx} className="session-item">
                            <div className="session-header">
                                <span className="session-date">{new Date(session.timestamp).toLocaleString()}</span>
                                <span className="session-profile">{session.profile}</span>
                            </div>
                            <div className="session-preview">{session.preview}</div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default HistoryView;
