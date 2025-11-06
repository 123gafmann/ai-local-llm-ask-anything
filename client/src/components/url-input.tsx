import React from "react";
import "./url-input-style.css";

interface UrlInputProps {
    palceholder?: string;
    onChange: (text: string) => void;
}

export const UrlInput: React.FC<UrlInputProps> = (props) => {
    const [urlInput, setUrlInput] = React.useState<string>("");
    const inputRef = React.useRef<HTMLInputElement>(null);
    const { palceholder, onChange} = props;

    const onInputChange = React.useCallback((e: any) => {
        const currentUrlInput = e.target.value;
        setUrlInput(currentUrlInput);
        onChange(currentUrlInput);
    }, [onChange]);

    const handleFocus = React.useCallback(() => {
        inputRef.current?.select();
    }, []);

    return (
        <div className="url-input-container">
            <input
                ref={inputRef}
                className="url-input-input"
                type="text"
                placeholder={palceholder || "Add a url here..."}
                value={urlInput}
                onChange={onInputChange}
                onFocus={handleFocus}
            />
        </div>
    );
};