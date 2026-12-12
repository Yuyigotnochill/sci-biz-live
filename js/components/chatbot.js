/*
  What this controls: the floating "SCI-BIZ Assistant" chat widget on every page (button, panel, messages, quick replies).
  Edit this when: you change how the widget looks or behaves. The answers live in /js/data/chatbot-answers.js.
  It is a rule-based helper: no AI service and no internet needed. It is loaded automatically by js/core/navigation.js.
  It loads its own stylesheet (css/components/chatbot.css), so no page needs editing.
*/

import { getReply, welcomeMessage, quickReplies } from "../data/chatbot-answers.js";

const STYLE_URL = new URL("../../css/components/chatbot.css", import.meta.url).href;
const REDUCE_MOTION = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const MAX_LENGTH = 200;

const ICON_CHAT =
  '<svg class="chat__icon chat__icon--chat" viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/><path d="M8.5 11h.01M12 11h.01M15.5 11h.01"/></svg>';
const ICON_CLOSE =
  '<svg class="chat__icon chat__icon--close" viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
const ICON_SEND =
  '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

// Only allow links to our own pages or https links.
function safeHref(href = "") {
  if (/^https:\/\//i.test(href)) return href;
  return /^[a-z0-9_\-./?=&#%]+$/i.test(href) ? href : "";
}

function mount() {
  if (document.querySelector("[data-chatbot]")) return;

  const root = el("div", "chat");
  root.setAttribute("data-chatbot", "");
  root.innerHTML = `
    <div class="chat__panel" id="chat-panel" role="dialog" aria-label="SCI-BIZ Assistant" hidden>
      <div class="chat__head">
        <div>
          <p class="chat__title">SCI-BIZ Assistant</p>
          <p class="chat__sub">Quick answers about the event</p>
        </div>
        <button type="button" class="chat__close" aria-label="Close assistant">${ICON_CLOSE}</button>
      </div>
      <div class="chat__log" role="log" aria-live="polite" aria-label="Conversation"></div>
      <div class="chat__chips" aria-label="Suggested questions"></div>
      <form class="chat__form" autocomplete="off">
        <label class="chat__label" for="chat-input">Type your question</label>
        <input id="chat-input" class="chat__input" type="text" maxlength="${MAX_LENGTH}" placeholder="Ask about categories, rules…" />
        <button type="submit" class="chat__send" aria-label="Send question">${ICON_SEND}</button>
      </form>
    </div>
    <button type="button" class="chat__launcher" aria-expanded="false" aria-controls="chat-panel" aria-label="Open SCI-BIZ Assistant">
      ${ICON_CHAT}${ICON_CLOSE}
    </button>
  `;
  document.body.appendChild(root);

  const panel = root.querySelector(".chat__panel");
  const log = root.querySelector(".chat__log");
  const chipsBox = root.querySelector(".chat__chips");
  const form = root.querySelector(".chat__form");
  const input = root.querySelector(".chat__input");
  const launcher = root.querySelector(".chat__launcher");
  const closeBtn = root.querySelector(".chat__close");

  let open = false;
  let started = false;

  function scrollToEnd() {
    log.scrollTop = log.scrollHeight;
  }

  function setChips(list) {
    chipsBox.replaceChildren();
    list
      .slice(0, 6)
      .map((item) => (typeof item === "string" ? { label: item, query: item } : item))
      .forEach(({ label, query }) => {
        const button = el("button", "chat__chip", label);
        button.type = "button";
        button.dataset.chip = "";
        button.dataset.label = label;
        button.dataset.query = query;
        chipsBox.appendChild(button);
      });
  }

  function addUser(text) {
    log.appendChild(el("div", "chat__msg chat__msg--user", text));
    scrollToEnd();
  }

  function addBot(reply) {
    const message = el("div", "chat__msg chat__msg--bot");
    message.appendChild(el("p", "chat__text", reply.text));

    if (reply.links && reply.links.length) {
      const box = el("div", "chat__links");
      reply.links.forEach(({ label, href }) => {
        const safe = safeHref(href);
        if (!safe) return;
        const anchor = el("a", "chat__link", label);
        anchor.href = safe;
        if (/^https:\/\//i.test(safe)) {
          anchor.target = "_blank";
          anchor.rel = "noopener noreferrer";
        }
        box.appendChild(anchor);
      });
      if (box.children.length) message.appendChild(box);
    }

    log.appendChild(message);
    scrollToEnd();
    setChips(reply.chips || quickReplies);
  }

  function send(label, query) {
    const clean = String(label).trim().slice(0, MAX_LENGTH);
    if (!clean) return;

    addUser(clean);
    setChips([]);
    const reply = getReply(query || clean);

    const typing = el("div", "chat__msg chat__msg--bot chat__typing");
    typing.setAttribute("aria-hidden", "true");
    typing.innerHTML = "<span></span><span></span><span></span>";
    log.appendChild(typing);
    scrollToEnd();

    window.setTimeout(
      () => {
        typing.remove();
        addBot(reply);
      },
      REDUCE_MOTION ? 0 : 450
    );
  }

  function setOpen(next) {
    open = next;
    panel.hidden = !open;
    root.classList.toggle("is-open", open);
    launcher.setAttribute("aria-expanded", String(open));
    launcher.setAttribute("aria-label", open ? "Close SCI-BIZ Assistant" : "Open SCI-BIZ Assistant");
    if (open) {
      if (!started) {
        started = true;
        addBot(welcomeMessage);
      }
      input.focus();
    }
  }

  launcher.addEventListener("click", () => setOpen(!open));

  closeBtn.addEventListener("click", () => {
    setOpen(false);
    launcher.focus();
  });

  root.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && open) {
      setOpen(false);
      launcher.focus();
    }
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    send(input.value);
    input.value = "";
    input.focus();
  });

  chipsBox.addEventListener("click", (event) => {
    const chip = event.target.closest("[data-chip]");
    if (chip) send(chip.dataset.label, chip.dataset.query);
  });
}

function start() {
  const stylesheet = document.createElement("link");
  stylesheet.rel = "stylesheet";
  stylesheet.href = STYLE_URL;
  // Only show the widget once its styles have loaded, so it never appears unstyled.
  stylesheet.addEventListener("load", mount);
  stylesheet.addEventListener("error", () => {
    console.warn("[SCI-BIZ] css/components/chatbot.css was not found, so the assistant is hidden.");
  });
  document.head.appendChild(stylesheet);
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", start);
} else {
  start();
}