from pathlib import Path
from sentence_transformers import SentenceTransformer
import PyPDF2
from werkzeug.utils import secure_filename
import base64

def get_text_content_from_file(file) -> str:
    """
    file should be of type .txt or .pdf
    """
    filename = secure_filename(file.filename)
    suffix = Path(filename).suffix.lower()
    print(f"Reading file: {filename}")
    if suffix == ".txt":
        return file.read().decode("utf-8")
    elif suffix == ".pdf":
        text = ""
        reader = PyPDF2.PdfReader(file)
        for page in reader.pages:
            page_text = page.extract_text()
            if page_text:
                text += page_text + "\n"
        return text
    else:
        raise ValueError(f"Unsupported file type: {suffix}")
    
def image_to_base64(file) -> str:
    encoded_string = base64.b64encode(file.read())
    return encoded_string.decode("utf-8")  # Convert bytes to string
