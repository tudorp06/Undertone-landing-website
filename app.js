"use strict";

const header = document.querySelector("[data-header]");
const navToggle = document.querySelector("[data-nav-toggle]");
const navLinks = document.querySelector("[data-nav-links]");
const tiltStage = document.querySelector("[data-tilt]");
const voiceButton = document.querySelector("[data-voice-button]");
const voiceMessage = document.querySelector("[data-voice-message]");
const waitlistForm = document.querySelector("[data-waitlist-form]");
const waitlistStatus = document.querySelector("[data-waitlist-status]");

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
    avatar: "DO",
    author: "David Ornstein",
    handle: "@David_Ornstein · 12m",
    mark: "assets/x-logo.png",
    markAlt: "X",
    title: "",
    post:
      "🚨 EXCL: Arsenal exploring move to sign Vinicius Junior from Real Madrid. #AFC interest early stage + clubs not yet in talks but idea approved at all levels. Much rests on contract process as no breakthrough yet & #RMFC do not want free exit\n@TheAthleticFC",
    meta: "1.2K replies · 14K likes",
    read: "Breaking, but heavily hedged",
    summary:
      "The post opens with an exclusive claim and then qualifies almost every part of it, so the interest is real while the deal is nowhere near done.",
    replies: {
      natural: [
        "ornstein doesn’t post smoke so something’s there. still can’t picture it actually happening",
        "so we asked, madrid said pay up, and that’s the whole story. got it",
        "“not yet in talks” is the part everyone is about to skip past"
      ],
      analytical: [
        "no release clause and madrid wanting a fee means this ends at the valuation, same as every one of these",
        "the only realistic route is him letting the contract run down, and that’s years away from mattering",
        "approved at all levels just means the board wouldn’t block it. that’s a long way from a bid"
      ],
      supportive: [
        "being in the conversation for a player like this at all is mad compared to five years ago",
        "no harm in asking. worst case madrid say no and we get on with it",
        "would take it obviously, and I’m glad we’re at least aiming here now"
      ],
      creative: [
        "arsenal rang and madrid let it go to voicemail",
        "this is the annual july story that eats three weeks of my life and ends in nothing",
        "somewhere a scout wrote “he’s quite good” and it turned into an exclusive"
      ],
      funny: [
        "early stage means someone in recruitment googled his release clause",
        "madrid don’t want a free exit. incredible reporting there",
        "we can’t sign a left back but sure, vinicius"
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
        "we ran the same test and landed on 21 days. boring answer but it held both numbers",
        "did conversion actually drop or did it just move later? 14 days might be pushing people past whatever window you’re measuring",
        "11% is a lot to give up. I’d go back to 30 and find the urgency somewhere else"
      ],
      analytical: [
        "you’re comparing cohorts that had different amounts of time to buy. look at 60-day conversion from signup for both, not conversion inside the trial",
        "activation up and paid down usually means people finish setup but never reach the thing they’d pay for. how far apart are those two events?",
        "segment it before you decide. if the drop is concentrated in bigger accounts, that’s evaluation time, not pricing"
      ],
      supportive: [
        "the result stings but this is a clean test. you found something that moves both numbers and now you can tune it",
        "most teams never measure this properly so you’re already ahead. try 21 and run it again",
        "worth saying you learned that getting started and being ready to pay aren’t the same moment. that’s useful"
      ],
      creative: [
        "sounds like they had time to set it up but not enough time to miss it once it was gone",
        "tie the end of the trial to what they’ve actually done instead of the calendar. we stopped guessing when we did that",
        "you built a speedrun and then wondered why nobody stayed for the credits"
      ],
      funny: [
        "congrats, you optimised the metric that doesn’t pay rent",
        "14 days of urgency and 0 days of anyone opening the product",
        "we tried 7 days once and learned what our support queue sounds like"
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
  navToggle?.setAttribute("aria-label", "Open navigation");
  navLinks?.classList.remove("is-open");
  document.body.classList.remove("nav-open");
}

// Renders hashtags and mentions as accent spans, the way the real platforms do.
function renderPostBody(target, text) {
  const nodes = [];

  text.split("\n").forEach((line, index) => {
    if (index > 0) {
      nodes.push(document.createElement("br"));
    }

    for (const token of line.split(/(\s+)/)) {
      if (/^[#@]\w/.test(token)) {
        const entity = document.createElement("span");
        entity.className = "post-entity";
        entity.textContent = token;
        nodes.push(entity);
      } else if (token) {
        nodes.push(document.createTextNode(token));
      }
    }
  });

  target.replaceChildren(...nodes);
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
  renderPostBody(demoElements.post, data.post);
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
        ...replies.map((reply) => {
          const item = document.createElement("li");

          const draft = document.createElement("div");
          draft.className = "reply-list__draft";

          const text = document.createElement("p");
          text.textContent = reply;

          const length = document.createElement("span");
          length.className = "reply-list__length";
          length.textContent = `${reply.length} characters`;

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

          draft.append(text, length);
          item.append(draft, button);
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
  navToggle.setAttribute(
    "aria-label",
    willOpen ? "Close navigation" : "Open navigation"
  );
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
    const response = await fetch(waitlistForm.action, {
      method: "POST",
      headers: { Accept: "application/json" },
      body: formData
    });
    const payload = await response.json().catch(() => ({}));
    if (!response.ok) {
      const fieldMessage = payload.errors?.[0]?.message;
      throw new Error(fieldMessage || "Could not join the waitlist. Please try again.");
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
