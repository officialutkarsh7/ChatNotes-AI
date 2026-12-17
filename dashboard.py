import os
import requests
import streamlit as st
from dotenv import load_dotenv

load_dotenv()
st.set_page_config(page_title="ChatNotesAI", page_icon="📚", layout="wide")
st.title("ChatNotesAI")
st.caption("Turn video transcripts into structured study material.")
with st.sidebar:
    st.header("Study toolkit")
    st.write("Notes · MCQs · FAQs · Flashcards")
    st.caption("AI-generated material may contain errors. Review before studying.")
mode = st.radio("Source", ["YouTube URL", "Manual transcript"], horizontal=True)
url = st.text_input("YouTube video URL") if mode == "YouTube URL" else ""
transcript = st.text_area("Paste transcript", height=220) if mode == "Manual transcript" else ""
if st.button("Generate study material", type="primary"):
    st.session_state.pop("material", None)
    with st.spinner("Preparing study material... Long videos may take several minutes."):
        try:
            response = requests.post(os.getenv("CHATNOTES_API_URL", "http://127.0.0.1:5000").rstrip("/") + "/generate", json={"url": url, "transcript": transcript}, timeout=(10, 900))
            data = response.json()
            if response.ok:
                st.session_state["material"] = data["material"]
            else:
                st.error(data.get("error", "Generation failed."))
        except (requests.RequestException, ValueError):
            st.error("Cannot reach the backend or the request timed out. Check the Flask terminal.")
if "material" in st.session_state:
    st.divider()
    st.markdown(st.session_state["material"])
    st.download_button("Download study material", st.session_state["material"], file_name="study-material.md", mime="text/markdown")
