
// =================================
// MATARIA FOOTBALL CLUB
// =================================

// الأخبار
const news = [
  {
    title: "أخبار نادي المطرية",
    date: "9 ديسمبر 2026",
    description: "تابع آخر أخبار الفريق واستعداداته للمباريات القادمة.",
    image: "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=800"
  },
  {
    title: "استعدادات الفريق",
    date: "9 ديسمبر 2026",
    description: "الفريق يواصل استعداداته لتحقيق نتائج إيجابية.",
    image: "https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?w=800"
  },
  {
    title: "عودة القائد",
    date: "9 ديسمبر 2026",
    description: "يعود ياسر للتدريب االيوم بعد تعافية من اصابته.",
    image: "https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=800"
  }
];

// قائمة اللاعبين
// عدّل البيانات وأضف لاعبي فريقك

const players = [
  {
    name: "ياسر الحريري",
    number: 7,
    position: "جناح أيسر",
    age: 17
  },
  {
    name: "عمار الشامي",
    number: 10,
    position: "جناح أيمن",
    age: 21
  },
  {
    name: "محمد علاء",
    number: 9,
    position: "مهاجم",
    age: 19
  },
  {
    name: "احمد البسيوني",
    number: 5,
    position: "مدافع",
    age: 24
  },
  {
    name: "علاء البسيوني",
    number: 1,
    position: "حارس مرمى",
    age: 24
  },
  {
    name: "ياسين فاروق",
    number: 8,
    position: "وسط ملعب",
    age: 14
  }
];

// المباريات والنتائج
const matches = [
  {
    opponent: "فريق بورسعيد",
    result: "غير محدد",
    date: "الخميس",
    status: "فوز فرق بورسعيد في مباراة الذهاب"
  },
  {
    opponent: "فريق العصافره ",
    result: "VS",
    date: "الجمعه",
    status: "فوز فريق المطريه في الذهاب"
  }
];

// =================================
// عرض الأخبار
// =================================

const newsContainer = document.getElementById("news-container");

newsContainer.innerHTML = news.map(item => `
  <article class="news-card">
    <img src="${item.image}" alt="${item.title}">
    <div class="news-info">
      <small>${item.date}</small>
      <h3>${item.title}</h3>
      <p>${item.description}</p>
    </div>
  </article>
`).join("");

// =================================
// عرض اللاعبين
// =================================

const squadContainer = document.getElementById("squad-container");

document.getElementById("player-count").textContent =
  `عدد اللاعبين: ${players.length}`;

squadContainer.innerHTML = players.map(player => `
  <article class="player-card">
    <div class="player-number">${player.number}</div>
    <h3>${player.name}</h3>
    <p>العمر: ${player.age} سنة</p>
    <span class="player-position">${player.position}</span>
  </article>
`).join("");

// =================================
// عرض المباريات
// =================================

const matchesContainer = document.getElementById("matches-container");

matchesContainer.innerHTML = matches.map(match => `
  <article class="match-card">
    <div>
      <small>${match.status}</small>
      <h3>نادي المطرية × ${match.opponent}</h3>
      <small>${match.date}</small>
    </div>
    <div class="match-score">${match.result}</div>
  </article>
`).join("");
