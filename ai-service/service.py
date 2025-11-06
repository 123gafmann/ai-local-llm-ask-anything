from flask import Flask, jsonify, request
from werkzeug.utils import secure_filename
from pathlib import Path
from flask_cors import CORS
import hashlib

from utils import (get_text_content_from_file, get_text_content_from_url, image_to_base64)
from rag import (get_context_from_text, rag_answer_question)
from vision import (get_image_annotation)

app = Flask(__name__)
CORS(app)  # Enable CORS for all routes

current_checksum = ""
context = None

def get_md5_checksum_from_file(file_obj) -> str:
    md5 = hashlib.md5()
    # Ensure the file pointer is at the beginning
    file_obj.seek(0)
    for chunk in iter(lambda: file_obj.read(4096), b""):
        md5.update(chunk)
    return md5.hexdigest()


def get_agent_response(context, query):
    response = rag_answer_question(context, query)
    return response


@app.route('/api/answer-query', methods=['POST'])
def answer_using_given_context():
    global current_checksum, context

    if "query" not in request.form:
        return jsonify({"error": "Missing query"}), 400

    if "file" not in request.files and "url" not in request.form and "text" not in request.form:
        return jsonify({"error": "Url or a file or text needs to uploaded for the query context"}), 400
    
    try:
        query = request.form["query"]

        if "file" in request.files:
            file = request.files["file"]
            
            if file.filename == "":
                return jsonify({"error": "No file selected"}), 400

            filename = secure_filename(file.filename)
            suffix = Path(filename).suffix.lower()

            if suffix not in [".txt", ".pdf", ".png", ".jpg", ".jpeg"]:
                return jsonify({"error": "Unsupported file type"}), 400
            
            if suffix in [".png", ".jpg", ".jpeg"]:
                print(f"Processing image file: {filename}")
                image_b64 = image_to_base64(file)
                response = get_image_annotation(image_b64, query)
                return jsonify({"answer": response})
            else:
                checksum = get_md5_checksum_from_file(file)
                if checksum != current_checksum or context is None:
                    current_checksum = checksum
                    file.seek(0) 
                    print(f"Processing new file: {filename} with checksum {checksum}")
                    text = get_text_content_from_file(file)
                    context = get_context_from_text(text, query)
                else:
                    print(f"Using cached context for the file: {filename} and checksum {checksum}")

        elif "url" in request.form:
            url = request.form["url"]   
            print(f"Processing URL: {url}")
            text = get_text_content_from_url(url)
            context = get_context_from_text(text, query)

        elif "text" in request.form:
            text = request.form["text"]   
            print(f"Processing text input")
            context = get_context_from_text(text, query)

        print(f"Getting answer for query: {query}")
        response = get_agent_response(context, query)
        return jsonify({"answer": response})
    
    except Exception as e:
        return jsonify({"error": str(e)}), 500

if __name__ == '__main__':
    app.run(debug=True)

