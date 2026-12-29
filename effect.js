const stamp =
  '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" aria-hidden="true" data-slot="icon"><path stroke-linecap="round" stroke-linejoin="round" d="M12 3v2.25m6.364.386-1.591 1.591M21 12h-2.25m-.386 6.364-1.591-1.591M12 18.75V21m-4.773-4.227-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z"></path></svg>';
const phone = document.querySelector("main");
const notes = [
  [
    "Studio Notes",
    "A small update",
    "The first prototype is ready. Bring your headphones and a little time to play.",
    "#cbdce0",
  ],
  [
    "Book Club",
    "A page for you",
    "Our next read is waiting by the window. Fold down the corner of your favourite page.",
    "#e5beae",
  ],
  [
    "Sunday Market",
    "Save the date",
    "Fresh coffee, old records and handmade prints. Meet me under the big tree at nine.",
    "#ffefd9",
  ],
  [
    "Field Notes",
    "After the rain",
    "The city smelled like wet leaves this morning. I saved you a seat on the first bus.",
    "#cdd7c3",
  ],
  [
    "After Hours",
    "One more song",
    "The record shop is staying open late. I found the album you were looking for.",
    "#c0cedf",
  ],
  [
    "Open Studio",
    "Come on in",
    "The ink is dry and the door is open. Pick a print to take home.",
    "#f1dac2",
  ],
  [
    "Postcard",
    "From the coast",
    "A little piece of the beach for your desk. Wish you were here.",
    "#e2d7ea",
  ],
];
notes.push(
  [
    "Film Society",
    "Friday screening",
    "Bring a friend to our little rooftop cinema. The show starts just after the sun goes down.",
    "#efcda8",
  ],
  [
    "Print Club",
    "Fresh ink",
    "Your first edition is ready. Come by the studio before six to pick it up.",
    "#adc6d2",
  ],
  [
    "The Garden",
    "In bloom",
    "The jasmine finally opened. Come over for a cup of tea on the terrace.",
    "#cad0ae",
  ],
  [
    "Record Room",
    "Side B",
    "Left a surprise in the sleeve of your favourite record. Turn it over.",
    "#e7d7c9",
  ],
);
const posts = [
  "Try it with the sound off first. Then turn it up and tell me which little click you miss most.",
  "I left a pencil in the binding. I want to see which lines make you stop and read them twice.",
  "Look for the blue umbrella near the flower stall. I’ll bring a canvas bag for all the things we said we wouldn’t buy.",
  "There was a yellow leaf caught in the wiper. It stayed with us all the way across town.",
  "You were right about the last track. I missed my stop listening to it on the way home.",
  "Take the stairs at the back. I’ll be upstairs, probably with blue ink all over my hands.",
  "The tide came in just as I finished writing your name in the sand. I’m sending this instead.",
  "Take the stairs by the bakery. I saved two seats at the back, right under the string lights.",
  "Hold it up to the light. We hid a tiny drawing in the margin, just for you.",
  "Come by before sunset. The whole balcony smells like the lane we grew up on.",
  "Play it on a quiet afternoon. Listen closely for the little laugh just before the drums come in."
];
let focus = 5,
  opened = -1,
  start = null,
  moved = false;
// Extra envelopes beyond each end stay on their own side of the stack.
const margin = 5;
const deck = [...notes.slice(-margin), ...notes, ...notes.slice(0, margin)];
let closing = false,
  wheel = 0,
  lastWheel = 0;
const cards = deck.map(([name, title, message, paper], i) => {
  const card = document.createElement("button");
  card.style.setProperty("--paper", paper);
  const serial = (i - margin + notes.length) % notes.length;
  card.setAttribute("aria-label", name + " — " + title);
  card.innerHTML = `<span class="envelope"><strong>${name}</strong><small>${title}</small><i>${stamp}</i></span><span class="letter"><span class="head"><b>${title}</b><small>FROM &nbsp; ${name}<br>TO &nbsp; Nihal Ghotale</small><i>${String(serial+1).padStart(2,"0")}<br>BLR</i></span><span class="body"><em>Dear Nihal,</em>${message}</span><span class="end">${posts[serial]}<strong>${name}</strong></span></span><span class="pocket"></span><span class="flap"></span>`;
  card.onclick = (event) => {
    if (closing || (event.detail && moved) || (opened !== -1 && opened !== i))
      return;
    if (opened === i) {
      closing = true;
      card.dataset.closing = "";
      setTimeout(() => {
        delete card.dataset.closing;
        closing = false;
        layout();
      }, 1660);
    }
    opened = opened === i ? -1 : i;
    layout();
  };
  card.onfocus = () => {
    if (!closing && opened === -1 && card.matches(":focus-visible")) {
      focus = Math.min(notes.length - 1, Math.max(0, i - margin));
      layout();
    }
  };
  phone.append(card);
  return card;
});
function layout() {
  cards.forEach((card, i) => {
    const offset = i - margin - focus,
      d = Math.abs(offset),
      open = i === opened;
    card.tabIndex =
      open || (opened < 0 && i >= margin && i < margin + notes.length) ? 0 : -1;
    card.style.zIndex = String(
      open || card.hasAttribute("data-closing") ? 30 : 20 - d,
    );
    card.classList.toggle("open", open);
    card.style.transform =
      "translateY(" +
      (open ? 166 : Math.sign(offset) * (d * 21 + (d ? 14 : 0))) +
      "cqw) perspective(130cqw) rotateX(" +
      (d && !open ? 55 : 0) +
      "deg) scale(" +
      (open ? 1 : 1 - Math.min(d * 0.055, 0.38)) +
      ")";
    card.style.opacity =
      opened !== -1 ? (open ? 1 : 0) : d > 5 ? 0 : 1 - 0.14 * d;
    card.setAttribute("aria-expanded", String(open));
  });
}
function offset(e) {
  const r = phone.getBoundingClientRect();
  return (e.clientY - r.top) / r.height;
}
function browse(index) {
  const next = Math.min(notes.length - 1, Math.max(0, index));
  if (next === focus) return;
  focus = next;
  layout();
}
phone.onpointermove = (e) => {
  if (closing || opened !== -1 || !e.isPrimary) return;
  if (start) {
    const diff = (offset(e) - start.y) * 8;
    if (Math.abs(diff) > 0.13) moved = true;
    if (moved) browse(start.i - Math.round(diff));
  } else if (e.pointerType === "mouse" && !e.buttons) {
    const next = (1 - offset(e)) * (notes.length - 1);
    if (Math.abs(next - focus) > 0.62) browse(Math.round(next));
  }
};
phone.onpointerdown = (e) => {
  if (!e.isPrimary || closing || e.button !== 0) return;
  moved = false;
  if (opened < 0) start = { y: offset(e), i: focus };
  e.target.setPointerCapture(e.pointerId);
};
phone.onpointerup =
  phone.onpointercancel =
  phone.onlostpointercapture =
    () => {
      start = null;
    };
phone.onwheel = (e) => {
  e.preventDefault();
  if (closing || opened !== -1 || start) return;
  if (e.timeStamp - lastWheel > 150 || Math.sign(wheel) !== Math.sign(e.deltaY))
    wheel = 0;
  lastWheel = e.timeStamp;
  wheel += e.deltaY * (e.deltaMode ? 18 : 1);
  if (Math.abs(wheel) >= 48) {
    browse(focus - Math.sign(wheel));
    wheel = 0;
  }
};
phone.onclick = (e) => {
  if (e.target === phone && opened !== -1) cards[opened].click();
};
phone.onkeydown = (e) => {
  if (e.key === "Escape" && opened !== -1) cards[opened].click();
};
layout();
