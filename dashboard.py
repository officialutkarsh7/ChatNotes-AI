import os
import re
import requests
import streamlit as st
from dotenv import load_dotenv

load_dotenv()
st.set_page_config(page_title="ChatNotesAI", page_icon="📚", layout="wide")
st.title("ChatNotesAI")
st.caption("YOUR AI STUDY COMPANION")
st.markdown("Turn lectures and transcripts into a structured study guide.")
with st.sidebar:
    st.header("Study toolkit")
    st.markdown("**01** · Study notes\n\n**02** · Practice MCQs\n\n**03** · FAQs\n\n**04** · Flashcards")
    st.divider()
    st.caption("Supports English and Hindi YouTube captions and manual transcripts up to 500,000 characters.")
    st.caption("AI-generated material may contain errors. Review before studying.")

def sections(material):
    groups = {"Notes": [], "MCQs": [], "FAQs": [], "Flashcards": []}
    current = "Notes"
    for line in material.splitlines():
        if re.match(r"^\s*#{1,6}\s+", line):
            heading = line.lower()
            if "flashcard" in heading:
                current = "Flashcards"
            elif "faq" in heading or "frequently asked" in heading:
                current = "FAQs"
            elif "mcq" in heading or "multiple-choice" in heading or "multiple choice" in heading:
                current = "MCQs"
            elif "study notes" in heading:
                current = "Notes"
        groups[current].append(line)
    return {key: "\n".join(lines).strip() for key, lines in groups.items()}

with st.container(border=True):
    st.subheader("Create a study guide")
    mode = st.radio("Source", ["YouTube URL", "Manual transcript"], horizontal=True)
    url = st.text_input("YouTube video URL", placeholder="https://www.youtube.com/watch?v=...") if mode == "YouTube URL" else ""
    transcript = st.text_area("Paste transcript", height=240, max_chars=500000) if mode == "Manual transcript" else ""
    if mode == "Manual transcript":
        st.caption(f"{len(transcript):,} / 500,000 characters")
    submitted = st.button("Generate study material", type="primary", disabled=not (url.strip() or transcript.strip()))
if submitted:
    st.session_state.pop("material", None)
    with st.spinner("Preparing your study guide. Long videos may take several minutes..."):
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
    material = st.session_state["material"]
    st.divider()
    st.success("Your study guide is ready.")
    st.download_button("Download complete study guide (.md)", material, file_name="study-material.md", mime="text/markdown")
    groups = sections(material)
    tabs = st.tabs(["Full guide", *groups.keys()])
    with tabs[0]:
        st.markdown(material)
    for tab, (name, content) in zip(tabs[1:], groups.items()):
        with tab:
            if content:
                st.markdown(content)
            else:
                st.info("This section could not be identified automatically. See Full guide.")
else:
    st.info("Add a video URL or transcript to get started.")
