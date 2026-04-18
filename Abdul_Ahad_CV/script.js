/* ============================================================
   script.js — Abdul Ahad Portfolio
   Place this file in the SAME folder as index.html
============================================================ */

/* ============================================================
   1. CUSTOM CURSOR
============================================================ */
var cur  = document.getElementById('cur');
var cur2 = document.getElementById('cur2');
var mx = 0, my = 0, fx = 0, fy = 0;

document.addEventListener('mousemove', function(e) {
  mx = e.clientX;
  my = e.clientY;
  cur.style.transform = 'translate(' + (mx - 4) + 'px, ' + (my - 4) + 'px)';
});

function trackFollower() {
  fx += (mx - fx - 16) * 0.1;
  fy += (my - fy - 16) * 0.1;
  cur2.style.transform = 'translate(' + fx + 'px, ' + fy + 'px)';
  requestAnimationFrame(trackFollower);
}
trackFollower();


/* ============================================================
   2. SCROLL REVEAL
============================================================ */
var reveals = document.querySelectorAll('.reveal');

var revealObserver = new IntersectionObserver(function(entries) {
  entries.forEach(function(entry) {
    if (entry.isIntersecting) {
      var delay = entry.target.dataset.delay || 0;
      setTimeout(function() {
        entry.target.classList.add('visible');
      }, delay * 80);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

// Stagger grid children
document.querySelectorAll('.projects-grid, .stack-grid').forEach(function(grid) {
  grid.querySelectorAll('.reveal').forEach(function(el, i) {
    el.dataset.delay = i;
  });
});

reveals.forEach(function(el) {
  revealObserver.observe(el);
});


/* ============================================================
   3. ACTIVE NAV HIGHLIGHT ON SCROLL
============================================================ */
var navSections = document.querySelectorAll('section[id]');
var navLinks    = document.querySelectorAll('.nav-pill a');

window.addEventListener('scroll', function() {
  var current = '';
  navSections.forEach(function(sec) {
    if (window.scrollY >= sec.offsetTop - 120) {
      current = sec.id;
    }
  });
  navLinks.forEach(function(link) {
    if (link.getAttribute('href') === '#' + current) {
      link.style.background = 'rgba(0,245,160,0.15)';
      link.style.color      = 'var(--green-lt)';
    } else {
      link.style.background = '';
      link.style.color      = '';
    }
  });
}, { passive: true });


/* ============================================================
   4. TYPEWRITER EFFECT ON HERO EYEBROW
============================================================ */
var eyebrow = document.querySelector('.hero-eyebrow');
if (eyebrow) {
  var fullText = eyebrow.innerHTML;
  eyebrow.innerHTML = '';
  var charIndex = 0;
  function typeWriter() {
    if (charIndex < fullText.length) {
      eyebrow.innerHTML += fullText[charIndex];
      charIndex++;
      setTimeout(typeWriter, 40);
    }
  }
  setTimeout(typeWriter, 600);
}


/* ============================================================
   5. CONTACT MODAL — OPEN / CLOSE
============================================================ */
function openModal() {
  document.getElementById('contactModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('contactModal').classList.remove('open');
  document.body.style.overflow = '';
}

// Close button inside modal
document.getElementById('modal-close-btn').addEventListener('click', function() {
  closeModal();
});

// Click outside modal box to close
document.getElementById('contactModal').addEventListener('click', function(e) {
  if (e.target === this) {
    closeModal();
  }
});

// Press Escape to close
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') {
    closeModal();
  }
});


/* ============================================================
   6. CONTACT FORM SUBMIT
   Sends POST request to send_mail.php (your PHP backend).
   Change the fetch URL below if you use a different backend.
============================================================ */
document.getElementById('contactForm').addEventListener('submit', function(e) {
  e.preventDefault();

  var btn    = document.getElementById('sendBtn');
  var status = document.getElementById('formStatus');

  // Reset status
  status.className    = 'form-status';
  status.style.display = 'none';
  status.textContent  = '';

  // Disable button + show loading state
  btn.disabled    = true;
  btn.textContent = 'Sending...';

  var formData = new FormData(this);

  // -------------------------------------------------------
  // CHANGE THIS URL to match your backend:
  //   PHP    -> 'send_mail.php'
  //   Node   -> '/api/contact'
  //   Flask  -> '/send_email'
  // -------------------------------------------------------
  fetch('send_mail.php', {
    method: 'POST',
    body: formData
  })
  .then(function(res) {
    if (!res.ok) {
      throw new Error('Server error: ' + res.status);
    }
    return res.json();
  })
  .then(function(data) {
    if (data.success) {
      status.className   = 'form-status success';
      status.textContent = '✓ Message sent! I will reply within 24 hours.';
      document.getElementById('contactForm').reset();
    } else {
      throw new Error(data.message || 'Something went wrong. Please try again.');
    }
  })
  .catch(function(err) {
    status.className   = 'form-status error';
    status.textContent = '✗ ' + err.message;
  })
  .finally(function() {
    btn.disabled = false;
    btn.innerHTML =
      '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">' +
        '<line x1="22" y1="2" x2="11" y2="13"/>' +
        '<polygon points="22,2 15,22 11,13 2,9"/>' +
      '</svg> Send Message';
  });
});


/* ============================================================
   7. CV DOWNLOAD
   Generates the CV as an HTML file and triggers a download.
   No server needed — works entirely in the browser.
============================================================ */
var cvContent = '<!DOCTYPE html>' +
'<html lang="en">' +
'<head>' +
'<meta charset="UTF-8">' +
'<meta name="viewport" content="width=device-width, initial-scale=1.0">' +
'<title>Abdul Ahad - Resume</title>' +
'<link href="https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:wght@300;400;500;600&display=swap" rel="stylesheet">' +
'<style>' +
'* { margin: 0; padding: 0; box-sizing: border-box; }' +
':root {' +
'  --ink: #0D1117; --ink-2: #3D4451; --ink-3: #6B7280;' +
'  --accent: #0F6E56; --accent-light: #E1F5EE; --accent-mid: #1D9E75;' +
'  --bg: #FAFAF8; --rule: #E2E4E9; --card-bg: #FFFFFF;' +
'  --serif: "DM Serif Display", Georgia, serif;' +
'  --sans: "DM Sans", system-ui, sans-serif;' +
'}' +
'@media print { body { background: white !important; } .page { box-shadow: none !important; margin: 0 !important; border-radius: 0 !important; } }' +
'body { font-family: var(--sans); background: var(--bg); color: var(--ink); font-size: 13.5px; line-height: 1.6; min-height: 100vh; padding: 40px 20px; }' +
'.page { max-width: 820px; margin: 0 auto; background: var(--card-bg); border-radius: 4px; overflow: hidden; box-shadow: 0 0 0 1px rgba(0,0,0,0.07), 0 8px 40px rgba(0,0,0,0.08); }' +
'.header { background: var(--ink); color: white; padding: 48px 52px 44px; position: relative; overflow: hidden; }' +
'.header::before { content: ""; position: absolute; top: -60px; right: -60px; width: 260px; height: 260px; border-radius: 50%; background: rgba(29,158,117,0.18); }' +
'.header::after  { content: ""; position: absolute; bottom: -40px; left: 40%; width: 160px; height: 160px; border-radius: 50%; background: rgba(29,158,117,0.10); }' +
'.header-inner   { position: relative; z-index: 1; }' +
'.name      { font-family: var(--serif); font-size: 46px; font-weight: 400; letter-spacing: -0.5px; color: #FFF; line-height: 1.1; margin-bottom: 6px; }' +
'.title-tag { font-size: 13px; font-weight: 500; letter-spacing: 2.5px; text-transform: uppercase; color: var(--accent-mid); margin-bottom: 24px; }' +
'.contact-row  { display: flex; flex-wrap: wrap; gap: 6px 20px; margin-top: 8px; }' +
'.contact-item { display: flex; align-items: center; gap: 7px; font-size: 12.5px; color: rgba(255,255,255,0.72); }' +
'.body     { display: grid; grid-template-columns: 1fr 280px; gap: 0; }' +
'.main     { padding: 44px 44px 44px 52px; border-right: 1px solid var(--rule); }' +
'.sidebar  { padding: 44px 36px; background: #FBFBF9; }' +
'.section  { margin-bottom: 36px; }' +
'.section:last-child { margin-bottom: 0; }' +
'.section-label { font-size: 10.5px; font-weight: 600; letter-spacing: 2.8px; text-transform: uppercase; color: var(--accent); margin-bottom: 14px; display: flex; align-items: center; gap: 10px; }' +
'.section-label::after { content: ""; flex: 1; height: 1px; background: var(--accent-light); }' +
'.summary  { font-size: 13.5px; color: var(--ink-2); line-height: 1.75; font-weight: 300; }' +
'.entry    { margin-bottom: 26px; }' +
'.entry:last-child { margin-bottom: 0; }' +
'.entry-header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 3px; }' +
'.entry-title  { font-family: var(--serif); font-size: 16.5px; font-weight: 400; color: var(--ink); line-height: 1.3; }' +
'.entry-date   { font-size: 11.5px; font-weight: 500; color: var(--accent); white-space: nowrap; margin-left: 12px; padding: 2px 8px; background: var(--accent-light); border-radius: 20px; flex-shrink: 0; }' +
'.entry-org    { font-size: 12.5px; font-weight: 500; color: var(--ink-3); margin-bottom: 8px; }' +
'.bullet-list  { list-style: none; padding: 0; }' +
'.bullet-list li { padding-left: 14px; position: relative; margin-bottom: 5px; font-size: 13px; color: var(--ink-2); line-height: 1.65; }' +
'.bullet-list li::before { content: "\\25B8"; position: absolute; left: 0; color: var(--accent-mid); font-size: 10px; top: 3px; }' +
'.stat-row  { display: flex; gap: 10px; margin-top: 8px; flex-wrap: wrap; }' +
'.stat-pill { font-size: 12px; font-weight: 600; color: var(--accent); background: var(--accent-light); padding: 3px 10px; border-radius: 20px; }' +
'.skill-block { margin-bottom: 30px; }' +
'.skill-block:last-child { margin-bottom: 0; }' +
'.skill-category { font-size: 10.5px; font-weight: 600; letter-spacing: 2px; text-transform: uppercase; color: var(--accent); margin-bottom: 10px; padding-bottom: 6px; border-bottom: 1px solid var(--accent-light); }' +
'.skill-tags { display: flex; flex-wrap: wrap; gap: 6px; }' +
'.tag { font-size: 12px; font-weight: 500; color: var(--ink-2); background: #F0F0EC; border: 1px solid var(--rule); padding: 4px 10px; border-radius: 4px; line-height: 1.3; }' +
'.tag.highlight { background: var(--accent-light); color: var(--accent); border-color: rgba(15,110,86,0.2); }' +
'.hobby-list { display: flex; flex-direction: column; gap: 8px; }' +
'.hobby-item { font-size: 12.5px; color: var(--ink-2); display: flex; align-items: center; gap: 8px; }' +
'.hobby-dot  { width: 6px; height: 6px; border-radius: 50%; background: var(--accent-mid); flex-shrink: 0; }' +
'</style>' +
'</head>' +
'<body>' +
'<div class="page">' +
'  <div class="header">' +
'    <div class="header-inner">' +
'      <div class="title-tag">Full-Stack Developer &amp; IT Professional</div>' +
'      <div class="name">Abdul Ahad</div>' +
'      <div class="contact-row">' +
'        <div class="contact-item">&#128222; 0311-7918314</div>' +
'        <div class="contact-item">&#9993; ab60789170@gmail.com</div>' +
'        <div class="contact-item">&#128205; 273-C People\'s Colony #1, Faisalabad</div>' +
'      </div>' +
'    </div>' +
'  </div>' +
'  <div class="body">' +
'    <div class="main">' +
'      <div class="section">' +
'        <div class="section-label">Profile</div>' +
'        <p class="summary">Passionate and self-driven Information Technology undergraduate with hands-on experience in full-stack web development, machine learning fundamentals, and IT support. Completed professional training at SMIT Institute covering end-to-end web and mobile development. Adept at building dynamic applications, troubleshooting technical issues, and delivering efficient solutions across the development stack.</p>' +
'      </div>' +
'      <div class="section">' +
'        <div class="section-label">Education</div>' +
'        <div class="entry">' +
'          <div class="entry-header"><div class="entry-title">Bachelor of Science - Information Technology</div><div class="entry-date">In Progress</div></div>' +
'          <div class="entry-org">University of Agriculture - Faisalabad</div>' +
'          <div class="stat-row"><div class="stat-pill">GPA: 3.3 / 4.0</div></div>' +
'        </div>' +
'        <div class="entry">' +
'          <div class="entry-header"><div class="entry-title">FSC Pre-Engineering</div><div class="entry-date">2021</div></div>' +
'          <div class="entry-org">Ummah International College - Faisalabad</div>' +
'          <div class="stat-row"><div class="stat-pill">First Division - Faisalabad Board</div></div>' +
'        </div>' +
'        <div class="entry">' +
'          <div class="entry-header"><div class="entry-title">Matriculation - Science</div><div class="entry-date">2019</div></div>' +
'          <div class="entry-org">Sacred Angels School - Faisalabad</div>' +
'          <div class="stat-row"><div class="stat-pill">98% Marks</div></div>' +
'        </div>' +
'      </div>' +
'      <div class="section">' +
'        <div class="section-label">Projects &amp; Training</div>' +
'        <div class="entry">' +
'          <div class="entry-header"><div class="entry-title">Full-Stack Web Application</div><div class="entry-date">SMIT Institute</div></div>' +
'          <div class="entry-org">Web &amp; Mobile Development Certification</div>' +
'          <ul class="bullet-list">' +
'            <li>Built a complete multi-page website using HTML, Bootstrap, and JavaScript for an interactive and responsive front-end.</li>' +
'            <li>Implemented server-side logic with PHP and connected to a MySQL database for dynamic data storage and retrieval.</li>' +
'            <li>Integrated React components for enhanced UI interactivity and state management on key pages.</li>' +
'          </ul>' +
'        </div>' +
'        <div class="entry">' +
'          <div class="entry-header"><div class="entry-title">Machine Learning Exploration</div></div>' +
'          <ul class="bullet-list">' +
'            <li>Applied Python with scikit-learn and pandas to explore supervised learning models on real-world datasets.</li>' +
'            <li>Worked with medical AI datasets to understand NLP pipelines and data preprocessing techniques.</li>' +
'          </ul>' +
'        </div>' +
'        <div class="entry">' +
'          <div class="entry-header"><div class="entry-title">MS Office Automation &amp; Templates</div></div>' +
'          <ul class="bullet-list">' +
'            <li>Designed professional Word document and resume templates used by multiple individuals.</li>' +
'            <li>Proficient in Excel for data entry, formatting, and storing/retrieving structured information.</li>' +
'          </ul>' +
'        </div>' +
'      </div>' +
'    </div>' +
'    <div class="sidebar">' +
'      <div class="skill-block">' +
'        <div class="skill-category">Languages</div>' +
'        <div class="skill-tags"><span class="tag highlight">Python</span><span class="tag highlight">JavaScript</span><span class="tag highlight">PHP</span><span class="tag highlight">C++</span><span class="tag">HTML5</span><span class="tag">CSS3</span><span class="tag">SQL</span></div>' +
'      </div>' +
'      <div class="skill-block">' +
'        <div class="skill-category">Frameworks &amp; Libraries</div>' +
'        <div class="skill-tags"><span class="tag highlight">React</span><span class="tag highlight">Machine Learning</span><span class="tag">Bootstrap</span><span class="tag">Tailwind CSS</span></div>' +
'      </div>' +
'      <div class="skill-block">' +
'        <div class="skill-category">Databases</div>' +
'        <div class="skill-tags"><span class="tag highlight">MySQL</span><span class="tag">MS Excel</span></div>' +
'      </div>' +
'      <div class="skill-block">' +
'        <div class="skill-category">Core Skills</div>' +
'        <div class="skill-tags"><span class="tag">Fast Typing</span><span class="tag">IT Support</span><span class="tag">Troubleshooting</span><span class="tag">Multitasking</span><span class="tag">MS Word</span><span class="tag">Customer Service</span></div>' +
'      </div>' +
'      <div class="skill-block">' +
'        <div class="skill-category">Interests</div>' +
'        <div class="hobby-list">' +
'          <div class="hobby-item"><div class="hobby-dot"></div>Template &amp; Resume Design</div>' +
'          <div class="hobby-item"><div class="hobby-dot"></div>Web Development</div>' +
'          <div class="hobby-item"><div class="hobby-dot"></div>AI &amp; Machine Learning</div>' +
'          <div class="hobby-item"><div class="hobby-dot"></div>Tech Troubleshooting</div>' +
'        </div>' +
'      </div>' +
'    </div>' +
'  </div>' +
'</div>' +
'</body>' +
'</html>';

function downloadCV() {
  var blob = new Blob([cvContent], { type: 'text/html' });
  var url  = URL.createObjectURL(blob);
  var a    = document.createElement('a');
  a.href     = url;
  a.download = 'Abdul_Ahad_Resume.html';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

document.getElementById('download-cv-btn').addEventListener('click', function(e) {
  e.preventDefault();
  downloadCV();
});

document.getElementById('cv-social-btn').addEventListener('click', function(e) {
  e.preventDefault();
  downloadCV();
});
