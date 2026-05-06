const wordList = ["Love","Freedom","Gratitude","Future","Adventure","Courage","Harmony"];
let currentIndex = 0;
let score = 0;

const langNames = { ja:"Japanese", hi:"Hindi", es:"Spanish", fr:"French", de:"German" };
const langSelect = document.getElementById('language-select');
const backLangLabel = document.getElementById('back-lang-label');

async function translateWord(word, targetLang, loaderId) {
  try {
    const res = await fetch(
      `https://api.mymemory.translated.net/get?q=${encodeURIComponent(word)}&langpair=en|${targetLang}`
    );
    const data = await res.json();
    return data?.responseData?.translatedText || "...";
  } catch (e) { return "Error"; }
}

async function loadNextWord() {
  if (currentIndex >= wordList.length) {
    document.getElementById('game-container').classList.add('hidden');
    document.getElementById('completion-screen').classList.remove('hidden');
    return;
  }
  const word = wordList[currentIndex];
  const targetLang = langSelect.value;
  document.getElementById('card-inner').classList.remove('is-flipped');
  document.getElementById('f-word').textContent = word;
  backLangLabel.textContent = langNames[targetLang] + " Translation";
  const translated = await translateWord(word, targetLang, 'loader');
  document.getElementById('b-word').textContent = translated;
  updateUI();
}

function flipCard() {
  document.getElementById('card-inner').classList.toggle('is-flipped');
}

function nextCard(knewIt) {
  if (knewIt) score += 10;
  currentIndex++;
  loadNextWord();
}

function updateUI() {
  document.getElementById('progress-fill').style.width =
    `${(currentIndex / wordList.length) * 100}%`;
  document.getElementById('card-counter').textContent =
    `Card ${Math.min(currentIndex+1, wordList.length)} of ${wordList.length}`;
  document.getElementById('score-display').textContent = `Score: ${score}`;
}

langSelect.addEventListener('change', () => {
  if (currentIndex < wordList.length) loadNextWord();
  document.getElementById('u-back-lang-label').textContent =
    langNames[langSelect.value] + " Translation";
});

async function translateUserInput() {
  const input = document.getElementById('user-input').value.trim();
  if (!input) return;
  const targetLang = langSelect.value;
  document.getElementById('user-card-inner').classList.remove('is-flipped');
  document.getElementById('u-front-text').textContent = input;
  const translated = await translateWord(input, targetLang, 'user-loader');
  document.getElementById('u-back-text').textContent = translated;
}

function flipUserCard() {
  document.getElementById('user-card-inner').classList.toggle('is-flipped');
}

function clearUserCard() {
  document.getElementById('user-input').value = "";
  document.getElementById('user-card-inner').classList.remove('is-flipped');
  document.getElementById('u-front-text').textContent = "Your word";
  document.getElementById('u-back-text').textContent = "Translation";
}

loadNextWord();
