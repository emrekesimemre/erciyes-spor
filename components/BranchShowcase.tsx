"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, UsersRound } from "lucide-react";
import { branches, groupNote, whatsappLink } from "@/data/site";
import { ChatLink } from "./Actions";
import { transition } from "./motion";

export function BranchShowcase() {
  const [selected, setSelected] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const branch = branches[selected];

  function move(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const count = branches.length;
    const target = {
      ArrowLeft: (index + count - 1) % count,
      ArrowRight: (index + 1) % count,
      Home: 0,
      End: count - 1,
    }[event.key];
    if (target === undefined) return;
    event.preventDefault();
    setSelected(target);
    tabs.current[target]?.focus();
  }

  return (
    <>
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <h2 id="branch-heading">Branşlar</h2>
        <div className="tabs" role="tablist" aria-labelledby="branch-heading">
          {branches.map(({ name }, index) => (
            <button type="button" role="tab" key={name} id={`branch-${index}`} aria-controls="branch-panel"
              aria-selected={selected === index} tabIndex={selected === index ? 0 : -1}
              ref={node => { tabs.current[index] = node; }}
              onClick={() => setSelected(index)} onKeyDown={event => move(event, index)}>
              {name}
              {selected === index && <motion.span className="tab-line" layoutId="branch-line" transition={transition} />}
            </button>
          ))}
        </div>
      </div>
      <div className="paper mt-8" id="branch-panel" role="tabpanel" tabIndex={0} aria-labelledby={`branch-${selected}`}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={branch.name} className="branch-content"
            initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}>
            <div>
              <h3 className="subhead" lang="en">{branch.name}</h3>
              <p className="copy mt-4">{branch.description}</p>
              <p className="group-note"><UsersRound size={16} aria-hidden />{groupNote}</p>
            </div>
            <div className="branch-focus">
              <ul className="mb-6 grid gap-3">
                {branch.focus.map(item => <li className="flex items-center gap-3 font-medium" key={item}>
                  <Check className="text-red-club" size={18} aria-hidden />{item}
                </li>)}
              </ul>
              <ChatLink className="w-full justify-center sm:w-auto" href={whatsappLink(branch.name)} label="WhatsApp'tan Bilgi Al" />
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </>
  );
}
