// AI 사무실 직원 캐릭터 (총 18명: 부장 1 · 팀장 4 · 검수 팀장 1 · 직원 12) + 표정 8가지.
// drawChar(id, expr) → SVG 문자열. expr: normal, focus, busy, happy, sleepy, surprise, sad, excited
// 대사를 바꾸려면 아래 SAY_* 줄을 고치거나, 직원별로 say:[...] 를 따로 적어 주세요.
// 캐릭터(동물)를 바꾸려면 각 직원의 a: 값을 HEAD 목록 중 하나로 바꾸면 돼요.
(function(){
const HEAD={
 panda:{fur:"#fff",ears:`<circle cx="-22" cy="-74" r="9" fill="#2b2b2b"/><circle cx="22" cy="-74" r="9" fill="#2b2b2b"/>`,face:`<ellipse cx="-11" cy="-47" rx="8.5" ry="9.5" fill="#2b2b2b" transform="rotate(-20 -11 -47)"/><ellipse cx="11" cy="-47" rx="8.5" ry="9.5" fill="#2b2b2b" transform="rotate(20 11 -47)"/>`,dark:1},
 fox:{fur:"#ff9a4d",ears:`<path d="M-28,-60 L-26,-90 L-8,-72Z" fill="#ff9a4d"/><path d="M28,-60 L26,-90 L8,-72Z" fill="#ff9a4d"/><path d="M-24,-66 L-23,-82 L-13,-72Z" fill="#2b2118"/><path d="M24,-66 L23,-82 L13,-72Z" fill="#2b2118"/>`,face:`<path d="M-30,-48 Q-16,-44 0,-30 Q16,-44 30,-48 Q30,-24 0,-23 Q-30,-24 -30,-48Z" fill="#fff4e8"/>`},
 cat:{fur:"#ffd7a8",ears:`<path d="M-26,-62 L-24,-88 L-8,-72Z" fill="#ffd7a8"/><path d="M26,-62 L24,-88 L8,-72Z" fill="#ffd7a8"/><path d="M-22,-68 L-21,-80 L-13,-72Z" fill="#ffb3c1"/><path d="M22,-68 L21,-80 L13,-72Z" fill="#ffb3c1"/>`,face:`<path d="M-6,-74 q3,6 0,10 M0,-76 v12 M6,-74 q-3,6 0,10" stroke="#e8b07c" stroke-width="2" fill="none"/>`},
 bear:{fur:"#c8915f",ears:`<circle cx="-22" cy="-74" r="10" fill="#c8915f"/><circle cx="22" cy="-74" r="10" fill="#c8915f"/><circle cx="-22" cy="-74" r="5" fill="#a8744a"/><circle cx="22" cy="-74" r="5" fill="#a8744a"/>`,face:`<ellipse cx="0" cy="-38" rx="11" ry="8" fill="#fff3e6"/>`},
 squirrel:{fur:"#d9884a",ears:`<path d="M-24,-64 Q-30,-88 -14,-78Z" fill="#d9884a"/><path d="M24,-64 Q30,-88 14,-78Z" fill="#d9884a"/>`,face:`<ellipse cx="0" cy="-38" rx="13" ry="9" fill="#fff0de"/>`,tail:`<path d="M18,-8 Q50,-10 44,-46 Q40,-66 26,-58 Q40,-40 18,-20Z" fill="#c9743a"/>`},
 hamster:{fur:"#ffcf8a",ears:`<circle cx="-20" cy="-74" r="7" fill="#f2a95a"/><circle cx="20" cy="-74" r="7" fill="#f2a95a"/>`,face:`<ellipse cx="-17" cy="-38" rx="9" ry="8" fill="#fff0de"/><ellipse cx="17" cy="-38" rx="9" ry="8" fill="#fff0de"/>`},
 dog:{fur:"#f2d2a2",ears:`<ellipse cx="-28" cy="-56" rx="9" ry="16" fill="#b9864f" transform="rotate(20 -28 -56)"/><ellipse cx="28" cy="-56" rx="9" ry="16" fill="#b9864f" transform="rotate(-20 28 -56)"/>`,face:`<ellipse cx="0" cy="-38" rx="11" ry="8" fill="#fff3e6"/><ellipse cx="12" cy="-56" rx="7" ry="8" fill="#d9a970"/>`},
 owl:{fur:"#8d6e9e",ears:`<path d="M-26,-66 L-30,-84 L-14,-74Z" fill="#8d6e9e"/><path d="M26,-66 L30,-84 L14,-74Z" fill="#8d6e9e"/>`,face:`<circle cx="-11" cy="-48" r="10" fill="#f6ecd9"/><circle cx="11" cy="-48" r="10" fill="#f6ecd9"/><path d="M-3,-40 L3,-40 L0,-34Z" fill="#f5b940"/>`,beak:1},
 turtle:{fur:"#9bd18a",ears:"",face:"",shell:`<ellipse cx="0" cy="-16" rx="26" ry="18" fill="#6b8f4e"/><path d="M-14,-24 h28 M-18,-12 h36 M0,-32 v32" stroke="#557539" stroke-width="2"/>`},
 penguin:{fur:"#2f3446",ears:"",face:`<path d="M-24,-50 Q-22,-30 0,-27 Q22,-30 24,-50 Q16,-66 0,-58 Q-16,-66 -24,-50Z" fill="#fff"/><path d="M-4,-40 L4,-40 L0,-34Z" fill="#f59e0b"/>`,beak:1,feet:"#f59e0b"},
 raccoon:{fur:"#a7a9b4",ears:`<path d="M-26,-64 L-24,-86 L-10,-74Z" fill="#a7a9b4"/><path d="M26,-64 L24,-86 L10,-74Z" fill="#a7a9b4"/>`,face:`<path d="M-26,-52 Q-11,-40 0,-50 Q11,-40 26,-52 Q20,-40 0,-42 Q-20,-40 -26,-52Z" fill="#3a3d4a"/><ellipse cx="0" cy="-38" rx="10" ry="7" fill="#f2f2f5"/>`,dark:1},
 duck:{fur:"#fff36b",ears:`<path d="M-2,-76 q4,-12 10,-6" stroke="#f5d000" stroke-width="3" fill="none"/>`,face:`<ellipse cx="0" cy="-38" rx="12" ry="6" fill="#f59e0b"/>`,beak:1,feet:"#f59e0b"},
};
const ACC={
 glasses:`<circle cx="-11" cy="-48" r="8" fill="none" stroke="#2b2e3d" stroke-width="2.2"/><circle cx="11" cy="-48" r="8" fill="none" stroke="#2b2e3d" stroke-width="2.2"/><path d="M-3,-48 h6" stroke="#2b2e3d" stroke-width="2"/>`,
 headset:`<path d="M-30,-52 Q-30,-86 0,-86 Q30,-86 30,-52" stroke="#2b2e3d" stroke-width="4" fill="none"/><rect x="-36" y="-58" width="9" height="16" rx="4" fill="#2b2e3d"/><rect x="27" y="-58" width="9" height="16" rx="4" fill="#2b2e3d"/><path d="M-32,-44 q4,10 16,9" stroke="#2b2e3d" stroke-width="2" fill="none"/>`,
 mug:`<rect x="20" y="-22" width="12" height="13" rx="3" fill="#fff"/><path d="M32,-19 q5,3 0,7" stroke="#fff" stroke-width="2" fill="none"/>`,
 pen:`<rect x="24" y="-74" width="4" height="18" rx="2" fill="#f87171" transform="rotate(35 26 -65)"/>`,
 watch:`<circle cx="-22" cy="-12" r="4.5" fill="#f4f1ea" stroke="#2b2e3d" stroke-width="1.5"/><path d="M-22,-12 v-3 M-22,-12 h2" stroke="#2b2e3d" stroke-width="1"/>`,
 bell:`<text x="16" y="-70" font-size="14">🔔</text>`,
 earphone:`<circle cx="-27" cy="-46" r="3.5" fill="#fff"/><circle cx="27" cy="-46" r="3.5" fill="#fff"/><path d="M-27,-43 q2,14 10,18 M27,-43 q-2,14 -10,18" stroke="#fff" stroke-width="1.2" fill="none"/>`,
 calc:`<rect x="17" y="-26" width="14" height="18" rx="2" fill="#2b2e3d"/><rect x="19" y="-24" width="10" height="4" fill="#9be7c4"/><circle cx="21" cy="-15" r="1.2" fill="#fff"/><circle cx="25" cy="-15" r="1.2" fill="#fff"/><circle cx="21" cy="-11" r="1.2" fill="#fff"/><circle cx="25" cy="-11" r="1.2" fill="#fff"/>`,
 magnifier:`<circle cx="30" cy="-26" r="8" fill="#bfe8ff" fill-opacity=".5" stroke="#2b2e3d" stroke-width="2.5"/><path d="M24,-20 l-8,8" stroke="#2b2e3d" stroke-width="3" stroke-linecap="round"/>`,
 hat:`<path d="M-24,-70 Q0,-96 24,-70Z" fill="#5b4636"/><ellipse cx="0" cy="-70" rx="30" ry="5" fill="#5b4636"/>`,
 report:`<rect x="16" y="-28" width="16" height="20" rx="2" fill="#fff"/><path d="M19,-23 h10 M19,-19 h10 M19,-15 h7" stroke="#9aa1b5" stroke-width="1.2"/>`,
 camera:`<rect x="14" y="-26" width="20" height="14" rx="3" fill="#2b2e3d"/><circle cx="24" cy="-19" r="4.5" fill="#60a5fa" stroke="#fff" stroke-width="1"/>`,
 clapper:`<rect x="14" y="-24" width="20" height="13" rx="1.5" fill="#2b2e3d"/><path d="M14,-24 l20,-5 l1,3 l-20,5Z" fill="#fff"/><path d="M18,-27 l2,3 M24,-28.5 l2,3 M30,-30 l2,3" stroke="#2b2e3d" stroke-width="1.4"/>`,
 phone:`<rect x="18" y="-28" width="11" height="19" rx="2.5" fill="#2b2e3d"/><rect x="19.5" y="-26" width="8" height="14" rx="1" fill="#9be7c4"/><path d="M22,-21 l4,2 -4,2Z" fill="#2b2e3d"/>`,
 cards:`<rect x="14" y="-27" width="14" height="16" rx="2" fill="#fff" stroke="#c4b5fd" stroke-width="1.2" transform="rotate(-10 21 -19)"/><rect x="18" y="-25" width="14" height="16" rx="2" fill="#fff" stroke="#a78bfa" stroke-width="1.2"/><path d="M21,-20 h8 M21,-16 h6" stroke="#a78bfa" stroke-width="1.2"/>`,
 stamp:`<rect x="20" y="-30" width="6" height="10" rx="2" fill="#7c2d12"/><rect x="16" y="-20" width="14" height="5" rx="1.5" fill="#b91c1c"/><text x="23" y="-7" font-size="6" font-weight="900" text-anchor="middle" fill="#b91c1c">OK</text>`,
};

// ───── 팀 정보 (옷 색) ─────
const TEAMS={
 hq:       {name:"본부",         color:"#facc15"},
 youtube:  {name:"유튜브 팀",     tag:"YT", color:"#ef4444"},   // 빨간색
 naver:    {name:"네이버 팀",     tag:"N",  color:"#7fdcd0"},   // 연한 청록색
 instagram:{name:"인스타그램 팀", tag:"IG", color:"#c4b5fd"},   // 라벤더색
 tiktok:   {name:"틱톡 팀",       tag:"TT", color:"#3b82f6"},   // 파란색
 qa:       {name:"검수 팀",       color:"#cbd5e1"},
};

// ───── 직급별 공통 대사 ─────
const SAY_BOSS  =["자, 일합시다!","대표님, 보고 드릴 시간입니다.","결재 부탁드립니다"];
const SAY_LEAD  =["부장님, 보고 드릴 시간입니다.","다들 착석해 주세요.","회의 하겠습니다"];
const SAY_STAFF =["팀장님, 저 할 일 끝냈어요~","아직 시간이 더 필요합니다.","퇴근하고 싶어요...","회식 언제 하나요?"];

// 직원은 모두 같은 동물(STAFF_ANIMAL)로 통일하고, 팀 색 옷으로만 구분해요.
const STAFF_ANIMAL="hamster";

// ───── 조직도 (18명) ─────
// boss: 보고 받는 사람 id / duty: 맡은 일 / schedule: 정기 보고
const TEAM={
 // 부장 1명 — 대표와 직접 소통, 각 팀장에게 업무 배분, 결과 취합 후 대표 결재
 boss:{rank:"부장",team:"hq",a:"panda",ai:1,acc:["headset","glasses","mug"],animal:"판다",
   boss:null,
   duty:"대표 지시 접수 → 팀장들에게 업무 배분 → 결과 취합 후 대표 결재 요청",
   schedule:[{when:"평일 09:00 (KST)",what:"오늘 할 일 정리해서 대표에게 보고"}],
   say:SAY_BOSS},

 // 팀장 4명 + 검수 팀장 1명
 yt_lead:{rank:"팀장",team:"youtube",a:"raccoon",acc:["clapper"],animal:"라쿤",boss:"boss",
   duty:"유튜브 팀 업무 배분·관리 → 검수 요청 → 부장 보고",
   schedule:[{when:"매주 월요일 오전",what:"유튜브 노출 통계 취합 보고"}],say:SAY_LEAD},
 nv_lead:{rank:"팀장",team:"naver",a:"owl",acc:["glasses","report"],animal:"부엉이",boss:"boss",
   duty:"네이버 팀 업무 배분·관리 → 검수 요청 → 부장 보고",
   schedule:[{when:"매주 월요일 오전",what:"네이버 노출 통계 취합 보고"}],say:SAY_LEAD},
 ig_lead:{rank:"팀장",team:"instagram",a:"fox",acc:["pen","phone"],animal:"여우",boss:"boss",
   duty:"인스타그램 팀 업무 배분·관리 → 검수 요청 → 부장 보고",
   schedule:[{when:"매주 월요일 오전",what:"인스타그램 노출 통계 취합 보고"}],say:SAY_LEAD},
 tt_lead:{rank:"팀장",team:"tiktok",a:"penguin",acc:["earphone"],animal:"펭귄",boss:"boss",
   duty:"틱톡 팀 업무 배분·관리 → 검수 요청 → 부장 보고",
   schedule:[{when:"매주 월요일 오전",what:"틱톡 노출 통계 취합 보고"}],say:SAY_LEAD},
 qa_lead:{rank:"검수 팀장",team:"qa",a:"dog",acc:["hat","magnifier"],animal:"강아지",boss:"boss",
   duty:"각 팀 결과물 검수 → 오류 있으면 해당 팀장에게 반려, 없으면 통과",
   say:SAY_LEAD},

 // 유튜브 팀 (빨간색) — 3명
 yt_shorts:{rank:"사원",team:"youtube",job:"쇼츠 제작",acc:["phone"],boss:"yt_lead"},
 yt_video: {rank:"사원",team:"youtube",job:"영상 제작",acc:["camera"],boss:"yt_lead"},
 yt_comm:  {rank:"사원",team:"youtube",job:"커뮤니케이션",acc:["bell"],boss:"yt_lead"},

 // 네이버 팀 (연한 청록색) — 4명
 nv_keyword:{rank:"사원",team:"naver",job:"키워드 및 주제 조사",acc:["magnifier"],boss:"nv_lead"},
 nv_post:   {rank:"사원",team:"naver",job:"포스트 작성",acc:["pen","report"],boss:"nv_lead"},
 nv_clip:   {rank:"사원",team:"naver",job:"클립 제작",acc:["clapper"],boss:"nv_lead"},
 nv_comm:   {rank:"사원",team:"naver",job:"커뮤니케이션",acc:["bell"],boss:"nv_lead"},

 // 인스타그램 팀 (라벤더색) — 3명
 ig_reels:{rank:"사원",team:"instagram",job:"릴스 제작",acc:["phone"],boss:"ig_lead"},
 ig_card: {rank:"사원",team:"instagram",job:"카드뉴스 제작",acc:["cards"],boss:"ig_lead"},
 ig_comm: {rank:"사원",team:"instagram",job:"커뮤니케이션",acc:["bell"],boss:"ig_lead"},

 // 틱톡 팀 (파란색) — 2명
 tt_video:{rank:"사원",team:"tiktok",job:"영상 제작",acc:["camera"],boss:"tt_lead"},
 tt_comm: {rank:"사원",team:"tiktok",job:"커뮤니케이션",acc:["bell"],boss:"tt_lead"},
};

// 직원 기본값 채우기 (동물·대사·옷 색·넥타이 없음)
const ANIMAL_KO={hamster:"햄스터"};
for(const id in TEAM){
  const c=TEAM[id];
  if(c.rank==="사원"){
    c.a ??= STAFF_ANIMAL;
    c.animal ??= ANIMAL_KO[c.a]||c.a;
    c.tie ??= "none";
    c.tag ??= TEAMS[c.team].tag;
    c.say ??= SAY_STAFF;
    c.duty ??= `${c.job} 담당 → 결과물을 팀장에게 전달`;
  }
  c.shirt ??= TEAMS[c.team].color;
}

// 업무 흐름
const FLOW=[
 "대표 → 부장: 지시는 부장에게만 전달",
 "부장 → 각 팀장: 업무 배분",
 "팀장 → 팀원: 업무 배분 및 진행 관리·감독",
 "팀원 → 팀장: 결과물 전달",
 "팀장 → 검수 팀장: 취합본 검수 요청",
 "검수 팀장 → 팀장: 오류 있으면 반려(팀장이 팀원에게 재지시) / 없으면 통과",
 "팀장 → 부장: 검수 통과본 보고",
 "부장 → 대표: 전체 결과 취합 후 결재 요청",
];

// 도우미 함수
const membersOf = teamKey => Object.keys(TEAM).filter(id=>TEAM[id].team===teamKey);
const reportsTo = id => Object.keys(TEAM).filter(k=>TEAM[k].boss===id);

// ───── 표정 부품 ─────
function eye(x,y,k,dark){
  const W = dark ? "#fff" : "#2b2118";
  if(k==="normal"||k==="surprise"){const r=k==="surprise"?5.2:4.2;return `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*1.15}" fill="#2b2118"/><circle cx="${x+1.5}" cy="${y-1.8}" r="${r*.42}" fill="#fff"/><circle cx="${x-1.2}" cy="${y+1.6}" r="${r*.2}" fill="#fff"/>`}
  if(k==="focus") return `<ellipse cx="${x}" cy="${y+1}" rx="3.6" ry="2.6" fill="#2b2118"/><circle cx="${x+1}" cy="${y}" r="1" fill="#fff"/>`;
  if(k==="busy") return `<path d="M${x-5},${y+1} q5,-3 10,0" stroke="${W}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;
  if(k==="happy") return `<path d="M${x-5},${y+1} q5,-7 10,0" stroke="${W}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;
  if(k==="sleepy") return `<path d="M${x-5},${y} q5,4 10,0" stroke="${W}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;
  if(k==="sad") return `<ellipse cx="${x}" cy="${y}" rx="4" ry="4.6" fill="#2b2118"/><circle cx="${x+1.3}" cy="${y-1.6}" r="1.7" fill="#fff"/>`;
  if(k==="excited") return `<path d="M${x},${y-6} l1.8,4 4.3,.4 -3.3,2.8 1,4.2 -3.8,-2.3 -3.8,2.3 1,-4.2 -3.3,-2.8 4.3,-.4Z" fill="#f5b940" stroke="#2b2118" stroke-width=".8"/>`;
  return "";
}
function brows(k,y){
  if(k==="busy") return `<path d="M-15,${y-9} l9,4" stroke="#5b3a2e" stroke-width="2.4" stroke-linecap="round"/><path d="M15,${y-9} l-9,4" stroke="#5b3a2e" stroke-width="2.4" stroke-linecap="round"/>`;
  if(k==="sad") return `<path d="M-15,${y-6} l9,-4" stroke="#5b3a2e" stroke-width="2.2" stroke-linecap="round"/><path d="M15,${y-6} l-9,-4" stroke="#5b3a2e" stroke-width="2.2" stroke-linecap="round"/>`;
  if(k==="focus") return `<path d="M-15,${y-8} l9,1" stroke="#5b3a2e" stroke-width="2" stroke-linecap="round"/><path d="M15,${y-8} l-9,1" stroke="#5b3a2e" stroke-width="2" stroke-linecap="round"/>`;
  return "";
}
function mouth(k,y){
  return {
   normal:`<path d="M-4,${y} q2,3 4,0 q2,3 4,0" stroke="#5b3a2e" stroke-width="1.6" fill="none" stroke-linecap="round"/>`,
   focus:`<path d="M-3,${y+1} h6" stroke="#5b3a2e" stroke-width="1.8" stroke-linecap="round"/>`,
   busy:`<path d="M-5,${y+2} q2.5,-3 5,0 q2.5,3 5,0" stroke="#5b3a2e" stroke-width="1.8" fill="none" stroke-linecap="round"/>`,
   happy:`<path d="M-6,${y-1} q6,8 12,0 Z" fill="#c2453a"/>`,
   sleepy:`<ellipse cx="2" cy="${y+1}" rx="2.2" ry="1.6" fill="#5b3a2e"/>`,
   surprise:`<ellipse cx="0" cy="${y+1.5}" rx="3" ry="3.8" fill="#5b3a2e"/>`,
   sad:`<path d="M-5,${y+3} q5,-5 10,0" stroke="#5b3a2e" stroke-width="1.8" fill="none" stroke-linecap="round"/>`,
   excited:`<path d="M-7,${y-1} q7,10 14,0 Z" fill="#c2453a"/>`,
  }[k] || "";
}
function extra(k){
  if(k==="busy") return `<path d="M27,-66 q4,7 0,10 q-4,-3 0,-10Z" fill="#7dd3fc"/><text x="-40" y="-70" font-size="13">💢</text>`;
  if(k==="sad") return `<path d="M-13,-42 q-2,8 1,11 q3,-3 -1,-11Z" fill="#7dd3fc"/>`;
  if(k==="sleepy") return `<circle cx="9" cy="-33" r="2.6" fill="#bfe8ff" opacity=".9"/>`;
  if(k==="happy") return `<text x="24" y="-68" font-size="13">✨</text>`;
  if(k==="excited") return `<text x="-42" y="-68" font-size="13">🎉</text><text x="26" y="-68" font-size="13">🎉</text>`;
  if(k==="surprise") return `<text x="24" y="-70" font-size="15" font-weight="900" fill="#f5b940">!</text>`;
  return "";
}
function drawChar(id, k){
  const c = TEAM[id], h = HEAD[c.a], fur = h.fur;
  const tie = c.tie==="wide" ? `<path d="M-5,-27 L5,-27 L3.5,-10 L0,-6 L-3.5,-10Z" fill="#7c2d12"/>` : c.tie==="none" ? "" : `<path d="M-3,-27 L3,-27 L1.5,-14 L0,-11 L-1.5,-14Z" fill="#2b2e3d"/>`;
  const tag = c.tag ? `<rect x="-9" y="-22" width="18" height="9" rx="2" fill="#fff"/><text x="0" y="-15.5" font-size="6" font-weight="900" text-anchor="middle" fill="#12131a">${c.tag}</text>` : "";
  const up = k==="excited";
  const arms = up ? `<ellipse cx="-24" cy="-30" rx="5" ry="9" fill="${fur}" transform="rotate(-30 -24 -30)"/><ellipse cx="24" cy="-30" rx="5" ry="9" fill="${fur}" transform="rotate(30 24 -30)"/>`
                  : `<ellipse cx="-20" cy="-16" rx="5" ry="8" fill="${fur}" transform="rotate(20 -20 -16)"/><ellipse class="arm r" cx="20" cy="-16" rx="5" ry="8" fill="${fur}" transform="rotate(-20 20 -16)"/>`;
  const feet = h.feet || fur;
  const dk = h.dark && ["busy","happy","sleepy"].includes(k);
  const blushO = k==="excited"||k==="happy" ? .85 : .5;
  return `${h.tail||""}<ellipse cx="-9" cy="2" rx="7" ry="5" fill="${feet}"/><ellipse cx="9" cy="2" rx="7" ry="5" fill="${feet}"/>${h.shell||""}
   <path d="M-18,-2 Q-22,-26 -12,-28 L12,-28 Q22,-26 18,-2 Q0,4 -18,-2Z" fill="${c.shirt}"/>
   ${c.ai?`<text x="0" y="-9" font-size="9" font-weight="900" text-anchor="middle" fill="#12131a">AI</text>`:tie}${tag}
   ${arms}${h.ears}<ellipse cx="0" cy="-50" rx="30" ry="27" fill="${fur}"/>${h.face}
   ${eye(-11,-48,k,dk)}${eye(11,-48,k,dk)}${brows(k,-48)}
   <ellipse cx="-19" cy="-38" rx="5.5" ry="3.2" fill="#ff8fa3" opacity="${blushO}"/><ellipse cx="19" cy="-38" rx="5.5" ry="3.2" fill="#ff8fa3" opacity="${blushO}"/>
   ${h.beak?"":`<ellipse cx="0" cy="-41" rx="3" ry="2.2" fill="#5b3a2e"/>`}${h.beak?"":mouth(k,-36)}
   ${(c.acc||[]).map(a=>ACC[a]).join("")}${extra(k)}`;
}
window.CHAR = { TEAM, TEAMS, FLOW, membersOf, reportsTo, drawChar };
})();
