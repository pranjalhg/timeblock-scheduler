const activityData = [
  { emoji: "🌅", label: "Morning", default: "Walk/run + Affirmations + Plan the day" },
  { emoji: "📚", label: "Focus Time 1", default: "Study (college/certification/language)" },
  { emoji: "🍲", label: "Health", default: "Prep and eat a simple meal" },
  { emoji: "🧘‍♀️", label: "Body Reset", default: "Yoga/Pilates/stretching" },
  { emoji: "💻", label: "Career Time", default: "Freelance/job prep/data science" },
  { emoji: "💫", label: "Dream Work", default: "Acting/modeling practice OR research" },
  { emoji: "🛁", label: "Night Ritual", default: "Skincare, hygiene, journaling" },
  { emoji: "🔒", label: "Emotions Slot", default: "Feel/cry/reflect" }
];
const imageMap = [
  "images/morning.jpg",
  "images/study.jpg",
  "images/health.jpg",
  "images/bodyreset.jpg",
  "images/career.jpg",
  "images/dreamwork.jpg",
  "images/nightritual.jpg",
  "images/emotions.jpg"
];


const container = document.getElementById('timeBlocksContainer');
activityData.forEach((block, i) => {
  const div = document.createElement('div');
  div.className = 'block';
  div.innerHTML = `
  <div class="block-bg" style="background-image: url('${imageMap[i]}');">
    <span class="block-emoji">${block.emoji}</span>
    <span class="block-title">${block.label}</span>

    <label>Activity:</label>
    <select>
      <option>${block.default}</option>
      <option>Music</option>
      <option>Cooking</option>
      <option>Creative Writing</option>
    </select>

    <label>Time:</label>
    <select class="time-select">
      ${[15, 30, 45, 60, 90].map(t => `<option>${t}</option>`).join('')}
    </select> mins

    <!-- Start Timer button -->
   <button class="start-timer-btn">
  Start Timer
</button>

  </div>
`;
  container.appendChild(div);
});
window.addEventListener('beforeprint', () => {
  document.querySelectorAll('select').forEach(select => {
    const label = document.createElement('span');
    label.textContent = select.options[select.selectedIndex].text;
    label.style.fontWeight = 'normal';
    select.style.display = 'none';
    select.parentElement.appendChild(label);
  });
});

window.addEventListener('afterprint', () => {
  document.querySelectorAll('select').forEach(select => {
    select.style.display = '';
    const labels = select.parentElement.querySelectorAll('span');
    labels.forEach(span => span.remove());
  });
});
// After blocks appended
container.querySelectorAll('.block').forEach(block => {
  const startBtn = block.querySelector('.start-timer-btn');
  const timeSelect = block.querySelector('.time-select');

  startBtn.addEventListener('click', () => {
    const selectedMinutes = timeSelect.value;
    if (!selectedMinutes) {
      alert('Please select a time.');
      return;
    }
    // Open timer page with presetMinutes param
    window.location.href = `timer.html?presetMinutes=${selectedMinutes}`;
  });
});
