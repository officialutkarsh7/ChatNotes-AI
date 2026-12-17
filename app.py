from flask import Flask, request, jsonify
from dotenv import load_dotenv
from transcript import fetch_transcript, video_id
from generator import generate_material, MAX_TRANSCRIPT

load_dotenv()
app = Flask(__name__)
app.config["MAX_CONTENT_LENGTH"] = 8 * 1024 * 1024

@app.get("/health")
def health():
    return jsonify(status="ok")

@app.post("/generate")
def generate():
    data = request.get_json(silent=True)
    if not isinstance(data, dict):
        return jsonify(error="Send a JSON object."), 400
    url, transcript = data.get("url", ""), data.get("transcript", "")
    if not isinstance(url, str) or not isinstance(transcript, str):
        return jsonify(error="Inputs must be text."), 400
    transcript = transcript.strip()
    if not transcript:
        try:
            video_id(url)
        except ValueError as exc:
            return jsonify(error=str(exc)), 400
        try:
            transcript = fetch_transcript(url)
        except Exception:
            return jsonify(error="Captions unavailable. Paste the transcript manually."), 422
    if not 30 <= len(transcript) <= MAX_TRANSCRIPT:
        return jsonify(error="Transcript must contain 30–500,000 characters."), 400
    try:
        return jsonify(material=generate_material(transcript))
    except Exception as exc:
        app.logger.warning("Generation failed: %s", type(exc).__name__)
        return jsonify(error="AI generation failed. Check API key, model availability and quota."), 502

if __name__ == "__main__":
    app.run()
