"use client";

import { useState } from "react";
import type { ReactNode } from "react";
import {
  CalendarClock,
  Check,
  Copy,
  FileText,
  Folder,
  ListChecks,
  Video,
} from "lucide-react";

const SESSION_1_FOLDER_URL =
  "https://drive.google.com/drive/folders/1-kJu57RgzgBUAOK3UPWCNHqw5TG7yQOX";
const SESSION_2_FOLDER_URL =
  "https://drive.google.com/drive/folders/1KO9EllHBlB9aiEGKwUAOQBzz7aiO4R0h";

const QUIZ_URL = "https://ha-reqforge.vercel.app/form/pub_v2s9tw77";

const MEET_URL = "https://meet.google.com/urr-twvx-kbs";

const PROMPT_1 = `I am creating an app, and you are my planning assistant. Do not write any code yet.

Step 1 — Ask me what app I want to build. Ask me in two ways:
- Give me options to choose from (a list I can pick from, like radio buttons).
- Give me a free-text option where I can describe my app in my own words.

Step 2 — Ask me the basic questions that apply to every app: what is the app for, who will use it, what problem does it solve, what are the main things it must do, and what should it NOT do?

Step 3 — Based on my answers, ask me more detailed questions, one topic at a time. Each question must be clear and specific — like a cue card: one topic, with everything I need to answer about it.

Step 4 — Ask me whether I am technical or non-technical, and what my level is. If I am non-technical, explain every technical term in plain words, and help me choose: give me simple options with the pros and cons of each in plain language. Never decide a technical thing for me without asking.

Step 5 — Keep asking until you have enough information. Then create these five documents, ONE BY ONE, in this order, and wait for my approval before starting the next one:
1. Project Charter
2. Business Requirements Document (BRD)
3. Product Requirements Document (PRD)
4. Technical Feasibility and Architecture Document
5. Product Execution Plan

Rules for all of this:
- The agent implements only. All decisions are made by me.
- Ask before you decide anything.
- I will save each document in the project folder.`;

const PROMPT_2 = `We are building my app in phases. The agent is my implementation tool — it builds, I decide.

For the FIRST phase, use the Product Execution Plan. After that, use the agent's report below.

Here is the agent's report for the phase it just finished:
[paste the report here]

Your job, in this order:

1. Check for gaps. Read the report carefully. Is anything from this phase missing, incomplete, or wrong? If yes, write clear instructions for the agent to fix this same phase. Do NOT move to the next phase.

2. Check for decisions. If there is no gap, is there any decision I need to make before the next phase? If yes, ask me the question and help me choose. Remember my technical level — if I am non-technical, explain the options in plain words with pros and cons.

3. Generate the next phase. If there is no gap and no decision needed, write the next phase as clear, step-by-step instructions for the agent to implement.

I will give your phase to the agent, and we will repeat this loop until the app is done.`;

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      type="button"
      onClick={copy}
      className="inline-flex items-center gap-2 px-4 py-2 text-sm font-mono font-bold rounded-xl bg-sky-600 hover:bg-sky-500 dark:bg-cyan-600 dark:hover:bg-cyan-500 text-white shadow-sm transition-colors"
    >
      {copied ? (
        <Check className="w-4 h-4" />
      ) : (
        <Copy className="w-4 h-4" />
      )}
      {copied ? "Copied!" : "Copy prompt"}
    </button>
  );
}

function PromptCard({
  title,
  detail,
  text,
}: {
  title: string;
  detail: string;
  text: string;
}) {
  return (
    <div className="rounded-2xl border border-slate-200/90 dark:border-slate-800/80 bg-slate-50 dark:bg-[#0B101D] p-4 sm:p-5 space-y-3">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-sm font-bold font-mono text-slate-900 dark:text-white">
            {title}
          </h3>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            {detail}
          </p>
        </div>
        <CopyButton text={text} />
      </div>
      <pre className="whitespace-pre-wrap rounded-xl border border-slate-200/90 dark:border-slate-800/80 bg-white dark:bg-[#070A11] p-4 text-[13px] leading-relaxed text-slate-600 dark:text-slate-300 font-sans">
        {text}
      </pre>
    </div>
  );
}

export default function Dashboard({
  session1Content,
}: {
  session1Content: ReactNode;
}) {
  const [active, setActive] = useState<"1" | "2">("2");

  return (
    <div className="space-y-6">
      {/* Session dashboard */}
      <section className="p-4 sm:p-6 rounded-2xl bg-white/90 dark:bg-[#0B101D] border border-slate-200/90 dark:border-slate-800/80 shadow-sm space-y-4">
        <div className="flex items-center gap-2">
          <CalendarClock className="w-5 h-5 text-sky-600 dark:text-cyan-400" />
          <h2 className="text-base sm:text-lg font-bold font-mono text-slate-900 dark:text-white">
            Your sessions
          </h2>
        </div>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Pick a session to see what it covers, what you need, and the files
          for it.
        </p>

        {/* Session tabs */}
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setActive("1")}
            className={`px-4 py-2 text-sm font-mono font-bold rounded-full border transition-colors ${
              active === "1"
                ? "bg-sky-600 dark:bg-cyan-600 text-white border-sky-600 dark:border-cyan-600"
                : "bg-white dark:bg-[#0B101D] text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-700 hover:border-sky-500 dark:hover:border-cyan-500"
            }`}
          >
            Session 1 · Trial — 25 Nov
          </button>
          <button
            type="button"
            onClick={() => setActive("2")}
            className={`px-4 py-2 text-sm font-mono font-bold rounded-full border transition-colors ${
              active === "2"
                ? "bg-sky-600 dark:bg-cyan-600 text-white border-sky-600 dark:border-cyan-600"
                : "bg-white dark:bg-[#0B101D] text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-700 hover:border-sky-500 dark:hover:border-cyan-500"
            }`}
          >
            Session 2 · AI Agents — 6 Dec
          </button>
        </div>

        {/* Session 1 panel */}
        {active === "1" && (
          <div className="space-y-4">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-600 dark:text-slate-400">
                <span>Wednesday 25 November 2026</span>
                <span>Discussion session</span>
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                We talked through the ideas in detail: what AI is, how a
                chatbot differs from an agent, Hanzla&apos;s build method, how
                to write good prompts, and the idea of an admin task tool you
                could build one day. No app was created, started, or built.
              </p>
              <ul className="list-disc space-y-1.5 pl-5 text-sm text-slate-600 dark:text-slate-400">
                <li>AI basics, chatbot vs agent, GitHub, open source and local models</li>
                <li>Hanzla&apos;s build method — chatbot first, five documents, the phase loop</li>
                <li>Prompting — 9 types of prompts, 10 techniques, and the 5-part formula</li>
              </ul>
              <div className="flex flex-wrap gap-2 pt-1">
                <a
                  href={SESSION_1_FOLDER_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 text-sm font-mono font-bold rounded-xl border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-sky-500 dark:hover:border-cyan-500 transition-colors"
                >
                  <Folder className="w-4 h-4" />
                  Session 1 files in Drive
                </a>
                <a
                  href={QUIZ_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 text-sm font-mono font-bold rounded-xl border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-sky-500 dark:hover:border-cyan-500 transition-colors"
                >
                  <ListChecks className="w-4 h-4" />
                  Session 1 quiz — 20 questions
                </a>
              </div>
            </div>

            {/* Session 1 details: plan, notes, setup */}
            {session1Content}
          </div>
        )}

        {/* Session 2 panel */}
        {active === "2" && (
          <div className="space-y-4">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-600 dark:text-slate-400">
                <span>Sunday 6 December 2026</span>
                <span>Google Meet</span>
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                This session is about AI Agents — and we start building your
                admin task tool for real. You type everything yourself, and all
                the code goes into your own GitHub.
              </p>
              <ol className="space-y-3">
                <li className="text-sm text-slate-600 dark:text-slate-400">
                  <span className="font-semibold text-slate-900 dark:text-white">
                    1. Setup.
                  </span>{" "}
                  You create a new project in GitHub, a folder on your computer,
                  and one dedicated ChatGPT project for this app. Then we give
                  the chatbot the full context with the starter prompt below.
                </li>
                <li className="text-sm text-slate-600 dark:text-slate-400">
                  <span className="font-semibold text-slate-900 dark:text-white">
                    2. Decisions.
                  </span>{" "}
                  The chatbot asks us about the tech stack, the business rules,
                  and the other things a good app needs — and we decide together.
                  It never decides for you.
                </li>
                <li className="text-sm text-slate-600 dark:text-slate-400">
                  <span className="font-semibold text-slate-900 dark:text-white">
                    3. Documents.
                  </span>{" "}
                  The chatbot creates the five documents one by one — Project
                  Charter, BRD, PRD, Technical Feasibility and Architecture
                  Document, Product Execution Plan — and you save each one in
                  the project folder.
                </li>
                <li className="text-sm text-slate-600 dark:text-slate-400">
                  <span className="font-semibold text-slate-900 dark:text-white">
                    4. Build.
                  </span>{" "}
                  One phase at a time: the agent builds it and writes a report,
                  the chatbot checks the report for gaps, and then we move to
                  the next phase.
                </li>
              </ol>
              <div className="flex flex-wrap gap-2 pt-1">
                <a
                  href={MEET_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 text-sm font-mono font-bold rounded-xl bg-sky-600 hover:bg-sky-500 dark:bg-cyan-600 dark:hover:bg-cyan-500 text-white shadow-sm transition-colors"
                >
                  <Video className="w-4 h-4" />
                  Join the meeting
                </a>
                <a
                  href={SESSION_2_FOLDER_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 text-sm font-mono font-bold rounded-xl border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-sky-500 dark:hover:border-cyan-500 transition-colors"
                >
                  <FileText className="w-4 h-4" />
                  Session 2 notes (PDF)
                </a>
                <a
                  href={SESSION_2_FOLDER_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 text-sm font-mono font-bold rounded-xl border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-sky-500 dark:hover:border-cyan-500 transition-colors"
                >
                  <Video className="w-4 h-4" />
                  Session 2 presentation (PDF)
                </a>
              </div>
            </div>

            {/* Universal prompts — Session 2 only */}
            <div className="space-y-4 pt-2">
              <div>
                <h3 className="text-sm font-bold font-mono text-slate-900 dark:text-white">
                  Your prompts — for every app
                </h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                  These two prompts work for every app you build, not just this
                  one. Press{" "}
                  <span className="font-semibold text-slate-900 dark:text-white">
                    Copy prompt
                  </span>{" "}
                  and paste it into ChatGPT when we start. The first one plans
                  the app with you; the second one runs the build, one phase at
                  a time.
                </p>
              </div>

              <PromptCard
                title="Prompt 1 — Start of every app"
                detail="Paste this into ChatGPT when you start a new app. It asks you about the app, asks whether you are technical or not, and then creates the five documents one by one."
                text={PROMPT_1}
              />
              <PromptCard
                title="Prompt 2 — The phase loop"
                detail="Paste this into ChatGPT with the agent's report after every phase. It checks for gaps, asks you about any decision needed, and then writes the next phase."
                text={PROMPT_2}
              />
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
