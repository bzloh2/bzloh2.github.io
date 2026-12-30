const $ = (s) => document.querySelector(s),
  side = $("aside"),
  field = $("input");
const sections = ["About me", "Experience", "Entrepreneurship", "Education", "Skills"];
const paths = [
  "M4 21V18Q12 10 20 18V21M8 7a4 4 0 1 0 8 0a4 4 0 1 0 -8 0",
  "M3 7H21V20H3ZM9 7V4H15V7M3 12H21",
  "M12 2L15 9L22 12L15 15L12 22L9 15L2 12L9 9Z",
  "M2 9L12 4L22 9L12 14ZM6 12V17L12 20L18 17V12",
  "M8 6L2 12L8 18M16 6L22 12L16 18M14 4L10 20",
  "M2 5H22V19H2ZM2 5L12 13L22 5",
  "M3 3H21V21H3ZM3 16L9 10L21 20",
  "M3 5H16V19H3ZM16 10L22 6V18L16 14Z",
  "M3 18L10 11L14 15L21 6M14 6H21V13",
  "M12 3V16M6 10L12 16L18 10M3 17V21H21V17",
];
const icon = (d) =>
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"><path d="' +
  d +
  '"/></svg>';
const nav = $("#site-nav");
const links = [...nav.querySelectorAll(".site-nav-link")];
nav.className = "";
for (const link of links) {
  link.className = "";
  link.textContent = link.textContent.slice(link.textContent.indexOf(" ") + 1);
}
nav.replaceChildren(...links);
$("header").append(nav);
const pages = links.slice(2).map((link) => link.textContent);
const urls = links.slice(2).map((link) => link.pathname.split("/")[1]);
$("#topics").innerHTML = sections
  .map(
    (s, i) =>
      '<a href="#' + document.querySelectorAll("#resume section")[i].id + '">' + icon(paths[i]) + s + "</a>",
  )
  .join("");

$("#links").innerHTML = pages
  .map((s, i) => '<a href="/' + urls[i] + '/">' + icon(paths[i + 5]) + s + "</a>")
  .join("");
$("[data-i]").insertAdjacentHTML("afterbegin", icon($("[data-i]").dataset.i));
const topics = [
  [
    "Contact",
    /linkedin|linked in|contact|email|reach|available|availability|connect|meeting|schedule/,
    "You can find me on LinkedIn or send me an email.",
    "contact",
  ],
  ["Identity", /actually brian|really brian|are you brian|real brian/, "I think so?", "about"],
  ["Coding", /good at (coding|programming)|can .*code\b/, "Is Claude AI?", "skills"],
  [
    "Claude",
    /claude.*(everything|all)|everything.*claude/,
    "Of course not. I answered this myself.",
    "about",
  ],
  [
    "Replacement",
    /ai.*replace|replace.*ai/,
    "Of course not. You can’t spell Brian without AI.\n\n…Wait.",
    "about",
  ],
  ["Joke", /joke|make me laugh/, "Send me an offer letter.", "contact"],
  [
    "Red flag",
    /red flag/,
    "He built an AI chatbot to answer questions about himself and still insists he’s a people person.",
    "about",
  ],
  [
    "Leaving Meta",
    /(?:leave|left|quit|depart|stop working|no longer).*meta|meta.*(?:leave|exit|departure)/,
    "Happy to share more about that over a meeting. Shoot me an email!",
    "contact",
  ],
  [
    "Dream job",
    /dream job|ideal (job|role)|looking for.*(job|role)|job.*looking for/,
    "Hopefully the one you’re about to offer me.",
    "contact",
  ],
  [
    "Weakness",
    /weakness|weak point/,
    "Probably spending too much time thinking about how I could make something better. I mean, I turned my resume into a chatbot.",
    "about",
  ],
  [
    "Proudest moment",
    /proud|biggest (achievement|accomplishment)/,
    "Honestly, probably being able to see something I’ve worked on used by millions of people. It’s a pretty cool feeling.",
    "experience",
  ],
  [
    "Difference",
    /different|stand out|sets? .*apart|unique/,
    "Well, for one, I actually like talking to people.\n\nI love working with others and bouncing ideas off each other. Being a growth engineer, I also really enjoy testing those ideas, looking at the data, and seeing if we actually made the product better.",
    "experience",
  ],
  [
    "Favorite project",
    /favou?rite project/,
    "Honestly, anything involving AI lately. Just look at what I decided to do with my resume.",
    "about",
  ],
  [
    "Outside work",
    /hobb|free time|weekend|outside|for fun|pickleball|basketball/,
    "I create content, play basketball, pickleball, and pretty much any sport I can get my hands on.\n\nIf you’re in New York and need another player, hit me up.",
    "/socialmedia/",
  ],
  ["Who", /who (is|are)|who[’']s brian/, "I’m me.", "about"],
  [
    "Hiring",
    /\b(hire|hiring|employ|recruit|candidate|interview|good fit|great fit|stand out|sets? .*apart|bring to|join our team|why brian|choose|pick you)\b/,
    "If you take a look at my resume, you’ll see that I have the experience of an engineer and the mindset of an entrepreneur. I’m also very focused on whatever I put my mind to.\n\nIf that’s not enough, shoot me an email and let’s schedule some time. I’d love to talk about what I can do for your company.",
    "experience",
  ],
  [
    "Strengths",
    /good at|best at|excel|strength|speciali|strong suit|superpower|what can .*do|what do you do|what does .*do/,
    "I have strong product sense. I’m good at figuring out what customers want and making it easy for them to get it. I use data from experiments to see what works, then focus on the engineering details that make the experience fast and reliable.",
    "skills",
  ],
  ["Resume", /r[eé]sum[eé]|\bcv\b/, "", "about"],
  [
    "Fun facts",
    /fun fact|hobb|free time|weekend|outside|surpris|interesting|for fun/,
    "I play pickleball. If you’re in New York and need another player, hit me up.",
    "/gallery/",
  ],
  [
    "Meta",
    /\bmeta\b|facebook|instagram|qr code/,
    "You know when you forget your Facebook password and have to recover your account? I worked on that.\n\nAlso, if you’ve ever logged into Instagram on your TV using a QR code, I worked on that too.",
    "experience",
  ],
  [
    "AI work",
    /\bai\b|agentic|agents|claude|codex/,
    "I mean… look at my portfolio. Obviously, I love AI.",
    "experience",
  ],
  [
    "Capital One",
    /capital one|aws|docker/,
    "At Capital One, I automated Docker releases and cut release time by 40%. I also built a React dashboard so operators could switch AWS services between regions.",
    "experience",
  ],
  ["Experience", /experience|career|job|work history|epic|worked|background/, "", "experience"],
  ["Agency", /agency|entrepreneur|sweeties|business|founder/, "", "entrepreneurship"],
  ["Education", /education|school|study|studied|degree|college|university/, "", "education"],
  ["Skills", /skill|stack|language|framework|technology|tools|programming/, "", "skills"],
  ["Photography", /photo|gallery|camera/, "", "/gallery/"],
  ["Videos", /video|film|tiktok/, "", "/videos/"],
  ["Marketing", /marketing|campaign/, "", "/marketing/"],
  ["Social", /social/, "", "/socialmedia/"],
  ["Projects", /project|download|smush|built|macos/, "", "/downloads/"],
  ["About", /about|who|where|based|live|location|^brian$/, "", "about"],
];
function reset() {
  field.value = "";
  $("#result").hidden = true;
  scrollTo(0, 0);
  field.focus({ preventScroll: true });
  field.select();
}
function ask(q) {
  if (!q.trim()) return;
  const match = topics.find(([, pattern]) => pattern.test(q.trim().toLowerCase()));
  const [topic, , message, destination] = match || [
    "Other",
    null,
    "That’s above my pay grade. I think you’re going to have to ask the real Brian.",
    "contact",
  ];
  $("#query").textContent = q;
  const reply = $("#reply");
  reply.textContent = message || "Here’s my resume.";
  if (topic === "Contact") {
    const linkedin = document.createElement("a");
    linkedin.href = "https://www.linkedin.com/in/bzloh/";
    linkedin.textContent = "LinkedIn";
    reply.replaceChildren("You can find me on ", linkedin, " or send me an email.");
  } else if (!message && topic !== "Resume") {
    const link = document.createElement("a");
    link.href = destination.startsWith("/") ? destination : "#" + destination;
    link.textContent = destination.startsWith("/") ? "Explore " + topic + " ↗" : "View " + topic + " ↓";
    reply.replaceChildren(link);
  }
  $(".reply-links a").href = "mailto:brianzloh@gmail.com" +
    (/meeting|schedule/i.test(q) ? "?subject=Schedule%20a%20Meeting" : "");
  $("#result").hidden = false;
  $("#result").scrollIntoView({
    behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
  });
}

$("form").onsubmit = (e) => {
  e.preventDefault();
  ask(field.value.trim() || field.placeholder);
};
document.querySelectorAll("[data-q]").forEach(
  (a) =>
    (a.onclick = (e) => {
      e.preventDefault();
      ask(a.dataset.q);
    }),
);
const engineeringQuestions = [
  "What did Brian build at Meta?",
  "What makes Brian different from other engineers?",
  "What is Brian good at?",
  "How does Brian use AI?",
  "What’s Brian’s favorite project?",
  "What did Brian work on at Capital One?",
  "What’s Brian’s proudest accomplishment?",
];
let previousQuestion;
$("#lucky").onclick = () => {
  const choices = engineeringQuestions.filter((q) => q !== previousQuestion);
  previousQuestion = choices[Math.floor(Math.random() * choices.length)];
  ask(previousQuestion);
};
const toggle = $("#menu");
const mobile = matchMedia("(max-width: 660px)");
const shade = $("#shade");
const closeMenu = $("#close-menu");
let desktopOpen = true;

function setSidebar(open) {
  if (!mobile.matches) desktopOpen = open;
  side.hidden = !open;
  shade.hidden = !mobile.matches || !open;
  $("main").inert = !shade.hidden;
  toggle.setAttribute("aria-expanded", String(open));
  toggle.title = open ? "Hide sidebar" : "Show sidebar";
  toggle.setAttribute("aria-label", toggle.title);
  if (!shade.hidden) closeMenu.focus({ preventScroll: true });
}

function dismissMenu() {
  setSidebar(false);
  toggle.focus({ preventScroll: true });
}

toggle.onclick = () => setSidebar(side.hidden);
shade.onclick = closeMenu.onclick = dismissMenu;
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !shade.hidden) dismissMenu();
});
side.addEventListener("click", (event) => {
  if (mobile.matches && event.target.closest("a, button") && !side.hidden) setSidebar(false);
}, true);
function syncSidebar() {
  setSidebar(!mobile.matches && desktopOpen);
}
mobile.addEventListener("change", syncSidebar);
syncSidebar();
