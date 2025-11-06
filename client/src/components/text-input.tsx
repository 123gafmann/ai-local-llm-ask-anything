import React from "react";
import "./text-input-style.css";

interface TextInputProps {
    palceholder?: string;
    onChange: (text: string) => void;
}

export const TextInput: React.FC<TextInputProps> = (props) => {
    const [textInput, setTextInput] = React.useState<string>("");
    const inputRef = React.useRef<HTMLTextAreaElement>(null);
    const { palceholder, onChange} = props;

    const onInputChange = React.useCallback((e: any) => {
        const currentTextInput = e.target.value;
        setTextInput(currentTextInput);
        onChange(currentTextInput);
    }, [onChange]);

    const handleFocus = React.useCallback(() => {
        inputRef.current?.select();
    }, []);

    return (
        <div className="text-input-container">
            <textarea
                ref={inputRef}
                className="text-input"
                placeholder={palceholder || "Add your text here..."}
                value={textInput}
                onChange={onInputChange}
                onFocus={handleFocus}
            />
        </div>
    );
};