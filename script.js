let currentPrefix = '';
let currentSuffix = '';

const latinNormal = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

const fontMaps = [
  {
    name: "Жирный с засечками (Bold Serif)",
    map: "𝐀𝐁𝐂𝐃𝐄𝐅𝐆𝐇𝐈𝐉𝐊𝐋𝐌𝐍𝐎𝐏𝐐𝐑𝐒𝐓𝐔𝐕𝐖𝐗𝐘𝐙𝐚𝐛𝐜𝐝𝐞𝐟𝐠𝐡𝐢𝐣𝐤𝐥𝐦𝐧𝐨𝐩𝐪𝐫𝐬𝐭𝐮𝐯𝐰𝐱𝐲𝐳𝟎𝟏𝟐𝟑𝟒𝟓𝟔𝟕𝟖𝟗"
  },
  {
    name: "Жирный без засечек (Bold Sans)",
    map: "𝗔𝗕𝗖𝗗𝗘𝗙𝗚𝗛𝗜𝗝𝗞𝗟𝗠𝗡𝗢𝗣𝗤𝗥𝗦𝗧𝗨𝗩𝗪𝗫𝗬𝗭𝗮𝗯𝗰𝗱𝗲𝗳𝗴𝗵𝗶𝗷𝗸𝗹𝗺𝗻𝗼𝗽𝗾𝗿𝘀𝘁𝘂𝘃𝘄𝘅𝘆𝘇𝟬𝟭𝟮𝟑𝟒𝟓𝟔𝟕𝟖𝟗"
  },
  {
    name: "Готический / Фрактура (Gothic)",
    map: "𝔄𝔅ℭ𝔇𝔈𝔉𝔊ℌℑ𝔍𝔎𝔏𝔐𝔑𝔒𝔓𝔔ℜ𝔖𝔗𝔘𝔙𝔚𝔛𝔜ℨ𝔞𝔟𝔠𝔡𝔢𝔣𝔤𝔥𝔦𝔧𝔨𝔩𝔪𝔫𝔬𝔭𝔮𝔯𝔰𝔱𝔲𝔳𝔴𝔵𝔶𝔷0123456789"
  },
  {
    name: "Жирный готический (Bold Fraktur)",
    map: "𝕬𝕭𝕮𝕯𝕰𝕱𝕲𝕳𝕴𝕵𝕶𝕷𝕸𝕹𝕺𝕻𝕼𝕽𝕾𝕿𝖀𝖁𝖂𝖃𝖄𝖅𝖆𝖇𝖈𝖉𝖊𝖋𝖌𝖍𝖎𝖏𝖐𝖑𝖒𝖓𝖔𝖕𝖖𝖗𝖘𝖙𝖚𝖛𝖜𝖝𝖞𝖟0123456789"
  },
  {
    name: "Рукописный (Script Bold)",
    map: "𝓐𝓑𝓒𝓓𝓔𝓕𝓖𝓗𝓘𝓙𝓚𝓛𝓜𝓝𝓞𝓟𝓠𝓡𝓢𝓣𝓤𝓥𝓦𝓧𝓨𝓩𝓪𝓫𝓬𝓭𝓮𝓯𝓰𝓱𝓲𝓳𝓴𝓵𝓶𝓷𝓸𝓹𝓺𝓻𝓼𝓽𝓾𝓿𝔀𝔁𝔂𝔃0123456789"
  },
  {
    name: "Двойной контур (Double-Struck)",
    map: "𝔸𝔹ℂ𝔻𝔼𝔽𝔾ℍ𝕀𝕁𝕂𝕃𝕄ℕ𝕆ℙℚℝ𝕊𝕋𝕌𝕍𝕎𝕏𝕐ℤ𝕒𝕓𝕔𝕕𝕖𝕗𝕘𝕙𝕚𝕛𝕜𝕝𝕞𝕟𝕠𝕡𝕢𝕣𝕤𝕥𝕦𝕧𝕨𝕩𝕪𝕫𝟘𝟙𝟚𝟛𝟜𝟝𝟞𝟟𝟠𝟡"
  },
  {
    name: "Моноширинный (Monospace)",
    map: "𝙰𝙱𝙲𝙳𝙴𝙵𝙶𝙷𝙸𝙹𝙺𝙻𝙼𝙽𝙾𝙿𝚀𝚁𝚂𝚃𝚄𝚅𝚆𝚇𝚈𝚉𝚊𝚋𝚌𝚍𝚎𝚏𝚐𝚑𝚒𝚓𝚔𝚕𝚖𝚗𝚘𝚙𝚚𝚛𝚜𝚝𝚞𝚟𝚠𝚡𝚢𝚣𝟶𝟷𝟸𝟹𝟺𝟻𝟼𝟽𝟾𝟿"
  },
  {
    name: "Маленькие заглавные (Small Caps)",
    map: "ABCDEFGHIJKLMNOPQRSTUVWXYZᴀʙᴄᴅᴇғɢʜɪᴊᴋʟᴍɴᴏᴘǫʀsᴛᴜᴠᴡxʏᴢ0123456789"
  },
  {
    name: "В кружочках (Circled)",
    map: "ⒶⒷⒸⒹⒺⒻⒼⒽⒾⒿⓀⓁⓂⓃⓄⓅⓆⓇⓈⓉⓊⓋⓌⓍⓎⓏⓐⓑⓒⓓⓔⓕⓖⓗⓘⓙⓚⓛⓜⓝⓞⓟⓠⓡⓢⓣⓤⓥⓦⓧⓨⓩ0①②③④⑤⑥⑦⑧⑨"
  },
  {
    name: "В тёмных кругах (Dark Circled)",
    map: "🅐🅑🅒🅓🅔🅕🅖🅗🅘🅙🅚🅛🅜🅝🅞🅟🅠🅡🅢🅣🅤🅥🅦🅧🅨🅩🅐🅑🅒🅓🅔🅕🅖🅗🅘🅙🅚🅛🅜🅝🅞🅟🅠🅡🅢🅣🅤🅥🅦🅧🅨🅩⓿❶❷❸❹❺❻❼❽❾"
  },
  {
    name: "В квадратах (Squared)",
    map: "🄰🄱🄲🄳🄴🄵🄶🄷🄸🄹🄺🄻🄼🄽🄾🄿🅀🅁🅂🅃🅄🅅🅆🅇🅈🅉🄰🄱🄲🄳🄴🄵🄶🄷🄸🄹🄺🄻🄼🄽🄾🄿🅀🅁🅂🅃🅄🅅🅆🅇🅈🅉0123456789"
  },
  {
    name: "Широкий эстетичный (Vaporwave)",
    map: "ＡＢＣＤＥＦＧＨＩＪＫＬＭＮＯＰＱＲＳＴＵＶＷＸＹＺａｂｃｄｅｆｇｈｉｊｋｌｍｎｏｐｑｒｓｔｕｖｗｘｙｚ０１２３４５６７８９"
  }
];

const specialTransforms = [
  {
    name: "Разрядка с точками",
    fn: (str) => str.split('').join('•')
  },
  {
    name: "Разрядка пробелами",
    fn: (str) => str.split('').join(' ')
  },
  {
    name: "Зачёркнутый текст",
    fn: (str) => str.split('').map(c => c + '\u0336').join('')
  },
  {
    name: "Подчёркнутый текст",
    fn: (str) => str.split('').map(c => c + '\u0332').join('')
  },
  {
    name: "Молнии над буквами",
    fn: (str) => str.split('').map(c => c + '\u035b').join('')
  },
  {
    name: "Азиатский / Игровой стиль",
    fn: (str) => {
      const rep = {
        a:'ﾑ', b:'乃', c:'ᄃ', d:'り', e:'乇', f:'ｷ', g:'ム', h:'ん', i:'ﾉ', j:'ﾌ', k:'ズ', l:'ﾚ', m:'ﾶ',
        n:'刀', o:'o', p:'ｱ', q:'ゐ', r:'尺', s:'丂', t:'ｲ', u:'ひ', v:'√', w:'W', x:'ﾒ', y:'ﾘ', z:'乙',
        а:'ﾑ', в:'乃', е:'乇', к:'ズ', м:'ﾶ', н:'ん', о:'o', р:'ｱ', с:'ᄃ', т:'ｲ', у:'ﾘ', х:'ﾒ'
      };
      return str.split('').map(ch => rep[ch.toLowerCase()] || ch).join('');
    }
  }
];

function convertWithMap(text, targetMapStr) {
  const targetArr = Array.from(targetMapStr);
  return Array.from(text).map(ch => {
    const idx = latinNormal.indexOf(ch);
    return idx !== -1 && targetArr[idx] ? targetArr[idx] : ch;
  }).join('');
}

function renderFonts() {
  const raw = document.getElementById('textInput').value.trim() || 'ShadowKing';
  const grid = document.getElementById('fontsGrid');
  grid.innerHTML = '';

  fontMaps.forEach(item => {
    const styled = currentPrefix + convertWithMap(raw, item.map) + currentSuffix;
    grid.appendChild(createCard(item.name, styled));
  });

  specialTransforms.forEach(item => {
    const styled = currentPrefix + item.fn(raw) + currentSuffix;
    grid.appendChild(createCard(item.name, styled));
  });
}

function createCard(label, value) {
  const card = document.createElement('div');
  card.className = 'item-card';
  card.onclick = () => copyText(value);
  card.innerHTML = `
    <div class="item-info">
      <div class="item-tag">${label}</div>
      <div class="item-value">${escapeHtml(value)}</div>
    </div>
    <div class="copy-badge">Копировать</div>
  `;
  return card;
}

function setWrapper(pref, suff) {
  currentPrefix = pref;
  currentSuffix = suff;
  renderFonts();
}

function clearInput() {
  document.getElementById('textInput').value = '';
  renderFonts();
}

const nickPools = {
  cyber: {
    pre: ['s1mple', 'ZywOo', 'Nex', 'Vex', 'Kairo', 'Zero', 'Flux', 'Raze', 'Vortex', 'Blaze', 'Apex', 'Nova', 'Kryo', 'Pulse', 'Shift', 'Strike'],
    suf: ['x', 'gg', 'Pro', 'Aim', 'God', 'One', 'Z', '77', 'CS', 'FPS', 'Rush', 'Peak', 'Core', 'Sync']
  },
  dark: {
    pre: ['Shadow', 'Reaper', 'Phantom', 'Void', 'Abyss', 'Moros', 'Dread', 'Grim', 'Noctis', 'Wraith', 'Venom', 'Cursed', 'Obsidian', 'Eclipse'],
    suf: ['Soul', 'Night', 'Fang', 'Lord', 'King', 'Shade', 'Mist', 'Thorn', 'Ash', 'Bane', '666', 'X']
  },
  clean: {
    pre: ['kuro', 'shiro', 'yuki', 'sora', 'ren', 'kai', 'mori', 'haze', 'mist', 'echo', 'lune', 'sol', 'ash', 'zen'],
    suf: ['.exe', '.wav', '_01', 'xx', 'kun', 'san', '.', 'ly', 'ia', 'io']
  },
  clan: {
    pre: ['乡', '么・', '『PRO』', '꧁༒', '★', '⚡', '亗 ', '×͜× '],
    suf: ['乡', '', '', '༒꧂', '★', '⚡', '', '']
  }
};

function generateNicks() {
  const seed = document.getElementById('nickSeed').value.trim();
  const style = document.getElementById('nickStyle').value;
  const grid = document.getElementById('nicksGrid');
  grid.innerHTML = '';

  for (let i = 0; i < 16; i++) {
    let nick = '';
    if (seed) {
      const decors = [
        `乡${seed}乡`, `么・${seed}`, `『${seed}』`, `${seed}.exe`, `x_${seed}_x`,
        `꧁${seed}꧂`, `⚡${seed}⚡`, `${seed}GG`, `iAm${seed}`, `${seed}777`,
        `亗 ${seed}`, `★${seed}★`, `${seed}_pro`, `not_${seed}`, `${seed}ツ`, `×͜× ${seed}`
      ];
      nick = decors[i % decors.length];
    } else {
      const pool = nickPools[style];
      const p = pool.pre[Math.floor(Math.random() * pool.pre.length)];
      const s = pool.suf[Math.floor(Math.random() * pool.suf.length)];
      if (style === 'clan') {
        const base = nickPools.cyber.pre[Math.floor(Math.random() * nickPools.cyber.pre.length)];
        nick = p + base + s;
      } else {
        nick = p + s;
      }
    }
    grid.appendChild(createCard('Готовый никнейм', nick));
  }
}

const coolSymbols = [
  '👑', '⚡', '🔥', '💀', '💎', '⚔️', '🛡️', '🎯', '🚀', '👾',
  '★', '☆', '✦', '✧', '✩', '✪', '✫', '✬', '✭', '✮',
  '꧁', '꧂', '༒', '☬', '乡', '么', '亗', 'ツ', 'シ', 'ッ',
  '『', '』', '【', '】', '〔', '〕', '《', '》', '「', '」',
  '♠', '♣', '♥', '♦', '♔', '♕', '♖', '♗', '♘', '♙',
  '✿', '❀', '❁', '❄', '❅', '❆', '☀', '☁', '☂', '☾',
  '∞', '⚡', '☢', '☣', '⚠', '✞', '✝', '✠', '✡', '☯',
  '×͜×', '•', '・', '°', '々', '〆', '〇', '〒', '〓', '※'
];

function renderSymbols() {
  const grid = document.getElementById('symbolsGrid');
  coolSymbols.forEach(sym => {
    const btn = document.createElement('button');
    btn.className = 'sym-btn';
    btn.textContent = sym;
    btn.onclick = () => copyText(sym, `Символ «${sym}» скопирован!`);
    grid.appendChild(btn);
  });
}

function switchTab(tabName, btnEl) {
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  document.querySelectorAll('.panel').forEach(p => p.classList.remove('active'));
  btnEl.classList.add('active');
  document.getElementById('panel-' + tabName).classList.add('active');
}

function copyText(text, customMsg) {
  navigator.clipboard.writeText(text).then(() => {
    showToast(customMsg || `Скопировано: ${text}`);
  }).catch(() => {
    const ta = document.createElement('textarea');
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
    showToast(customMsg || `Скопировано: ${text}`);
  });
}

let toastTimer;
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2000);
}

function escapeHtml(str) {
  return str.replace(/[&<>"']/g, m => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[m]));
}

if (document.getElementById('fontsGrid')) renderFonts();
if (document.getElementById('nicksGrid')) generateNicks();
if (document.getElementById('symbolsGrid')) renderSymbols();
