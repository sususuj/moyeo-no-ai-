// 화면 확인용 임시 데이터. API를 연결하고 나면 이 파일은 지우면 된다.
// 필드 이름은 임시로 정한 것이니, 직접 만든 응답 DTO에 맞춰 바꾼다.

// null로 바꾸면 비로그인 상태의 헤더를 볼 수 있다.
const MOCK_MEMBER = { id: 1, nickname: "여름방학" };

const MOCK_TITLES = [
  "해변에서 공중전화를 발견했어요",
  "이번 주말에 같이 캠핑 갈 사람 있나요?",
  "비 오는 날 듣기 좋은 노래 추천해 주세요",
  "처음 가입했습니다. 잘 부탁드려요!",
  "어릴 때 보던 만화 다시 정주행하는 중",
];
const MOCK_NICKNAMES = ["여름방학", "모험가", "고글소년", "하모니카"];

// 빈 배열([])로 바꾸면 글이 없을 때의 화면을 볼 수 있다.
const MOCK_POSTS = Array.from({ length: 23 }, (_, i) => ({
  id: 23 - i,
  title: MOCK_TITLES[i % MOCK_TITLES.length],
  content: "아침에 산책하다가 찾았는데, 선이 아무 데도 연결되어 있지 않더라고요.\n\n수화기를 들었더니 내일 날씨를 알려 줬어요. 혹시 비슷한 걸 보신 분 있나요?",
  nickname: MOCK_NICKNAMES[i % MOCK_NICKNAMES.length],
  createdAt: `2026-12-${String(30 - i).padStart(2, "0")}T10:30:00`,
}));

const MOCK_COMMENTS = [
  { id: 1, nickname: "모험가", content: "저도 봤어요! 저는 내일 눈이 온다고 하던데요.", createdAt: "2026-12-30T11:02:00" },
  { id: 2, nickname: "여름방학", content: "같은 전화인데 날씨가 다르네요.", createdAt: "2026-12-30T11:15:00" },
];
