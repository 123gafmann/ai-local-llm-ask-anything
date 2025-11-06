import re
import numpy as np
import pandas as pd
import ollama
from sentence_transformers import SentenceTransformer

def clean_text(text: str) -> str:
    """
    Remove sections like 'Bibliography' or 'References' if present.
    """
    # match = re.search(r"(Bibliography|References)", text, re.IGNORECASE)
    # ret_text = text[:match.start()] if match else text

    ret_text = text.strip()
    len_ret_text = len(ret_text)

    if len_ret_text < 5000:
        return text  # Return original if cleaned text is too short
    
    ret_chunks =[]
    if len_ret_text > 5000:
        paragraphs = text.split("\n")
        for para in paragraphs:
            if len(para) > 30:
                ret_chunks.append(para)
        ret_text = "\n".join(ret_chunks)
    return ret_text

def chunk_text(text: str, max_chunk_length: int = 2500) -> list:
    """
    Split text into smaller chunks; for RAG, shorter chunks are easier to retrieve.
    """
    paragraphs = text.split("\n")
    chunks = []
    current_chunk = ""
    for para in paragraphs:
        if len(current_chunk) + len(para) + 1 > max_chunk_length:
            chunks.append(current_chunk.strip())
            current_chunk = para + "\n"
        else:
            current_chunk += para + "\n"
    if current_chunk:
        chunks.append(current_chunk.strip())
    return chunks

def embed_chunks(chunks: list, embedder) -> np.ndarray:
    """
    Compute embedding for each chunk.
    """
    return np.array([embedder.encode(chunk) for chunk in chunks])

def retrieve_relevant_chunks(query: str, chunks: list, chunk_embeddings: np.ndarray,
                              embedder, top_k: int = 3) -> list:
    """
    Retrieve top_k chunks that are most similar to the query.
    """
    query_embedding = embedder.encode(query)
    norms = np.linalg.norm(chunk_embeddings, axis=1) * np.linalg.norm(query_embedding)
    similarities = np.dot(chunk_embeddings, query_embedding) / (norms + 1e-10)
    top_indices = np.argsort(similarities)[-top_k:][::-1]
    return [chunks[i] for i in top_indices]

def get_context_from_text(text, query):
    cleaned_text = clean_text(text)
    chunks = chunk_text(cleaned_text)

    print(f"Document split into {len(chunks)} chunks.")

    embedder = SentenceTransformer("all-MiniLM-L6-v2")
    embeddings = embed_chunks(chunks, embedder)
    relevant_chunks = retrieve_relevant_chunks(query, chunks, embeddings, embedder, top_k=3)
    context = "\n".join(relevant_chunks)
    return context

def rag_answer_question(context, query, system_prompt="You are a helpful assistant that provides answers based on the provided context:") -> str:
    prompt = (f"Question: {query}\n\nContext:\n{context}\n\n{system_prompt}")
    response = ollama.generate(model="gemma3:12b", prompt=prompt)
    return response.get("response", "").strip()
