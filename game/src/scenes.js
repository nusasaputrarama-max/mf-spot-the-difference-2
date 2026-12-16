// scenes.js — the three hand-drawn SVG scenes. Each builder takes the variant
// (0 = original, 1 = changed) and returns one picture; the differences list
// names where the two variants disagree, in the picture's 480x360 space.

const W = 480, H = 360;
const pick = (v, a, b) => (v === 0 ? a : b);          // original vs changed value
const only = (v, side, s) => (v === side ? s : "");   // element on one side only

function svgWrap(body) {
  return `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" role="img">${body}</svg>`;
}

/* ---------------- Scene 1 · Café Window (8 differences) ---------------- */
function cafeScene(v) {
  const awning = Array.from({ length: 8 }, (_, i) => {
    const changedStripe = i === 4;
    const fill = changedStripe ? pick(v, "#c2571b", "#1f7a6d") : (i % 2 ? "#f3ddba" : "#c2571b");
    return `<path d="M${i * 60} 18 h60 l-8 34 h-44 z" fill="${fill}"/>`;
  }).join("");
  const bulbs = Array.from({ length: 7 }, (_, i) => {
    const x = 52 + i * 63, y = 74 + Math.sin(i * 1.1) * 8;
    const fill = i === 2 ? pick(v, "#ffd76e", "#ff7d6e") : "#ffd76e";
    return `<line x1="${x}" y1="58" x2="${x}" y2="${y - 7}" stroke="#5a3a22" stroke-width="2"/><circle cx="${x}" cy="${y}" r="7" fill="${fill}" stroke="#b97a1e" stroke-width="2"/>`;
  }).join("");
  const croissants = [0, 1, 2].filter((i) => !(v === 1 && i === 2)).map((i) =>
    `<path d="M${348 + i * 22} 262 q11 -14 22 0 q-11 7 -22 0" fill="#e0a458" stroke="#a96f2c" stroke-width="2"/>`).join("");
  return svgWrap(`
  <rect width="480" height="360" fill="#f7e3c2"/>
  <rect y="288" width="480" height="72" fill="#b97a4e"/>
  ${Array.from({ length: 6 }, (_, i) => `<line x1="${i * 96}" y1="288" x2="${i * 96 - 30}" y2="360" stroke="#9c6238" stroke-width="3"/>`).join("")}
  <rect x="28" y="66" width="196" height="168" rx="10" fill="#bfe3ee" stroke="#5a3a22" stroke-width="6"/>
  <line x1="126" y1="66" x2="126" y2="234" stroke="#5a3a22" stroke-width="5"/>
  <line x1="28" y1="150" x2="224" y2="150" stroke="#5a3a22" stroke-width="5"/>
  <circle cx="74" cy="102" r="19" fill="#ffd76e"/>
  <ellipse cx="168" cy="104" rx="34" ry="13" fill="#ffffff"/>
  <ellipse cx="66" cy="196" rx="40" ry="12" fill="#ffffff" opacity=".85"/>
  ${only(v, 0, `<path d="M150 196 q8 -9 16 0 q8 -9 16 0" fill="none" stroke="#33566b" stroke-width="3" stroke-linecap="round"/>`)}
  ${only(v, 1, `<path d="M150 182 q8 -9 16 0 q8 -9 16 0" fill="none" stroke="#33566b" stroke-width="3" stroke-linecap="round"/>`)}
  ${awning}
  <rect y="10" width="480" height="10" fill="#5a3a22"/>
  ${bulbs}
  <g><circle cx="398" cy="66" r="30" fill="#fff7ea" stroke="#5a3a22" stroke-width="5"/>
  ${Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6; return `<circle cx="${398 + Math.sin(a) * 23}" cy="${66 - Math.cos(a) * 23}" r="2.4" fill="#5a3a22"/>`; }).join("")}
  <line x1="398" y1="66" x2="398" y2="48" stroke="#2e1d12" stroke-width="4" stroke-linecap="round"/>
  <line x1="398" y1="66" x2="${pick(v, 412, 384)}" y2="${pick(v, 74, 74)}" stroke="#c2571b" stroke-width="4" stroke-linecap="round"/>
  <circle cx="398" cy="66" r="4" fill="#2e1d12"/></g>
  <g><rect x="404" y="118" width="58" height="86" rx="6" fill="#2f4f43" stroke="#5a3a22" stroke-width="5"/>
  <text x="433" y="140" text-anchor="middle" font-family="Georgia" font-size="13" fill="#ffe9bd">MENU</text>
  <line x1="414" y1="152" x2="452" y2="152" stroke="#ffe9bd" stroke-width="3"/>
  <line x1="414" y1="166" x2="444" y2="166" stroke="#ffe9bd" stroke-width="3"/>
  <line x1="414" y1="180" x2="450" y2="180" stroke="#ffe9bd" stroke-width="3"/>
  ${only(v, 1, `<path d="M433 186 l3.5 7 7.5 1 -5.5 5 1.5 7.5 -7 -4 -7 4 1.5 -7.5 -5.5 -5 7.5 -1 z" fill="#ffd76e"/>`)}</g>
  <g><path d="M44 96 h34 l-6 30 h-22 z" fill="#a6502a"/>
  ${[0, 1, 2, 3, 4].map((i) => `<path d="M61 96 q${-26 + i * 13} ${-30 - (i % 2) * 12} ${-34 + i * 17} ${-44 - (i % 3) * 8}" fill="none" stroke="#2e7d4f" stroke-width="5" stroke-linecap="round"/>`).join("")}
  <circle cx="40" cy="58" r="7" fill="${pick(v, "#e86a92", "#ffd76e")}"/>
  <circle cx="82" cy="52" r="7" fill="#e86a92"/><circle cx="61" cy="44" r="7" fill="#ff9d5c"/></g>
  <ellipse cx="252" cy="330" rx="150" ry="20" fill="#8c4a63"/>
  <ellipse cx="252" cy="330" rx="118" ry="14" fill="#a65d79"/>
  <g><rect x="238" y="262" width="196" height="14" rx="6" fill="#7c4a26"/>
  <rect x="256" y="276" width="12" height="52" fill="#5a3a22"/><rect x="404" y="276" width="12" height="52" fill="#5a3a22"/>
  <path d="M282 262 h44 l-6 26 h-32 z" fill="${pick(v, "#2b6cb0", "#c22f2f")}"/>
  <path d="M326 268 q20 4 0 16" fill="none" stroke="${pick(v, "#2b6cb0", "#c22f2f")}" stroke-width="6"/>
  <ellipse cx="304" cy="262" rx="22" ry="5" fill="#4a2a16"/>
  <path d="M296 248 q-6 -10 0 -18 M312 248 q-6 -10 0 -18" fill="none" stroke="#c9b8a3" stroke-width="4" stroke-linecap="round"/>
  <ellipse cx="372" cy="268" rx="42" ry="9" fill="#fff7ea" stroke="#c9b8a3" stroke-width="2"/>${croissants}
  <rect x="402" y="226" width="10" height="36" fill="#e86a92"/><circle cx="407" cy="218" r="11" fill="#ff9d5c"/>
  <circle cx="407" cy="218" r="4.5" fill="#c2571b"/></g>
  <g><ellipse cx="110" cy="312" rx="46" ry="26" fill="#e8e0d4"/>
  <circle cx="72" cy="292" r="24" fill="#e8e0d4"/>
  <path d="M54 276 l-4 -18 16 10 M90 276 l4 -18 -16 10" fill="#e8e0d4" stroke="#cbbfa9" stroke-width="2"/>
  <circle cx="64" cy="290" r="3.4" fill="#2e1d12"/><circle cx="82" cy="290" r="3.4" fill="#2e1d12"/>
  <path d="M70 300 q3 3 6 0" fill="none" stroke="#2e1d12" stroke-width="2.4" stroke-linecap="round"/>
  <path d="M148 306 q34 -6 30 -34" fill="none" stroke="#e8e0d4" stroke-width="13" stroke-linecap="round"/>
  <path d="M92 282 q28 12 52 4 l-4 16 q-26 6 -46 -4 z" fill="#8c8c8c" opacity=".35"/>
  ${only(v, 1, `<path d="M56 306 q18 10 36 0 l-4 14 q-14 7 -28 0 z" fill="#c22f2f"/><circle cx="74" cy="322" r="6" fill="#ffd76e"/>`)}
  <ellipse cx="92" cy="334" rx="16" ry="7" fill="#d9cdb8"/><ellipse cx="132" cy="334" rx="16" ry="7" fill="#d9cdb8"/></g>
  <g><rect x="176" y="252" width="12" height="62" fill="#5a3a22"/><rect x="160" y="246" width="46" height="12" rx="5" fill="#7c4a26"/>
  <rect x="164" y="196" width="10" height="52" fill="#7c4a26"/><rect x="196" y="196" width="10" height="52" fill="#7c4a26"/>
  <rect x="164" y="196" width="42" height="10" rx="5" fill="#7c4a26"/></g>`);
}
const cafeDiffs = [
  { x: 270, y: 34, r: 30, label: "One awning stripe changed colour" },
  { x: 178, y: 80, r: 26, label: "A string-light bulb turned coral" },
  { x: 398, y: 66, r: 32, label: "The clock shows a different time" },
  { x: 40, y: 58, r: 24, label: "A plant flower changed colour" },
  { x: 166, y: 190, r: 28, label: "The bird outside flew higher" },
  { x: 433, y: 196, r: 24, label: "A star appeared on the menu board" },
  { x: 304, y: 272, r: 30, label: "The coffee cup changed colour" },
  { x: 392, y: 256, r: 26, label: "One croissant is gone" },
  { x: 74, y: 312, r: 30, label: "The cat gained a red scarf" },
];

/* ---------------- Scene 2 · Night Market (10 differences) ---------------- */
function marketScene(v) {
  const lanterns = Array.from({ length: 6 }, (_, i) => {
    const x = 46 + i * 80, y = 66 + (i % 2) * 16;
    const fill = i === 3 ? pick(v, "#e8452c", "#2b6cb0") : ["#e8452c", "#f2a03d", "#e86a92"][i % 3];
    return `<line x1="${x}" y1="26" x2="${x}" y2="${y - 20}" stroke="#2b2350" stroke-width="2.5"/>
      <ellipse cx="${x}" cy="${y}" rx="19" ry="23" fill="${fill}"/>
      <path d="M${x - 19} ${y} q19 8 38 0 M${x - 16} ${y - 13} q16 7 32 0 M${x - 16} ${y + 13} q16 7 32 0" fill="none" stroke="rgba(0,0,0,.25)" stroke-width="2"/>
      <line x1="${x}" y1="${y + 23}" x2="${x}" y2="${y + 36}" stroke="#ffd76e" stroke-width="3"/>`;
  }).join("");
  const apples = Array.from({ length: v === 0 ? 6 : 5 }, (_, i) =>
    `<circle cx="${92 + (i % 3) * 26}" cy="${252 - Math.floor(i / 3) * 22}" r="12" fill="#d92b2b"/><path d="M${92 + (i % 3) * 26} ${240 - Math.floor(i / 3) * 22} q2 -8 9 -9" fill="none" stroke="#2e7d4f" stroke-width="3"/>`).join("");
  const stars = [[36, 34], [128, 22], [226, 40], [330, 24], [452, 120], [70, 130], [420, 30]]
    .filter((_, i) => !(v === 1 && i === 5))
    .map(([x, y]) => `<path d="M${x} ${y - 7} l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2 z" fill="#ffe9bd"/>`).join("");
  return svgWrap(`
  <rect width="480" height="360" fill="#241d4d"/>
  <rect y="300" width="480" height="60" fill="#171233"/>
  ${stars}
  <circle cx="432" cy="58" r="26" fill="#ffe9bd"/>
  ${only(v, 1, `<circle cx="418" cy="50" r="23" fill="#241d4d"/>`)}
  <path d="M0 30 Q240 66 480 24" fill="none" stroke="#2b2350" stroke-width="3"/>
  ${lanterns}
  <g><rect x="24" y="150" width="196" height="12" fill="#7c4a26"/>
  <path d="M14 150 L122 104 L230 150 z" fill="#c2571b"/>
  ${[0, 1, 2, 3].map((i) => `<path d="M${44 + i * 44} ${137 - i * 0} L122 104 L${76 + i * 44} 150 z" fill="${i % 2 ? "#f3ddba" : "#c2571b"}" opacity=".9"/>`).join("")}
  <rect x="36" y="162" width="10" height="140" fill="#5a3a22"/><rect x="198" y="162" width="10" height="140" fill="#5a3a22"/>
  <rect x="46" y="262" width="152" height="40" fill="#8a5a33"/>
  <line x1="46" y1="282" x2="198" y2="282" stroke="#6e4525" stroke-width="4"/>
  ${apples}
  <g>${[0, 1, 2, 3].map((i) => `<circle cx="${150 + (i % 2) * 26}" cy="${252 - Math.floor(i / 2) * 22}" r="12" fill="#f28c28"/>`).join("")}</g>
  <rect x="86" y="176" width="72" height="30" rx="5" fill="#fff7ea"/>
  <text x="122" y="198" text-anchor="middle" font-family="Georgia" font-weight="bold" font-size="17" fill="#c22f2f">${pick(v, "5k", "7k")}</text></g>
  <g><rect x="262" y="150" width="196" height="12" fill="#7c4a26"/>
  <path d="M252 150 L360 104 L468 150 z" fill="#1f7a6d"/>
  ${[0, 1, 2, 3].map((i) => `<path d="M${282 + i * 44} 137 L360 104 L${314 + i * 44} 150 z" fill="${i % 2 ? "#d8f0e8" : "#1f7a6d"}" opacity=".9"/>`).join("")}
  <rect x="274" y="162" width="10" height="140" fill="#5a3a22"/><rect x="436" y="162" width="10" height="140" fill="#5a3a22"/>
  <rect x="284" y="262" width="152" height="40" fill="#8a5a33"/>
  <line x1="284" y1="282" x2="436" y2="282" stroke="#6e4525" stroke-width="4"/>
  ${[0, 1, 2].map((i) => `<path d="M${300 + i * 46} 262 v-34 h34 v34 z" fill="${["#7b4fa6", "#2b6cb0", "#e86a92"][i]}"/><rect x="${300 + i * 46}" y="238" width="34" height="8" fill="rgba(255,255,255,.35)"/>`).join("")}
  ${only(v, 0, `<circle cx="402" cy="196" r="17" fill="#ffd76e"/><path d="M402 213 q-4 22 6 34" fill="none" stroke="#ffe9bd" stroke-width="2.5"/>`)}
  <circle cx="330" cy="188" r="17" fill="#e8452c"/><path d="M330 205 q4 22 -4 34" fill="none" stroke="#ffe9bd" stroke-width="2.5"/>
  <circle cx="368" cy="178" r="15" fill="#2b6cb0"/><path d="M368 193 q-2 24 4 38" fill="none" stroke="#ffe9bd" stroke-width="2.5"/></g>
  <g><rect x="222" y="196" width="36" height="52" rx="5" fill="#fff7ea" stroke="#5a3a22" stroke-width="3"/>
  <path d="M230 222 h${pick(v, 16, 16)} M${pick(v, 240, 246)} 214 l${pick(v, 8, -8)} 8 l${pick(v, -8, 8)} 8" fill="none" stroke="#1f7a6d" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <rect x="236" y="248" width="8" height="54" fill="#5a3a22"/></g>
  <g><ellipse cx="120" cy="330" rx="86" ry="12" fill="#0f0b26"/>
  <circle cx="72" cy="322" r="17" fill="#2e2a4a" stroke="#8f8bb5" stroke-width="5"/>
  <circle cx="172" cy="322" r="17" fill="#2e2a4a" stroke="#8f8bb5" stroke-width="5"/>
  <path d="M72 322 L116 288 h34 l22 34 M116 288 l-8 -22 h-18" fill="none" stroke="${pick(v, "#e8452c", "#f2a03d")}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
  <rect x="126" y="278" width="36" height="11" rx="5" fill="#171233"/></g>
  <g><ellipse cx="392" cy="330" rx="52" ry="10" fill="#0f0b26"/>
  <rect x="356" y="292" width="72" height="36" fill="#a66a35"/>
  <line x1="356" y1="310" x2="428" y2="310" stroke="#7c4a26" stroke-width="4"/>
  ${only(v, 1, `<circle cx="392" cy="282" r="15" fill="#3a3358"/><path d="M380 272 l-3 -13 12 7 M404 272 l3 -13 -12 7" fill="#3a3358"/><circle cx="386" cy="281" r="2.6" fill="#ffd76e"/><circle cx="398" cy="281" r="2.6" fill="#ffd76e"/><path d="M424 292 q16 -4 12 -20" fill="none" stroke="#3a3358" stroke-width="8" stroke-linecap="round"/>`)}</g>`);
}
const marketDiffs = [
  { x: 432, y: 58, r: 30, label: "The full moon became a crescent" },
  { x: 286, y: 82, r: 28, label: "A lantern turned blue" },
  { x: 70, y: 130, r: 22, label: "A star vanished" },
  { x: 122, y: 191, r: 28, label: "The price tag changed" },
  { x: 118, y: 232, r: 28, label: "One apple is missing" },
  { x: 402, y: 196, r: 28, label: "The yellow balloon floated away" },
  { x: 240, y: 222, r: 26, label: "The sign arrow flipped direction" },
  { x: 122, y: 300, r: 34, label: "The scooter changed colour" },
  { x: 392, y: 284, r: 30, label: "A cat appeared on the crate" },
];

/* ---------------- Scene 3 · Harbor Dusk (12 differences) ---------------- */
function harborScene(v) {
  const waves = Array.from({ length: 9 }, (_, i) => {
    const x = 18 + i * 54, y = 292 + (i % 3) * 20;
    return `<path d="M${x} ${y} q13 -9 27 0 q13 9 27 0" fill="none" stroke="#7fc4c9" stroke-width="3.5" stroke-linecap="round" opacity=".8"/>`;
  }).join("");
  const gulls = [[92, 66], [150, 48], [330, 58], [392, 84]].filter((_, i) => !(v === 1 && i === 2))
    .map(([x, y]) => `<path d="M${x - 13} ${y} q7 -8 13 0 q7 -8 13 0" fill="none" stroke="#3a2c4d" stroke-width="3" stroke-linecap="round"/>`).join("");
  return svgWrap(`
  <defs><linearGradient id="dusk${v}" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#5a4a8c"/><stop offset=".55" stop-color="#e2703a"/><stop offset="1" stop-color="#f7b267"/>
  </linearGradient></defs>
  <rect width="480" height="272" fill="url(#dusk${v})"/>
  <rect y="272" width="480" height="88" fill="#1d5f6e"/>
  <circle cx="240" cy="${pick(v, 238, 252)}" r="34" fill="#ffd76e"/>
  <ellipse cx="240" cy="306" rx="30" ry="6" fill="#ffd76e" opacity=".55"/>
  <ellipse cx="110" cy="86" rx="52" ry="15" fill="#6b5a9e" opacity=".85"/>
  <ellipse cx="368" cy="66" rx="44" ry="13" fill="#6b5a9e" opacity=".85"/>
  ${only(v, 1, `<ellipse cx="300" cy="116" rx="36" ry="11" fill="#7d6bb0" opacity=".8"/>`)}
  ${gulls}
  <g><path d="M52 272 L66 128 h30 l12 144 z" fill="#fff7ea"/>
  <path d="M58 220 h44 l3 26 H55 z M62 168 h38 l3 26 H59 z" fill="#c22f2f"/>
  <rect x="60" y="104" width="42" height="26" rx="4" fill="#2e1d12"/>
  <circle cx="81" cy="117" r="9" fill="${pick(v, "#ffd76e", "#8f8bb5")}"/>
  <path d="M54 104 h54 l-10 -20 h-34 z" fill="#c22f2f"/>
  ${only(v, 0, `<path d="M90 117 L196 92 L196 142 z" fill="#ffe9bd" opacity=".4"/>`)}
  <rect x="74" y="238" width="14" height="34" rx="6" fill="#5a3a22"/></g>
  <g><path d="M168 292 h118 l-18 30 h-82 z" fill="#7c4a26"/>
  <rect x="168" y="282" width="118" height="12" rx="5" fill="#a66a35"/>
  <line x1="228" y1="282" x2="228" y2="168" stroke="#5a3a22" stroke-width="6"/>
  <path d="M234 176 L234 272 L288 272 z" fill="#fff7ea"/>
  <path d="M222 190 L222 272 L182 272 z" fill="#f3ddba"/>
  <path d="M228 168 h34 l-9 10 9 10 h-34 z" fill="${pick(v, "#1f7a6d", "#e8452c")}"/>
  <circle cx="206" cy="302" r="8" fill="#ffd76e"/><circle cx="232" cy="302" r="8" fill="#ffd76e"/>
  ${only(v, 0, `<circle cx="258" cy="302" r="8" fill="#ffd76e"/>`)}
  <path d="M286 292 q22 14 8 30" fill="none" stroke="#c9b8a3" stroke-width="4"/></g>
  <g><path d="M352 306 h92 l-14 24 h-64 z" fill="#2b6cb0"/>
  <rect x="352" y="297" width="92" height="11" rx="5" fill="#1d4e79"/>
  <line x1="398" y1="297" x2="398" y2="216" stroke="#5a3a22" stroke-width="5"/>
  <path d="M403 224 L403 290 L440 290 z" fill="#ffe9bd"/>
  <rect x="366" y="272" width="30" height="25" fill="#8a5a33"/>
  <path d="M366 272 l30 25 M396 272 l-30 25" stroke="#6e4525" stroke-width="3"/>
  ${only(v, 1, `<circle cx="424" cy="282" r="12" fill="none" stroke="#e8452c" stroke-width="7"/><circle cx="424" cy="282" r="12" fill="none" stroke="#fff7ea" stroke-width="7" stroke-dasharray="9 10"/>`)}</g>
  <g><rect x="118" y="316" width="34" height="34" rx="6" fill="#8a5a33"/>
  <path d="M118 328 h34 M118 340 h34" stroke="#6e4525" stroke-width="3.5"/>
  <ellipse cx="176" cy="334" rx="17" ry="20" fill="#a66a35"/>
  <path d="M160 324 h32 M160 344 h32" stroke="#5a3a22" stroke-width="4"/>
  ${only(v, 1, `<path d="M138 316 q4 -22 24 -26" fill="none" stroke="#3a3358" stroke-width="7" stroke-linecap="round"/><circle cx="166" cy="288" r="9" fill="#3a3358"/><circle cx="163" cy="287" r="1.8" fill="#ffd76e"/><circle cx="169" cy="287" r="1.8" fill="#ffd76e"/>`)}</g>
  <g><circle cx="316" cy="330" r="13" fill="#e8452c"/>
  <path d="M303 330 h26" stroke="#fff7ea" stroke-width="6"/>
  <line x1="316" y1="317" x2="316" y2="304" stroke="#5a3a22" stroke-width="4"/>
  <circle cx="316" cy="301" r="4.5" fill="${pick(v, "#ffd76e", "#2e2a4a")}"/></g>
  ${waves}`);
}
const harborDiffs = [
  { x: 240, y: 245, r: 38, label: "The sun sank lower" },
  { x: 300, y: 116, r: 30, label: "A new cloud drifted in" },
  { x: 330, y: 58, r: 26, label: "One gull flew away" },
  { x: 81, y: 117, r: 26, label: "The lighthouse lamp went dark" },
  { x: 150, y: 117, r: 34, label: "The light beam switched off" },
  { x: 245, y: 178, r: 26, label: "The boat flag changed colour" },
  { x: 258, y: 302, r: 24, label: "A porthole light is missing" },
  { x: 424, y: 282, r: 26, label: "A life ring appeared" },
  { x: 158, y: 296, r: 28, label: "A harbor cat is watching" },
  { x: 316, y: 308, r: 26, label: "The buoy light went out" },
];

export const SCENES = [
  { name: "Café Window", blurb: "A quiet café, a cat, and nine small changes.", build: cafeScene, diffs: cafeDiffs, par: 90 },
  { name: "Night Market", blurb: "Lanterns, balloons and a scooter under the moon.", build: marketScene, diffs: marketDiffs, par: 110 },
  { name: "Harbor Dusk", blurb: "Last light on the water — the trickiest hunt.", build: harborScene, diffs: harborDiffs, par: 130 },
];
export const VIEW = { w: W, h: H };
