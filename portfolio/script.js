// The evening switch in the hero
const evening = document.querySelector('.evening');
evening.querySelectorAll('[data-set]').forEach((btn) => {
  btn.addEventListener('click', () => {
    evening.dataset.mode = btn.dataset.set;
    evening.querySelectorAll('[data-set]').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
  });
});

// The demo. Everything stays in the browser.
const slots = document.querySelector('.slots');
const thread = document.querySelector('.thread');
const question = document.querySelector('.question');
const again = document.querySelector('.again');
const lead = document.querySelector('.you');
const status = document.querySelector('[data-status]');
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
let timers = [];

const dayName = (ahead) => {
  const d = new Date();
  d.setDate(d.getDate() + ahead);
  return d.toLocaleDateString('en-GB', { weekday: 'long' });
};
const times = [[1, '7:00 AM'], [1, '6:30 PM'], [2, '7:00 AM'], [2, '1:00 PM']];

function setStatus(text) {
  status.textContent = text;
  lead.classList.add('hit');
}

function play(steps) {
  thread.replaceChildren();
  // On a phone the chat sits below the page, so bring it into view.
  if (matchMedia('(max-width: 940px)').matches) {
    thread.parentElement.scrollIntoView({ behavior: calm ? 'auto' : 'smooth' });
  }
  slots.querySelectorAll('button').forEach((b) => { b.disabled = true; });
  question.disabled = true;
  let wait = 0;
  steps.forEach(([kind, text, stage]) => {
    wait += calm ? 0 : 900;
    timers.push(setTimeout(() => {
      const p = document.createElement('p');
      p.className = kind === 'when' ? 'when' : `bub ${kind}`;
      p.textContent = text;
      thread.append(p);
      if (stage) setStatus(stage);
    }, wait));
  });
  timers.push(setTimeout(() => { again.hidden = false; }, wait));
}

function reset() {
  timers.forEach(clearTimeout);
  timers = [];
  again.hidden = true;
  question.disabled = false;
  lead.classList.remove('hit');
  status.textContent = 'Looking at the page';
  thread.innerHTML = '<p class="empty">Messages land here.</p>';
  slots.replaceChildren(...times.map(([ahead, time]) => {
    const day = dayName(ahead);
    const b = document.createElement('button');
    b.type = 'button';
    b.setAttribute('aria-pressed', 'false');
    b.append(day, document.createElement('br'), time);
    b.addEventListener('click', () => {
      b.setAttribute('aria-pressed', 'true');
      play([
        ['coach', `You’re booked for ${day}, ${time}. What’s the main thing you want to change?`, 'Call booked'],
        ['me', 'I want to get strong again after my second kid'],
        ['coach', 'Got it. I’ll have a plan ready for that when we talk.', 'Call booked, goal noted'],
        ['when', 'The evening before'],
        ['coach', `Quick reminder: we talk ${day} at ${time}. Need to move it? Just reply here.`, 'Reminder sent'],
      ]);
    });
    return b;
  }));
}

question.addEventListener('click', () => play([
  ['me', 'Do you coach people who train at home?', 'New question'],
  ['coach', 'Yes. Most weeks need two dumbbells and 40 minutes. Want to see a sample week?', 'Answered'],
  ['when', 'No reply for a day'],
  ['coach', 'Here’s that sample week anyway. If it looks right, pick a time and we’ll talk it through.', 'Followed up'],
  ['me', 'This looks doable. Booking now', 'Ready to book'],
]));
again.addEventListener('click', reset);
reset();
