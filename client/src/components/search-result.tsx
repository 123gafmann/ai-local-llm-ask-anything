import React from "react";
import "./search-result-style.css";

interface ISearchResultProps {
    resultText?: string;
}

const boldify = (text: string) => {
    return text;
    // return text.replace(/\*\*(.*?)\*\*/g, '<b>$1</b>');
};

const parseBoldSegments = (input: string) => {
    return [{ text: input, bold: false }];
    // const result = [];
    // const regex = /(<b>.*?<\/b>)|([^<b>]+(?=<b>|$))/g;
    // let match;

    // console.log("Parsing segments from input:", input);
    // while ((match = regex.exec(input)) !== null) {
    //     const segment = match[0];
    //     if (segment.startsWith("<b>")) {
    //     result.push({
    //         text: segment.slice(3, -4),
    //         bold: true
    //     });
    //     } else {
    //     result.push({
    //         text: segment.trim(),
    //         bold: false
    //     });
    //     }
    // }

    // console.log(result);

    // return result;
}

const getHtmlFromSegments = (segments: {text: string, bold: boolean}[]): JSX.Element=> {
   return (
        <>
            {
                segments.map((seg, sidx) => 
                    seg.bold ? <b key={sidx}>{seg.text}</b> : <span key={sidx}>{seg.text}</span>
                )
            }
        </>
    );
}

// Converts the news string to an array of JSX elements
export const generateResultJsx = (text?: string): JSX.Element[] | undefined => {
    const lines = text?.split('\n');
    return lines?.map((line, idx) => {
        // Bold line (**Text**)
        if (line.startsWith('**') && line.endsWith('**')) {
            return (
                <div key={idx}>
                    <b>{line.replace(/\*\*/g, '')}</b>
                </div>
            );
        } else
        {
            line = boldify(line);
            const parsed_line =  line.replace(/^\*\s*/, '');
            const segments = parseBoldSegments(parsed_line);
            // Bulleted line (* Text)
            if (line.trim().startsWith('* ')) {
                
                return (
                    <div key={idx} style={{ marginLeft: "1.5em" }}>
                        • {getHtmlFromSegments(segments)}
                    </div>
                );
            }
            // Regular line
            else {
                return <div key={idx}>{getHtmlFromSegments(segments)}</div>;
            }
        }
    });
};

export const SearchResult: React.FC<ISearchResultProps>= (props) => {
    const { resultText } = props;
    return (
       <div className="search-result-container">
            <span className="search-result-text"> {generateResultJsx(resultText)} </span>
        </div>
    );
};