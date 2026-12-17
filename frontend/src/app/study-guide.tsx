"use client";
import {useState} from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

const tabs = ["Full guide","Notes","MCQs","FAQs","Flashcards"] as const;
type Tab = typeof tabs[number];
function Markdown({text}:{text:string}) {return <div className="study-output"><ReactMarkdown remarkPlugins={[remarkGfm]}>{text}</ReactMarkdown></div>}
function splitSections(text:string) {
  const sections:Record<string,string>={};
  let current="Notes";
  for(const line of text.split(/\r?\n/)){
    const match=line.match(/^##\s+(Notes|MCQs|FAQs|Flashcards)\s*$/i);
    if(match){current=tabs.find(t=>t.toLowerCase()===match[1].toLowerCase())!;continue;}
    sections[current]=(sections[current]||"")+line+"\n";
  }
  return sections;
}
function items(text:string){
  return text.split(/^###\s+/m).slice(1).map(block=>{
    const [question,...rest]=block.trim().split(/\r?\n/);
    return {question,answer:rest.join("\n").trim()};
  }).filter(x=>x.question&&x.answer);
}
export default function StudyGuide({material}:{material:string}){
  const [tab,setTab]=useState<Tab>("Full guide");
  const [answers,setAnswers]=useState<Record<number,string>>({});
  const [index,setIndex]=useState(0);
  const [flipped,setFlipped]=useState(false);
  const sections=splitSections(material);
  const quiz=items(sections.MCQs||"").map(item=>{
    const options=[...item.answer.matchAll(/^\s*([A-D])[.)]\s+(.+)$/gm)].map(m=>({key:m[1],text:m[2]}));
    const correct=item.answer.match(/^\s*Answer:\s*([A-D])\b/im)?.[1];
    return {...item,options,correct};
  });
  const validQuiz=quiz.length>0&&quiz.every(q=>q.options.length===4&&new Set(q.options.map(o=>o.key)).size===4&&q.correct);
  const faqs=items(sections.FAQs||"");
  const cards=items(sections.Flashcards||"");
  const score=quiz.filter((q,i)=>answers[i]===q.correct&&q.correct).length;
  const fallback=()=> <Markdown text={sections[tab]?.trim()||"Section unavailable. See Full guide for the original material."}/>;
  return <div>
    <nav className="study-tabs" aria-label="Study sections">{tabs.map(t=><button key={t} aria-pressed={tab===t} onClick={()=>setTab(t)}>{t}</button>)}</nav>
    {tab==="Full guide"?<Markdown text={material}/>:tab==="Notes"?fallback():tab==="MCQs"&&validQuiz?<div className="study-stack">
      <div className="study-summary"><strong>Score: {score} / {quiz.length}</strong><span>{Object.keys(answers).length} answered</span><button onClick={()=>setAnswers({})}>Reset quiz</button></div>
      {quiz.map((q,i)=><article className="study-item" key={i}><Markdown text={q.question}/>{q.options.map(o=><button key={o.key} className="quiz-option" disabled={answers[i]!==undefined} data-result={answers[i]!==undefined?(o.key===q.correct?"correct":answers[i]===o.key?"wrong":""):""} onClick={()=>setAnswers(a=>({...a,[i]:o.key}))}>{o.key}. {o.text}</button>)}{answers[i]!==undefined&&<p role="status" className="mt-3">{answers[i]===q.correct?"Correct!":"Correct answer: "+q.correct}</p>}</article>)}
    </div>:tab==="FAQs"&&faqs.length?<div className="study-stack">{faqs.map((q,i)=><details className="study-item" key={i}><summary>{q.question}</summary><Markdown text={q.answer}/></details>)}</div>:tab==="Flashcards"&&cards.length?<div className="study-stack">
      <p className="muted text-sm">Card {index+1} of {cards.length}</p>
      <div className="recall-card"><p className="eyebrow">{flipped?"ANSWER":"QUESTION"}</p><Markdown text={flipped?cards[index].answer:cards[index].question}/><button className="primary" onClick={()=>setFlipped(f=>!f)}>{flipped?"Show question":"Reveal answer"}</button></div>
      <div className="study-summary"><button disabled={index===0} onClick={()=>{setIndex(i=>i-1);setFlipped(false)}}>Previous</button><button disabled={index===cards.length-1} onClick={()=>{setIndex(i=>i+1);setFlipped(false)}}>Next</button></div>
    </div>:fallback()}
  </div>
}
