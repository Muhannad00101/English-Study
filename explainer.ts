import cues from "./cues.json";

type Word = { en: string; ar: string; sound: string };
type ExplainerLesson = { id: number; title: string; en: string; words: Word[]; practice: string };

const esc = (s: string) => s.replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]!));

let player: HTMLElement | null = null;
let playerKey = "";

function build(l: ExplainerLesson): HTMLElement {
  const scenes = [
    `<h2>${esc(l.title)}</h2><p dir="ltr">${esc(l.en)}</p>`,
    ...l.words.slice(0, 4).map(w => `<h2 dir="ltr">${esc(w.en)}</h2><p>${esc(w.ar)}</p><small>${esc(w.sound)}</small>`),
    `<h2>الحين دورك</h2><p>${esc(l.practice)}</p>`,
  ];
  const starts = (cues as Record<string, number[]>)[l.id];
  const el = document.createElement("article");
  el.className = "explainer";
  el.innerHTML = `<div class="explainer-scene" aria-live="off"></div>
    <div class="explainer-bar"><button type="button">تشغيل الشرح</button><progress value="0" max="1"></progress></div>
    <p class="explainer-note">التعليق الصوتي مولّد بالحاسوب.</p><audio preload="metadata" src="/audio/lesson-${l.id}.mp3"></audio>`;
  const stage = el.querySelector<HTMLElement>(".explainer-scene")!;
  const button = el.querySelector("button")!;
  const bar = el.querySelector("progress")!;
  const audio = el.querySelector("audio")!;
  let shown = -1;
  const show = (i: number) => {
    if (i === shown) return;
    shown = i;
    stage.innerHTML = `<div class="explainer-in">${scenes[i]}</div>`;
  };
  const label = (text: string) => { button.textContent = text; };
  audio.addEventListener("timeupdate", () => {
    show(Math.max(0, starts.filter(s => s <= audio.currentTime).length - 1));
    bar.value = audio.currentTime / (audio.duration || 1);
  });
  audio.addEventListener("play", () => label("إيقاف مؤقت"));
  audio.addEventListener("pause", () => label(audio.ended ? "إعادة الشرح" : "متابعة"));
  audio.addEventListener("error", () => label("تعذّر تحميل الصوت"));
  button.addEventListener("click", () => {
    if (audio.paused) audio.play().catch(() => label("تعذّر تشغيل الصوت"));
    else audio.pause();
  });
  show(0);
  return el;
}

/** يحتفظ بنفس المشغّل بين عمليات إعادة الرسم حتى لا ينقطع الصوت. */
export function mountExplainer(slot: Element | null, lesson: ExplainerLesson | undefined, language: string) {
  const key = slot && lesson ? `${lesson.id}-${language}` : "";
  if (key !== playerKey) {
    player?.querySelector("audio")?.pause();
    player = slot && lesson ? build(lesson) : null;
    playerKey = key;
  }
  if (slot && player) slot.replaceWith(player);
}
