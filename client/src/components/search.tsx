import React from "react";
import "./search-style.css";

interface SearchProps {
    palceholder?: string;
    caption?: string;
    onSearch: (query: string) => void;
}

export const Search: React.FC<SearchProps> = (props) => {
    const [searchText, setSearchText] = React.useState<string>("");
    const inputRef = React.useRef<HTMLInputElement>(null);
    const { palceholder, caption, onSearch } = props;

    const onSearchClick = React.useCallback(() => {
        onSearch(searchText);
    }, [onSearch, searchText]);

    const handleFocus = React.useCallback(() => {
        inputRef.current?.select();
    }, []);

    const handleKeyDown = React.useCallback(
        (e: React.KeyboardEvent<HTMLInputElement>) => {
            if (e.key === "Enter") {
                onSearch(searchText);
            }
        },
        [onSearch, searchText]
    );


    return (
        <div className="search-container">
            <input
                ref={inputRef}
                className="search-input"
                type="text"
                placeholder={palceholder || "Search..."}
                value={searchText}
                onChange={e => setSearchText(e.target.value)}
                onFocus={handleFocus}
                onKeyDown={handleKeyDown}
            />
            <button className="search-button" onClick={onSearchClick}>
                {caption ?? "Search"}
            </button>
        </div>
    );
};