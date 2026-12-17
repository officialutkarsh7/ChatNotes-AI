import re
from urllib.parse import urlparse, parse_qs
from youtube_transcript_api import YouTubeTranscriptApi

def video_id(url):
    parsed = urlparse(url.strip())
    host = parsed.hostname
    if parsed.scheme not in ("http", "https"):
        raise ValueError("Enter a valid YouTube URL.")
    if host == "youtu.be":
        value = parsed.path.strip("/").split("/")[0]
    elif host in ("youtube.com", "www.youtube.com", "m.youtube.com"):
        parts = parsed.path.strip("/").split("/")
        value = parts[1] if len(parts) > 1 and parts[0] in ("shorts", "embed", "live") else parse_qs(parsed.query).get("v", [""])[0]
    else:
        raise ValueError("Enter a valid YouTube URL.")
    if not re.fullmatch(r"[A-Za-z0-9_-]{11}", value):
        raise ValueError("Invalid YouTube video ID.")
    return value

def fetch_transcript(url):
    result = YouTubeTranscriptApi().fetch(video_id(url), languages=["en", "hi"])
    return " ".join(item.text for item in result)
