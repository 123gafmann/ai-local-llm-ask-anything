import React from "react";
import "./search-progress-style.css";

interface ISearchProgressProps {
    progressText?: string;
}

export const SearchProgress: React.FC<ISearchProgressProps>= (props) => {
    const { progressText="Thinking..." } = props;
    return (
       <div className="search-progress-container">
            <svg
                className="search-progress-spinner"
                viewBox="0 0 50 50"
            >
                <circle
                    className="search-progress-path"
                />
            </svg>
            <span className="search-progress-text"> {progressText}</span>
        </div>
    );
};