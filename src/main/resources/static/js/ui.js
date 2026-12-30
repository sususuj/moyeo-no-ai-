// 모든 화면이 함께 쓰는 헤더, 날짜 표시, 도트 그림

const PIXEL_COLORS = {
  k: "#14233f", w: "#fff8e6", s: "#e5d3ac", o: "#ff8a1f", b: "#1b62d1",
  t: "#4fc3b0", c: "#ff9c9c", g: "#58a83c",
};

const CRITTER = [
  ".....g......",
  "....ggg.g...",
  ".....kggg...",
  "...kkkkkk...",
  "..kttttttk..",
  ".kttttttttk.",
  ".ktkttttktk.",
  ".ktkttttktk.",
  ".kttttttttk.",
  ".kcttkkttck.",
  "..kttttttk..",
  "...kk..kk...",
];

const PIXEL_ART = {
  egg: [
    "....kkkk....",
    "..kkwwwwkk..",
    ".kwwwwwwwwk.",
    ".kwwoowwwwk.",
    "kwwooowwwwwk",
    "kwwwoowwbbwk",
    "kwwwwwwbbbwk",
    "kwwwwwwwbbwk",
    "kwoowwwwwwwk",
    "kwooowwwwwsk",
    ".kwoowwwwsk.",
    ".kswwwwwssk.",
    "..kksssskk..",
    "....kkkk....",
  ],
  critter: CRITTER,
  hatched: [
    ...CRITTER.slice(0, 9),
    "kwkwwkkwwkwk",
    "kwwwwwwwbbwk",
    "kwoowwwwwwwk",
    ".kwooowwwsk.",
    "..kksssskk..",
    "....kkkk....",
  ],
};

function pixelSvg(name) {
  const rows = PIXEL_ART[name];
  const rects = rows.flatMap((row, y) =>
    [...row].map((c, x) =>
      c === "." ? "" : `<rect x="${x}" y="${y}" width="1" height="1" fill="${PIXEL_COLORS[c]}"/>`));
  return `<svg viewBox="0 0 12 ${rows.length}" shape-rendering="crispEdges" aria-hidden="true">${rects.join("")}</svg>`;
}

// 태그를 만들고 글자를 넣는다. textContent라서 사용자가 쓴 HTML이 실행되지 않는다.
function createEl(tag, className, text) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text !== undefined) el.textContent = text;
  return el;
}

function formatDate(value) {
  return value.slice(0, 16).replace("T", " ").replaceAll("-", ".");
}

// member가 있으면 로그인 상태, null이면 비로그인 상태의 헤더를 그린다.
function renderHeader(member) {
  const header = document.querySelector("#header");
  header.className = "site-header";
  header.innerHTML = `
    <a class="logo" href="index.html">${pixelSvg("egg")}moyeo</a>
    <nav class="site-nav">${member
      ? `<span class="me"></span><button class="link-button" id="logout" type="button">로그아웃</button>`
      : `<a href="login.html">로그인</a><a href="signup.html">회원가입</a>`}
    </nav>`;
  if (!member) return;

  header.querySelector(".me").textContent = member.nickname;
  header.querySelector("#logout").addEventListener("click", () => {
    // TODO: POST /api/logout
    location.href = "login.html";
  });
}

document.querySelectorAll("[data-pixel]").forEach((el) => {
  el.innerHTML = pixelSvg(el.dataset.pixel);
});

// TODO: 임시 회원 대신 실제 로그인 상태를 넘긴다.
renderHeader(MOCK_MEMBER);
