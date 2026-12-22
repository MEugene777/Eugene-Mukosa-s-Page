const descriptions = {
  'Sports Analytics': 'Building Poisson-distribution scripts in Python (NumPy, SciPy, Pandas) to forecast Premier League fixtures like Manchester United vs. Arsenal.',
  'Football & Tournaments': 'Playing football and running operations for Wings and Fullbacks (WNF All Stars), including designing the 16-team, 31-match Mootball 5.0 format.',
  'Squash & Golf': 'Played squash up to Division 3 at Parklands Sports Club; member at Limuru Golf Club.',
  'Running & Hiking': 'Road runs logged on Strava; hikes completed include Mt. Longido in Arusha and Kithobokoni with Kibali Traders.',
  'Python & Databases': 'Developing with Python 3, PostgreSQL, Java Swing, and HTML/CSS as part of my BBIT coursework at Riara University.',
  'AI & Data Annotation': 'Experience in multilingual French lyric QA (117 tasks) plus English and Kiswahili conversational audio data collection.'
};

const tags = document.querySelectorAll('.tag');
const noteBox = document.getElementById('interest-note');

tags.forEach((tag) => {
  tag.addEventListener('click', () => {
    tags.forEach((t) => t.classList.remove('active'));
    tag.classList.add('active');
    const key = tag.dataset.key;
    if (noteBox && descriptions[key]) {
      noteBox.textContent = descriptions[key];
    }
  });
});

const themeToggle = document.getElementById('theme-toggle');
if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark');
    const isDark = document.body.classList.contains('dark');
    themeToggle.textContent = isDark ? 'Light Mode' : 'Dark Mode';
  });
}

const copyStatus = document.getElementById('copy-status');
const copyPhoneBtn = document.getElementById('copy-phone');
const copyEmailBtn = document.getElementById('copy-email');

async function copyText(value, message) {
  try {
    await navigator.clipboard.writeText(value);
    if (copyStatus) copyStatus.textContent = message;
  } catch {
    if (copyStatus) copyStatus.textContent = value;
  }
}

if (copyPhoneBtn) {
  copyPhoneBtn.addEventListener('click', () => copyText('0792373697', 'Phone number copied.'));
}

if (copyEmailBtn) {
  copyEmailBtn.addEventListener('click', () => copyText('4eugenelemayan@gmail.com', 'Email address copied.'));
}
