const quizData = [
  { q: "What is a network protocol?", options: ["A physical connection between devices", "A set of rules for data communication", "A type of data packet", "A kind of switch"], correct: 1 },
  { q: "Which protocol provides connectionless data transfer over heterogeneous networks?", options: ["TCP", "UDP", "IP", "ICMP"], correct: 2 },
  { q: "How long is an IPv4 address?", options: ["16 bits", "32 bits", "64 bits", "128 bits"], correct: 1 },
  { q: "How long is an IPv6 address?", options: ["32 bits", "64 bits", "96 bits", "128 bits"], correct: 3 },
  { q: "What notation is used to write IPv4 addresses?", options: ["Binary notation", "Hexadecimal notation", "Dotted-decimal notation", "Octal notation"], correct: 2 },
  { q: "Which protocol turns an unreliable network into a reliable one?", options: ["IP", "UDP", "TCP", "ICMP"], correct: 2 },
  { q: "Which TCP field prevents the sender from overwhelming the receiver?", options: ["Sequence number", "Window value", "Urgent pointer", "Checksum"], correct: 1 },
  { q: "Which TCP function ensures lost packets are resent?", options: ["Error recovery", "Flow control", "Multiplexing", "Connection release"], correct: 0 },
  { q: "What does ICMP primarily do?", options: ["Encrypts data packets", "Reports network errors", "Controls congestion", "Routes datagrams"], correct: 1 },
  { q: "Which field is NOT found in a UDP header?", options: ["Source Port", "Destination Port", "Window Value", "Checksum"], correct: 2 },
  { q: "UDP is described as:", options: ["Reliable and connection-oriented", "Fast and connectionless", "Slow and secure", "Reliable and stateful"], correct: 1 },
  { q: "Which protocol maps an IP address to a MAC address?", options: ["DNS", "ARP", "DHCP", "NAT"], correct: 1 },
  { q: "What is the function of DHCP?", options: ["Resolves domain names", "Assigns IP addresses dynamically", "Encrypts data packets", "Checks data integrity"], correct: 1 },
  { q: "In DHCP, what is the default duration of an IP address lease?", options: ["10 minutes", "1 hour", "24 hours", "1 week"], correct: 1 },
  { q: "Which protocol allows many devices to share one public IP address?", options: ["DHCP", "NAT", "ARP", "TCP"], correct: 1 },
  { q: "Which protocol creates secure connections over public networks?", options: ["ICMP", "PPTP", "ARP", "DHCP"], correct: 1 },
  { q: "What does VPN stand for?", options: ["Virtual Private Network", "Virtual Port Node", "Variable Packet Number", "Virtual Path Network"], correct: 0 },
  { q: "What does the Urgent Pointer in TCP indicate?", options: ["End of transmission", "High-priority data", "Source port number", "Packet size"], correct: 1 },
  { q: "Which of the following is NOT a function of TCP?", options: ["Error detection", "Multiplexing", "Flow control", "IP address translation"], correct: 3 },
  { q: "Which protocol layer does ARP operate at?", options: ["Physical layer", "Data link layer", "Network layer", "Transport layer"], correct: 1 },
  { q: "What is a switched network?", options: ["A system using only routers", "A network connecting nodes via switches", "A star-topology network", "A direct peer-to-peer connection"], correct: 1 },
  { q: "What type of switching divides messages into packets?", options: ["Circuit switching", "Time switching", "Packet switching", "Space switching"], correct: 2 },
  { q: "In packet switching, who determines packet size?", options: ["The sender", "The receiver", "The network and protocol", "The router"], correct: 2 },
  { q: "In datagram networks, packets are treated as:", options: ["A single connection", "Independent units", "Dependent frames", "Continuous streams"], correct: 1 },
  { q: "What term describes datagram networks?", options: ["Connection-oriented", "Connectionless", "Error-free", "Synchronous"], correct: 1 },
  { q: "What does each switch in a datagram network maintain?", options: ["A routing table", "A MAC table", "A forwarding queue", "A circuit path"], correct: 0 },
  { q: "What identifier is used in virtual-circuit networks?", options: ["IP address", "Virtual-Circuit Identifier (VCI)", "Port number", "Channel ID"], correct: 1 },
  { q: "Which addressing type is unique across an entire network?", options: ["Local address", "Temporary address", "Global address", "Circuit address"], correct: 2 },
  { q: "Which switching type separates paths physically?", options: ["Time-Division", "Space-Division", "Virtual Circuit", "Packet Division"], correct: 1 },
  { q: "What technology is used in Time-Division Switching?", options: ["TDM (Time Division Multiplexing)", "WDM (Wavelength Division Multiplexing)", "SDM (Space Division Multiplexing)", "CDM (Code Division Multiplexing)"], correct: 0 },
  { q: "Which switch type combines time and space division?", options: ["TDM", "STM", "TST switch", "Crossbar switch"], correct: 2 },
  { q: "What function does the input port of a packet switch perform?", options: ["Encrypts the packet", "Decapsulates and checks for errors", "Sorts outgoing packets", "Establishes global addressing"], correct: 1 },
  { q: "Which component looks up the routing table to forward packets?", options: ["Input port", "Output port", "Routing processor", "Switching fabric"], correct: 2 },
  { q: "Which switch type is most prone to internal collisions?", options: ["Crossbar", "Batcher", "Banyan", "TST"], correct: 2 },
  { q: "What is added to a Batcher-Banyan switch to prevent internal collisions?", options: ["Buffer", "Trap module", "Router", "Amplifier"], correct: 1 }
];

const quizForm = document.getElementById('quizForm');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const submitBtn = document.getElementById('submitBtn');
const resultDiv = document.getElementById('result');
const audioUI = document.getElementById('audioUI');
const playToggle = document.getElementById('playToggle');
const downloadLink = document.getElementById('downloadLink');
const lowAudio = document.getElementById('lowAudio');
const highAudio = document.getElementById('highAudio');
let activeAudio = null;

// Build quiz questions dynamically
quizData.forEach((item, i) => {
  const qDiv = document.createElement('div');
  qDiv.classList.add('question');
  qDiv.id = `q${i}`;
  qDiv.innerHTML = `<p><b>${i + 1}. ${item.q}</b></p>`;
  const optDiv = document.createElement('div');
  optDiv.classList.add('options');
  item.options.forEach((opt, j) => {
    optDiv.innerHTML += `<label><input type='radio' name='q${i}' value='${j}'> ${opt}</label>`;
  });
  qDiv.appendChild(optDiv);
  quizForm.appendChild(qDiv);
});

let currentQuestion = 0;
showQuestion(currentQuestion);

function showQuestion(n) {
  const questions = document.querySelectorAll('.question');
  questions.forEach(q => q.classList.remove('active'));
  questions[n].classList.add('active');

  prevBtn.classList.toggle('hidden', n === 0);
  nextBtn.classList.toggle('hidden', n === questions.length - 1);
  submitBtn.classList.toggle('hidden', n !== questions.length - 1);
}

prevBtn.addEventListener('click', () => changeQuestion(-1));
nextBtn.addEventListener('click', () => changeQuestion(1));
submitBtn.addEventListener('click', checkAnswers);

function changeQuestion(step) {
  const questions = document.querySelectorAll('.question');
  currentQuestion = Math.max(0, Math.min(currentQuestion + step, questions.length - 1));
  showQuestion(currentQuestion);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function checkAnswers() {
  let score = 0;
  quizData.forEach((item, i) => {
    const selected = document.querySelector(`input[name='q${i}']:checked`);
    if (selected && parseInt(selected.value) === item.correct) score++;
  });

  const percent = ((score / quizData.length) * 100).toFixed(2);
  resultDiv.innerHTML = `You scored <b>${score}</b> out of <b>${quizData.length}</b> (<b>${percent}%</b>)`;
  resultDiv.style.display = 'block';

  quizForm.classList.add('hidden');
  document.querySelector('.nav-buttons').classList.add('hidden');

  // Create "Show Correct Answers" button
  const showBtn = document.createElement('button');
  showBtn.textContent = "Show Correct Answers";
  showBtn.classList.add('show-btn');
  showBtn.addEventListener('click', showCorrectAnswers);

  // Create "Restart Quiz" button
  const restartBtn = document.createElement('button');
  restartBtn.textContent = "Restart Quiz";
  restartBtn.classList.add('restart-btn');
  restartBtn.addEventListener('click', () => location.reload());

  resultDiv.appendChild(document.createElement('br'));
  resultDiv.appendChild(showBtn);
  resultDiv.appendChild(restartBtn);

    // Show popup and play audio based on pass/fail
  if (score > 20) {
  showPopup("🎉 You Passed!", true);
  playAudio(highAudio, 'Green_Screen_Happy_Happy_Happy_Cat_Meme(48k).mp3');
  startConfetti();
} else {
  showPopup("😞 You Failed!", false);
  playAudio(lowAudio, 'Rob_Deniel_performs__Ikaw_Sana__and__Nandito_Ako__LIVE_on_Wish_107.5(48k)_1.mp3');
}

}
function showPopup(message, isPass) {
  const popup = document.getElementById('popup');
  popup.textContent = message;
  popup.className = `popup show ${isPass ? 'pass' : 'fail'}`;
  
  setTimeout(() => {
    popup.classList.remove('show');
  }, 3500); // hides after 3.5s
}

/* 🎊 Simple confetti effect */
function startConfetti() {
  const canvas = document.getElementById('confettiCanvas');
  const ctx = canvas.getContext('2d');
  canvas.classList.remove('hidden');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const confetti = Array.from({ length: 150 }).map(() => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height - canvas.height,
    r: Math.random() * 6 + 4,
    c: `hsl(${Math.random() * 360}, 100%, 50%)`,
    s: Math.random() + 1,
    a: Math.random() * 2 * Math.PI
  }));

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    confetti.forEach(p => {
      p.y += p.s;
      p.x += Math.sin(p.a);
      if (p.y > canvas.height) p.y = -10;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.c;
      ctx.fill();
    });
    requestAnimationFrame(draw);
  }
  draw();

  // stop confetti after 4 seconds
  setTimeout(() => {
    canvas.classList.add('hidden');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }, 4000);
}


function showCorrectAnswers() {
  const questions = document.querySelectorAll('.question');

  // ✅ Make every question visible (remove single-question behavior)
  questions.forEach(q => {
    q.classList.add('active');
    q.style.display = "block"; // force display for all
  });

  // ✅ Hide navigation buttons when showing answers
  document.querySelector('.nav-buttons').classList.add('hidden');

  // ✅ Highlight the correct answers and display them all
  questions.forEach((qDiv, i) => {
    const correctIndex = quizData[i].correct;
    const labels = qDiv.querySelectorAll('label');

    // Highlight correct answer
    labels[correctIndex].classList.add('correct-answer');

    // Remove any previous note to avoid duplication
    let existingNote = qDiv.querySelector('.answer-note');
    if (existingNote) existingNote.remove();

    // Add a "Correct Answer" note
    const answerNote = document.createElement('div');
    answerNote.classList.add('answer-note');
    answerNote.innerHTML = `✅ <b>Correct Answer:</b> ${quizData[i].options[correctIndex]}`;
    qDiv.appendChild(answerNote);
  });

  // ✅ Reveal the quiz form again
  quizForm.classList.remove('hidden');

  // ✅ Scroll to the top for better viewing
  window.scrollTo({ top: 0, behavior: 'smooth' });
}



function playAudio(audioEl, fileName) {
  if (activeAudio && activeAudio !== audioEl) {
    activeAudio.pause();
    activeAudio.currentTime = 0;
  }
  activeAudio = audioEl;
  audioEl.play().then(() => {
    audioUI.style.display = 'flex';
    downloadLink.href = fileName;
  }).catch(() => {
    audioEl.controls = true;
    audioUI.style.display = 'flex';
  });
}

playToggle.addEventListener('click', () => {
  if (!activeAudio) return;
  if (activeAudio.paused) {
    activeAudio.play();
    playToggle.innerText = 'Pause';
  } else {
    activeAudio.pause();
    playToggle.innerText = 'Play';
  }
});
