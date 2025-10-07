import React, { useState } from 'react';
import './OnboardingView.css';

function OnboardingView({ onComplete, onClose }) {
    const [step, setStep] = useState(0);

    const steps = [
        {
            title: '👋 Welcome to Cheating Daddy',
            content: 'Your AI-powered assistant for interviews, meetings, and presentations.',
        },
        {
            title: '🎤 Real-time Audio Analysis',
            content: 'The app captures and analyzes audio from your meetings to provide contextual assistance.',
        },
        {
            title: '📸 Screen Capture',
            content: 'Periodic screenshots help the AI understand what you\'re seeing and provide better responses.',
        },
        {
            title: '🚀 Ready to Start',
            content: 'Get your Gemini API key and start your first session!',
        },
    ];

    const handleNext = () => {
        if (step < steps.length - 1) {
            setStep(step + 1);
        } else {
            localStorage.setItem('onboardingCompleted', 'true');
            onComplete();
        }
    };

    const handleSkip = () => {
        localStorage.setItem('onboardingCompleted', 'true');
        onComplete();
    };

    return (
        <div className="onboarding-view">
            <div className="onboarding-content">
                <div className="step-indicator">
                    {steps.map((_, idx) => (
                        <div key={idx} className={`step-dot ${idx === step ? 'active' : ''} ${idx < step ? 'completed' : ''}`} />
                    ))}
                </div>

                <h1>{steps[step].title}</h1>
                <p>{steps[step].content}</p>

                <div className="onboarding-actions">
                    <button className="skip-btn" onClick={handleSkip}>Skip</button>
                    <button className="next-btn" onClick={handleNext}>
                        {step < steps.length - 1 ? 'Next' : 'Get Started'}
                    </button>
                </div>
            </div>
        </div>
    );
}

export default OnboardingView;
