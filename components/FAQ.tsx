"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { faq } from "@/data/site";

function Question({ question, answer, index }: { question: string; answer: string; index: number }) {
  const [expanded, setExpanded] = useState(false);
  const id = `answer-${index}`;

  return (
    <div className="border-b border-line last:border-0">
      <h3>
        <button type="button" aria-expanded={expanded} aria-controls={id}
          onClick={() => setExpanded(value => !value)}>
          {question}
          <ChevronDown size={21} aria-hidden
            className={`transition-transform duration-300 ease-out ${expanded ? "rotate-180" : ""}`} />
        </button>
      </h3>
      <div id={id} aria-hidden={!expanded}
        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${expanded
          ? "grid-rows-[1fr] opacity-100"
          : "grid-rows-[0fr] opacity-0"}`}>
        <div className="min-h-0 overflow-hidden">
          <div className="copy pb-6">{answer}</div>
        </div>
      </div>
    </div>
  );
}

export function FAQ() {
  return (
    <div className="paper faq">
      {faq.map(([question, answer], index) => (
        <Question key={question} question={question} answer={answer} index={index} />
      ))}
    </div>
  );
}
