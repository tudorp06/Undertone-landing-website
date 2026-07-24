"use strict";

const header = document.querySelector("[data-header]");
const navToggle = document.querySelector("[data-nav-toggle]");
const navLinks = document.querySelector("[data-nav-links]");
const tiltStage = document.querySelector("[data-tilt]");
const voiceButton = document.querySelector("[data-voice-button]");
const voiceMessage = document.querySelector("[data-voice-message]");
const waitlistForm = document.querySelector("[data-waitlist-form]");
const waitlistStatus = document.querySelector("[data-waitlist-status]");
const apiBase = document
  .querySelector('meta[name="undertone-api-base"]')
  ?.content.replace(/\/$/, "");

const demoElements = {
  root: document.querySelector("[data-demo]"),
  tabs: [...document.querySelectorAll("[data-platform]")],
  tones: [...document.querySelectorAll("[data-tone]")],
  avatar: document.querySelector("[data-demo-avatar]"),
  author: document.querySelector("[data-demo-author]"),
  handle: document.querySelector("[data-demo-handle]"),
  mark: document.querySelector("[data-demo-platform-mark]"),
  title: document.querySelector("[data-demo-title]"),
  post: document.querySelector("[data-demo-post]"),
  meta: document.querySelector("[data-demo-meta]"),
  read: document.querySelector("[data-demo-read]"),
  summary: document.querySelector("[data-demo-summary]"),
  replies: document.querySelector("[data-demo-replies]"),
  generate: document.querySelector(".demo-generate")
};

const demoData = {
  x: {
    avatar: "UT",
    author: "United Transfer",
    handle: "@UnitedTransfer · 8m",
    mark: "assets/x-logo.png",
    markAlt: "X",
    title: "",
    post:
      "Another midfielder linked. Another “here we go” loading. Manchester United’s transfer window is turning into a full series.",
    meta: "218 replies · 1.8K likes",
    read: "Playful, but skeptical",
    summary:
      "The post jokes about repetitive transfer reporting while showing real interest in what happens next.",
    replies: {
      natural: [
        "At this point the transfer window needs its own season finale.",
        "The volume of links says plenty. The actual midfield plan still says very little.",
        "I’ll believe the next midfielder when the shirt photo drops."
      ],
      analytical: [
        "The number of links makes the lack of a clear midfield profile feel even more obvious.",
        "Interest is easy to report. The real question is how these targets fit the same plan.",
        "This window feels active, but activity and squad building are not automatically the same thing."
      ],
      supportive: [
        "At least the club finally seems serious about rebuilding the midfield.",
        "If even one of these links becomes the right signing, the team looks much healthier.",
        "The noise is exhausting, but the direction does feel more ambitious."
      ],
      creative: [
        "Manchester United’s midfield shortlist has more recurring characters than a prestige drama.",
        "Every refresh adds a midfielder and removes another hour from Fabrizio’s sleep.",
        "The transfer window is writing episodes faster than the club can cast them."
      ],
      funny: [
        "Fabrizio is about to invoice United for overtime.",
        "At this rate the midfield will need squad rotation before anyone signs.",
        "The next “here we go” should come with opening credits."
      ]
    }
  },
  reddit: {
    avatar: "r/",
    author: "r/SaaS",
    handle: "u/metricminded · 2h",
    mark: "assets/reddit-logo.png",
    markAlt: "Reddit",
    title: "Shorter trial improved activation, but hurt conversion.",
    post:
      "We cut our free trial from 30 days to 14. Activation improved, but paid conversion fell 11%. Would you keep the shorter trial or restore the full 30 days?",
    meta: "42 upvotes · 31 comments",
    read: "Curious and data-driven",
    summary:
      "The shorter trial creates urgency, but customers may not have enough time to reach the product’s core value before being asked to pay.",
    replies: {
      natural: [
        "I’d keep the urgency, but test 21 days before jumping all the way back to 30.",
        "The activation lift sounds good, but the conversion drop suggests users still need more time to see the value.",
        "Could you keep 14 days and extend it when someone reaches a meaningful activation event?"
      ],
      analytical: [
        "I’d compare conversion by activation milestone, not just trial length. The average may be hiding which users actually need more time.",
        "Activation improving while paid conversion falls suggests the shorter window changes behavior without improving perceived value.",
        "A 21-day trial or milestone-based extension would help isolate urgency from insufficient evaluation time."
      ],
      supportive: [
        "This is a useful result either way. You found a lever that changes behavior, and now you can tune it instead of guessing.",
        "I wouldn’t call the test a failure. It exposed the gap between getting started and feeling ready to pay.",
        "You have enough signal here for a clean follow-up test. Twenty-one days feels like a sensible next step."
      ],
      creative: [
        "Fourteen days got people moving. It just did not give enough of them time to arrive.",
        "The shorter trial fixed the starting gun, not the finish line.",
        "Maybe the trial should end when users experience value, not when the calendar says so."
      ],
      funny: [
        "Your users speedran onboarding and still asked for overtime.",
        "Fourteen days created urgency. Apparently it also created commitment issues.",
        "The trial got shorter and the decision somehow got longer."
      ]
    }
  }
};

let selectedPlatform = "x";
let selectedTone = "natural";

function setHeaderState() {
  header?.classList.toggle("is-scrolled", window.scrollY > 18);
}

function closeNavigation() {
  navToggle?.setAttribute("aria-expanded", "false");
  navLinks?.classList.remove("is-open");
  document.body.classList.remove("nav-open");
}

function renderDemoPost() {
  const data = demoData[selectedPlatform];
  demoElements.avatar.textContent = data.avatar;
  demoElements.author.textContent = data.author;
  demoElements.handle.textContent = data.handle;
  demoElements.mark.src = data.mark;
  demoElements.mark.alt = data.markAlt;
  demoElements.title.textContent = data.title;
  demoElements.title.hidden = !data.title;
  demoElements.post.textContent = data.post;
  demoElements.meta.textContent = data.meta;
  demoElements.read.textContent = data.read;
  demoElements.summary.textContent = data.summary;
}

function renderReplies(animate = true) {
  const replies = demoData[selectedPlatform].replies[selectedTone];
  const items = [...demoElements.replies.children];

  if (animate) {
    items.forEach((item) => item.classList.add("is-refreshing"));
  }

  window.setTimeout(
    () => {
      demoElements.replies.replaceChildren(
        ...replies.map((reply, index) => {
          const item = document.createElement("li");

          const number = document.createElement("span");
          number.textContent = String(index + 1).padStart(2, "0");

          const text = document.createElement("p");
          text.textContent = reply;

          const button = document.createElement("button");
          button.type = "button";
          button.textContent = "Inject";
          button.addEventListener("click", () => {
            for (const otherButton of demoElements.replies.querySelectorAll("button")) {
              otherButton.textContent = "Inject";
              otherButton.classList.remove("is-used");
            }
            button.textContent = "Ready";
            button.classList.add("is-used");
          });

          item.append(number, text, button);
          return item;
        })
      );
    },
    animate ? 180 : 0
  );
}

function selectPlatform(platform) {
  selectedPlatform = platform;

  for (const tab of demoElements.tabs) {
    const isSelected = tab.dataset.platform === platform;
    tab.classList.toggle("is-active", isSelected);
    tab.setAttribute("aria-selected", String(isSelected));
  }

  renderDemoPost();
  renderReplies();
}

function selectTone(tone) {
  selectedTone = tone;
  for (const button of demoElements.tones) {
    button.classList.toggle("is-active", button.dataset.tone === tone);
  }
}

function generateReplies() {
  demoElements.generate.disabled = true;
  demoElements.generate.classList.add("is-loading");
  demoElements.generate.textContent = "Reading the room…";

  window.setTimeout(() => {
    renderReplies();
    demoElements.generate.disabled = false;
    demoElements.generate.classList.remove("is-loading");
    demoElements.generate.textContent = "Generate replies";
  }, 520);
}

function setupReveals() {
  const revealElements = document.querySelectorAll(".reveal");

  if (
    !("IntersectionObserver" in window) ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    revealElements.forEach((element) => element.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.14 }
  );

  revealElements.forEach((element) => observer.observe(element));
}

function setupTilt() {
  if (
    !tiltStage ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    window.matchMedia("(pointer: coarse)").matches
  ) {
    return;
  }

  tiltStage.addEventListener("pointermove", (event) => {
    const bounds = tiltStage.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    tiltStage.style.transform = `perspective(1100px) rotateX(${y * -1.7}deg) rotateY(${x * 1.7}deg)`;
  });

  tiltStage.addEventListener("pointerleave", () => {
    tiltStage.style.transform = "";
  });
}

window.addEventListener("scroll", setHeaderState, { passive: true });
setHeaderState();

navToggle?.addEventListener("click", () => {
  const willOpen = navToggle.getAttribute("aria-expanded") !== "true";
  navToggle.setAttribute("aria-expanded", String(willOpen));
  navLinks.classList.toggle("is-open", willOpen);
  document.body.classList.toggle("nav-open", willOpen);
});

navLinks?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeNavigation);
});

demoElements.tabs.forEach((tab) => {
  tab.addEventListener("click", () => selectPlatform(tab.dataset.platform));
});

demoElements.tones.forEach((button) => {
  button.addEventListener("click", () => selectTone(button.dataset.tone));
});

demoElements.generate?.addEventListener("click", generateReplies);

voiceButton?.addEventListener("click", () => {
  voiceButton.textContent = "Voice example added";
  voiceMessage.textContent = "That’s it. Future replies start closer to you.";
  window.setTimeout(() => {
    voiceButton.textContent = "Add voice example";
    voiceMessage.textContent = "Paste a few. Undertone learns the pattern.";
  }, 2200);
});

waitlistForm?.addEventListener("submit", async (event) => {
  event.preventDefault();
  const submitButton = waitlistForm.querySelector('button[type="submit"]');
  const formData = new FormData(waitlistForm);
  const email = String(formData.get("email") || "").trim();
  const website = String(formData.get("website") || "").trim();

  if (!email || !waitlistForm.checkValidity()) {
    waitlistStatus.textContent = "Enter a valid email address.";
    waitlistStatus.dataset.state = "error";
    waitlistForm.querySelector('input[name="email"]')?.focus();
    return;
  }

  submitButton.disabled = true;
  submitButton.textContent = "Joining…";
  waitlistStatus.textContent = "Adding you to early access…";
  waitlistStatus.dataset.state = "loading";

  try {
    if (!apiBase) {
      throw new Error("The waitlist is not connected yet.");
    }
    const response = await fetch(`${apiBase}/api/waitlist`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, website })
    });
    const payload = await response.json().catch(() => ({}));
    if (!response.ok) {
      throw new Error(payload.detail || "Could not join the waitlist.");
    }

    waitlistForm.reset();
    waitlistForm.classList.add("is-complete");
    submitButton.textContent = "You're in";
    waitlistStatus.textContent = "You're on the list. We'll keep it useful.";
    waitlistStatus.dataset.state = "success";
  } catch (error) {
    submitButton.disabled = false;
    submitButton.textContent = "Join waitlist";
    waitlistStatus.textContent = error.message;
    waitlistStatus.dataset.state = "error";
  }
});

document.querySelector("[data-year]").textContent = new Date().getFullYear();

renderDemoPost();
renderReplies(false);
setupReveals();
setupTilt();
