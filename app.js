// 1. Ambient Bioluminescent Constellation
const canvas = document.getElementById('bgCanvas');
const ctx = canvas.getContext('2d');
let dots = [];

function resize() { canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
window.addEventListener('resize', resize);
resize();

for (let i = 0; i < 38; i++) {
  dots.push({
    x: Math.random() * canvas.width, y: Math.random() * canvas.height,
    vx: (Math.random() - 0.5) * 0.4, vy: (Math.random() - 0.5) * 0.4, r: Math.random() * 1.8 + 0.5
  });
}

function drawBg() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  dots.forEach((d, i) => {
    d.x += d.vx; d.y += d.vy;
    if (d.x < 0 || d.x > canvas.width) d.vx *= -1;
    if (d.y < 0 || d.y > canvas.height) d.vy *= -1;
    ctx.beginPath(); ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(56, 189, 248, 0.75)'; ctx.fill();
    for (let j = i + 1; j < dots.length; j++) {
      const dist = Math.hypot(d.x - dots[j].x, d.y - dots[j].y);
      if (dist < 120) {
        ctx.beginPath(); ctx.moveTo(d.x, d.y); ctx.lineTo(dots[j].x, dots[j].y);
        ctx.strokeStyle = `rgba(147, 197, 253, ${(1 - dist / 120) * 0.16})`; ctx.stroke();
      }
    }
  });
  requestAnimationFrame(drawBg);
}
drawBg();

// 2. Auth Gateway & Session State
let user = JSON.parse(localStorage.getItem('study_user') || 'null');
let xp = Number(localStorage.getItem('study_xp') || 0);

function checkAuth() {
  if (user) {
    document.getElementById('authGate').classList.add('hidden');
    document.getElementById('appDashboard').classList.remove('hidden');
    document.getElementById('userBadge').innerText = `${user.name} • ${xp} XP`;
    document.getElementById('logoutBtn').classList.remove('hidden');
  } else {
    document.getElementById('authGate').classList.remove('hidden');
    document.getElementById('appDashboard').classList.add('hidden');
    document.getElementById('logoutBtn').classList.add('hidden');
  }
}

function handleLogin(e) {
  e.preventDefault();
  const name = document.getElementById('studentName').value.trim() || 'Scholar';
  const email = document.getElementById('studentEmail').value.trim();
  if (!email) return alert('Enter an email to initialize your workspace.');
  user = { name, email };
  localStorage.setItem('study_user', JSON.stringify(user));
  checkAuth();
}

function logout() {
  localStorage.removeItem('study_user');
  user = null;
  checkAuth();
}

// 3. Study Synthesis Engine
const DEMO = "Distributed Consensus allows independent servers to agree on a single data value despite network failures.\nVector Embeddings map complex text into numerical space so AI models can retrieve concepts by semantic meaning.\nSpaced Repetition strengthens long-term memory recall by reviewing material right before the forgetting curve drops.";

function loadDemo() {
  document.getElementById('notesBox').value = DEMO;
  synthesize();
}

function setTab(t) {
  ['notes', 'quiz'].forEach(x => {
    document.getElementById('panel-' + x).classList.add('hidden');
    document.getElementById('tab-' + x).classList.remove('active');
  });
  document.getElementById('panel-' + t).classList.remove('hidden');
  document.getElementById('tab-' + t).classList.add('active');
}

function synthesize() {
  const raw = document.getElementById('notesBox').value.trim();
  if (!raw) return alert('Paste lecture notes or tap Load Demo first.');
  const lines = raw.split(/\.\s+|\n+/).map(s => s.trim()).filter(s => s.length > 10);

  document.getElementById('panel-notes').innerHTML = lines.map((l, i) => {
    const title = l.split(' ').slice(0, 2).join(' ');
    return `<div class="node"><strong>0${i + 1} // ${title}</strong>${l}.</div>`;
  }).join('');

  document.getElementById('panel-quiz').innerHTML = lines.slice(0, 3).map((l, i) => {
    const ans = l.split(' ').slice(0, 2).join(' ');
    const opts = [ans, 'Static Cache', 'Manual Indexing'].sort(() => Math.random() - 0.5);
    return `<div class="node"><p>${i + 1}. Identify mechanism: "${l.replace(ans, '______')}"</p>` +
      opts.map(o => `<button class="opt" onclick="grade(this, ${o === ans})">${o}</button>`).join('') + `</div>`;
  }).join('');

  xp += 25;
  localStorage.setItem('study_xp', xp);
  document.getElementById('userBadge').innerText = `${user.name} • ${xp} XP`;
  document.getElementById('workspace').classList.remove('hidden');
  setTab('notes');
}

function grade(btn, ok) {
  if (btn.parentElement.dataset.done) return;
  btn.parentElement.dataset.done = '1';
  btn.classList.add(ok ? 'ok' : 'no');
  if (ok) {
    xp += 50;
    localStorage.setItem('study_xp', xp);
    document.getElementById('userBadge').innerText = `${user.name} • ${xp} XP`;
  }
}

window.onload = checkAuth;
