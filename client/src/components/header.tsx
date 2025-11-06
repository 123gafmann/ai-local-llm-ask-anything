import React from 'react';
import './header-styles.css';

export const Header: React.FC = () => {
    return (
        <div className="header-container">
            <h1 className="header-title">Analyze a document</h1>
            <p className="header-desc">
                Select a document to get instant answers powered by the local LLM, Gemma3.
            </p>
        </div>
    );
};