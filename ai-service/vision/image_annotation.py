import ollama

def get_image_annotation(image_b64: str, query: str) -> str:
    response = ollama.chat(
        model='llama3.2-vision:latest',
        messages=[{
            'role': 'user',
            'content': query,
            'images': [image_b64]
        }]
    )
    return response.message.content

