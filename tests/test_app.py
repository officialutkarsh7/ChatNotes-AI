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
