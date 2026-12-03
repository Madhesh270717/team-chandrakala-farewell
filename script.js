const PASSWORD = "team chandrakala";
const memoryPhotos = [
  { file: "camp-memories-01.jpeg", caption: "Moments worth keeping", alt: "A moment from the team's training days" },
  { file: "camp-memories-02.jpeg", caption: "Learning together", alt: "The team learning together" },
  { file: "camp-memories-03.jpeg", caption: "A day to remember", alt: "A shared memory from the training" },
  { file: "team-presentation-01.jpeg", caption: "Sharing what we learned", alt: "The team presenting in the classroom" },
  { file: "team-presentation-02.jpeg", caption: "Together, as a team", alt: "Team members gathered after their presentation" }
];
const videos = ["camp-memories-04.mp4", "camp-memories-05.mp4", "camp-memories-06.mp4"];
const $ = (id) => document.getElementById(id);
const gate = $("gate"), gift = $("gift"), reveal = $("reveal");
const music = $("farewellMusic"), toast = $("toast");
$("passwordForm").addEventListener("submit", (e) => {
  e.preventDefault();
  if ($("passwordInput").value.trim().toLowerCase() !== PASSWORD) {
    $("passwordError").textContent = "That isn't the right password. Please try again.";
    $("passwordInput").select(); return;
  }
  $("passwordError").textContent = "";
  gate.classList.add("hidden"); gift.classList.remove("hidden"); window.scrollTo(0,0);
});
$("openGift").addEventListener("click", () => {
  const btn = $("openGift"); if (btn.classList.contains("opening")) return;
  btn.classList.add("opening");
  music.play().then(()=>showToast("A little music for the memories ♫"))
    .catch(()=>showToast("Add your MP3 song to assets to enable the soundtrack."));
  setTimeout(() => {
    gift.classList.add("hidden"); reveal.classList.remove("hidden");
    renderGallery(); window.scrollTo(0,0); confetti();
  }, 1450);
});

const learningCards = [{"number": "01", "tag": "SELF-AWARENESS", "title": "The Johari Window", "lead": "Understand yourself through the way you see yourself and the way others see you.", "points": [["Open Area", "Known to yourself and known to others."], ["Blind Spot", "Known to others, but not yet known to yourself."], ["Hidden Area", "Known to yourself, but not shared with others."], ["Unknown Area", "Not yet known to yourself or to others."]], "quote": "“Tell me about yourself.”"}, {"number": "02", "tag": "PERSONAL GROWTH", "title": "Recognise Your Strengths", "lead": "A reflection on personal strengths, interests and areas to improve.", "points": [["Strengths", "Kindness, creativity and adaptability."], ["Areas to Improve", "Emotional regulation and self-confidence."], ["Interests", "Art, music, painting and sketching."], ["Learning Interest", "Practical experience in psychology."]], "quote": "Self-awareness is the first step towards growth."}, {"number": "03", "tag": "COMMUNICATION", "title": "Active Listening", "lead": "Listen with the intention of understanding, not simply with the intention of replying.", "points": [["Understand First", "Make an effort to understand the other person."], ["Be Understood", "Express your thoughts clearly after listening."], ["Remember", "“Seek first to understand, then to be understood.”"]], "quote": "Good communication begins with thoughtful listening."}, {"number": "04", "tag": "COMMUNICATION", "title": "Barriers to Communication", "lead": "Recognising communication barriers helps us respond with greater clarity and empathy.", "points": [["Physical", "Distractions or environmental barriers."], ["Semantic", "Differences in meaning or interpretation of words."], ["Psychological", "Emotions, assumptions or mental barriers."], ["Cultural", "Differences in backgrounds and customs."], ["Technological", "Issues with communication tools or devices."], ["Perceptual & Organisational", "Different viewpoints or workplace structures."]], "quote": "Clear communication requires awareness from both sides."}, {"number": "05", "tag": "PRESENTATION SKILLS", "title": "The OBC Framework", "lead": "A simple structure for making presentations clear, engaging and memorable.", "points": [["Opening · 10–15 seconds", "Start with a hook: a question, quote or striking fact. Stories are powerful."], ["Body · 35–45 seconds", "Deliver the core message with two or three supporting points and examples."], ["Closing · 10–15 seconds", "End with a memorable takeaway or a clear vision."]], "quote": "A strong opening earns attention; a strong closing stays in memory."}, {"number": "06", "tag": "PRODUCTIVITY", "title": "Work Smarter, Not Just Harder", "lead": "Efficiency, effectiveness and productivity work together when we manage our time and priorities.", "points": [["Set Priorities", "Prepare a priority list: reports, project updates, presentations, data collection and client meetings."], ["Use Time Limits", "Give tasks a fixed time and focus within that limit."], ["Beat Procrastination", "Break pending work into smaller tasks and complete them on time."], ["Practise Chunking", "Divide large work into smaller, manageable tasks."]], "quote": "Stop · Start · Continue — reflect on the habits that shape your work."}, {"number": "07", "tag": "CAREER READINESS", "title": "A Confident Self-Introduction", "lead": "A clear introduction helps others understand who you are and what you bring.", "points": [["Begin with Your Name", "Introduce yourself with a calm, confident opening."], ["Current Education", "Mention what you are currently studying."], ["Technical Skills", "Highlight relevant skills such as programming languages and tools."], ["Resume Essentials", "Keep your career objective and resume details clear and relevant."]], "quote": "Be clear, relevant and confident when you introduce yourself."}, {"number": "08", "tag": "ENGLISH & GRAMMAR", "title": "Build Strong Language Basics", "lead": "The notes covered foundational grammar concepts used in everyday and professional communication.", "points": [["Parts of Speech", "Nouns, pronouns, verbs, adverbs and prepositions."], ["Base Verb", "The base verb is the original form of a verb."], ["Do / Does", "After “do” or “does”, use the base form of the verb."], ["Has / Have", "The notes distinguish “has” for singular subjects and “have” for plural subjects, with “I” and “you” also using “have”."]], "quote": "Strong language skills help communicate ideas with confidence."}, {"number": "09", "tag": "ENGLISH & GRAMMAR", "title": "Understanding Tenses", "lead": "Practise expressing actions across different points in time.", "points": [["Simple Present", "For habits, routines and general facts."], ["Past Tense", "For actions that happened earlier."], ["Future Tense", "For actions expected to happen later."], ["Perfect Forms", "The notes include forms such as “have completed”, “had started” and “will have finished”."], ["Time Expressions", "The notes also highlight the use of “since” and “for”."]], "quote": "Choose the tense that makes the timing of your message clear."}, {"number": "10", "tag": "PROFESSIONAL COMMUNICATION", "title": "Communicate with Purpose", "lead": "Professional communication is respectful, concise, formal and result-oriented.", "points": [["Respect", "Communicate with consideration for others."], ["Be Concise", "Keep your message focused and easy to understand."], ["Be Formal", "Choose language appropriate to the professional setting."], ["Be Result-Oriented", "Keep the intended outcome clear."], ["Constructive Talk", "Focus conversations on useful, forward-looking outcomes."]], "quote": "Say what matters, with clarity and respect."}, {"number": "11", "tag": "INTERVIEW SKILLS", "title": "The STAR Approach", "lead": "A structured way to present examples when answering behavioural interview questions.", "points": [["Situation", "Set the context for the example."], ["Task", "Explain the responsibility or challenge."], ["Action", "Describe what you personally did."], ["Result", "Share the outcome of your actions."]], "quote": "Support your answers with a clear example and a meaningful result."}];
function renderLearningCards() {
  const grid = $("learningGrid");
  learningCards.forEach(card => {
    const article = document.createElement("article");
    article.className = "learning-card";
    article.dataset.number = card.number;
    const tag = document.createElement("div");
    tag.className = "card-tag";
    tag.textContent = card.tag;
    const title = document.createElement("h3");
    title.textContent = card.title;
    const lead = document.createElement("p");
    lead.className = "card-lead";
    lead.textContent = card.lead;
    const points = document.createElement("div");
    points.className = "learning-points";
    card.points.forEach(([heading, detail]) => {
      const point = document.createElement("div");
      point.className = "learning-point";
      const strong = document.createElement("strong");
      strong.textContent = heading;
      const span = document.createElement("span");
      span.textContent = detail;
      point.append(strong, span);
      points.appendChild(point);
    });
    const quote = document.createElement("p");
    quote.className = "learning-quote";
    quote.textContent = card.quote;
    article.append(tag, title, lead, points, quote);
    grid.appendChild(article);
  });
}

function renderGallery() {
  const observer = "IntersectionObserver" in window
    ? new IntersectionObserver((entries, currentObserver) => entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          currentObserver.unobserve(entry.target);
        }
      }), { threshold: 0.12 })
    : null;
  memoryPhotos.forEach((photo,i) => {
    const figure=document.createElement("figure"); figure.className="memory-photo";
    figure.style.setProperty("--memory-order", i);
    const img=document.createElement("img"); img.src="assets/"+photo.file; img.alt=photo.alt; img.loading="lazy";
    const cap=document.createElement("figcaption"); cap.textContent=photo.caption;
    figure.append(img,cap); figure.addEventListener("click",()=>window.open(img.src,"_blank","noopener"));
    $("memoryGrid").appendChild(figure);
    if (observer) observer.observe(figure);
    else figure.classList.add("is-visible");
  });
  renderLearningCards();
  videos.forEach(file=>{const v=document.createElement("video");v.src="assets/"+file;v.controls=true;v.playsInline=true;v.preload="metadata";$("videoGrid").appendChild(v);});
}
function confetti() {
  const colors=["#f4d69b","#c58b4d","#fff0c8","#a95c3b"];
  for(let i=0;i<85;i++){const p=document.createElement("i");p.style.cssText="position:fixed;z-index:30;top:-12px;left:"+(Math.random()*100)+"vw;width:6px;height:10px;background:"+colors[i%4]+";pointer-events:none;border-radius:2px;animation:fall "+(2+Math.random()*3)+"s linear forwards";document.body.appendChild(p);setTimeout(()=>p.remove(),5200);}
}
const fx=document.createElement("style");fx.textContent="@keyframes fall{to{transform:translate3d(30px,110vh,0) rotate(900deg);opacity:0}}";document.head.appendChild(fx);
function showToast(msg){toast.textContent=msg;toast.classList.add("show");setTimeout(()=>toast.classList.remove("show"),3200);}
$("replayMusic").addEventListener("click",()=>music.play().then(()=>showToast("Music is playing ♫")).catch(()=>showToast("Please add the song MP3 in the assets folder first.")));
