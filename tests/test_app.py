from unittest.mock import patch
import pytest
from app import app
from transcript import video_id

@pytest.fixture
def client():
    return app.test_client()

def test_health(client):
    assert client.get("/health").status_code == 200

def test_invalid_url(client):
    assert client.post("/generate", json={"url": "https://example.com"}).status_code == 400

def test_video_id():
    assert video_id("https://youtu.be/dQw4w9WgXcQ") == "dQw4w9WgXcQ"

def test_manual_generation(client):
    with patch("app.generate_material", return_value="# Study notes"):
        result = client.post("/generate", json={"transcript": "Python is a programming language used to build applications."})
        assert result.status_code == 200
        assert result.json["material"] == "# Study notes"

def test_caption_failure(client):
    with patch("app.fetch_transcript", side_effect=RuntimeError):
        assert client.post("/generate", json={"url": "https://youtu.be/dQw4w9WgXcQ"}).status_code == 422

def test_long_transcript(client):
    transcript = "word " * 41925
    with patch("app.fetch_transcript", return_value=transcript), patch("app.generate_material", return_value="# Notes") as generate:
        result = client.post("/generate", json={"url": "https://youtu.be/dQw4w9WgXcQ"})
        assert result.status_code == 200
        generate.assert_called_once_with(transcript)

def test_transcript_limit(client):
    with patch("app.generate_material") as generate:
        assert client.post("/generate", json={"transcript": "x" * 500001}).status_code == 400
        generate.assert_not_called()

def test_chunking():
    from generator import split_transcript
    source = "word " * 41925
    chunks = split_transcript(source)
    assert len(chunks) == 3
    assert all(len(chunk) <= 80000 for chunk in chunks)
    assert "".join(chunks) == source

def test_chunked_generation(monkeypatch):
    from generator import generate_material
    monkeypatch.setenv("GEMINI_API_KEY", "test")
    monkeypatch.setenv("GEMINI_MODEL", "test-model")
    with patch("generator.genai.Client") as factory:
        api = factory.return_value.__enter__.return_value.models.generate_content
        api.return_value.text = "summary"
        assert generate_material("word " * 41925) == "summary"
        assert api.call_count == 4
