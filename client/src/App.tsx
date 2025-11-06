import React from 'react';
import {Header} from './components/header';
import { UploadDoc } from './components/upload-doc';    
import { Search } from './components/search';
import { SearchProgress } from './components/seach-progress';
import { SearchResult } from './components/search-result';
import { UrlInput } from './components/url-input';
import { TextInput } from './components/text-input';

const App: React.FC = () => {
    const [state, setState] = React.useState<'idle' | 'searching' | 'done'>('idle');
    const [searchResult, setSearchResult] = React.useState<string | undefined>(undefined);
    const [file, setFile] = React.useState<File | null>(null);
    const [url, setUrl] = React.useState<string | null>(null);
    const [text, setText] = React.useState<string | null>(null);

    const onFileSelected = React.useCallback((file: File | null) => {
        if (file) {
        file && setFile(file);
        } else {
        setFile(null);
        }
    }, []);

    const onUrlChange = React.useCallback((url: string) => {
        setUrl(url);
    }, []);

    const onTextChange = React.useCallback((text: string) => {
        setText(text);
    }, []);

    const onSearch = React.useCallback((query: string) => {
        if (file || url || text) {
            setState('searching');
            const formData = new FormData();
            if (file) {
                 formData.append('file', file);
            }
            if (url) {
                 formData.append('url', url);
            }
            if (text) {
                formData.append('text', text);
            }
            formData.append('query', query);

            fetch('http://192.168.0.126:5000/api/answer-query', {
                method: 'POST',
                body: formData,
            })
            .then(async (res) => {
                if (!res.ok) throw new Error('Failed to summarize');
                const data = await res.json();
                setSearchResult(data.answer);
                setState('done');
            })
            .catch((err) => {
                setSearchResult(`Error: ${err.message}`);
                setState('done');
            });
        }
    }, [file, url, text]);

    return (
        <div>
           <Header />
            <UploadDoc onFileSelected={onFileSelected} />
            <UrlInput onChange={onUrlChange} />
            <TextInput onChange={onTextChange} />
            <Search palceholder='Input search query...' caption='Search' onSearch={onSearch}/>
            {state === 'searching' && <SearchProgress progressText="Thinking ..." />}
            {state === 'done' && <SearchResult resultText={searchResult} /> }
        </div>
    );
};

export default App;