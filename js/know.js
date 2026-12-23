// Know your forces: awards, heroes, wars, ranks, equipment, borders. The text is in js/know/<topic>.<en|hi|hn>.js,
// loaded only when a page is opened; every entry carries its sources. Research and sources: research/knowledge.md
const KNOW = {};
const KL = {
  en: { title: 'Know your forces', intro: 'Awards, heroes, wars, ranks, regiments, equipment and borders: what every aspirant should know, told simply. Every fact has its source under it. Things change; when a source says something newer, the source is right.', lang: 'Language', all: 'All topics', checked: 'Checked on', trust: 'Every fact below links to where it comes from.', search: 'Search this page', src: 'Source', makeQ: 'Make a question', notYet: 'This page is not ready in this language yet, so it is shown in English.', loading: 'Opening…', failed: 'This page could not be opened. Connect to the internet once and try again.' },
  hi: { title: 'अपनी सेनाओं को जानिए', intro: 'पुरस्कार, वीर, युद्ध, रैंक, रेजिमेंट, हथियार और सीमाएँ: हर अभ्यर्थी को जो जानना चाहिए, सरल भाषा में। हर तथ्य के नीचे उसका स्रोत दिया गया है। जानकारी बदलती रहती है; अगर स्रोत में कुछ नया लिखा हो, तो स्रोत को ही सही मानिए।', lang: 'भाषा', all: 'सभी विषय', checked: 'जाँचा गया', trust: 'नीचे हर तथ्य के साथ उसका स्रोत दिया गया है।', search: 'इस पेज में खोजिए', src: 'स्रोत', makeQ: 'इससे प्रश्न बनाइए', notYet: 'यह पेज अभी इस भाषा में तैयार नहीं है, इसलिए अंग्रेज़ी में दिखाया जा रहा है।', loading: 'खुल रहा है…', failed: 'यह पेज नहीं खुल सका। एक बार इंटरनेट से जुड़कर फिर कोशिश कीजिए।' },
  hn: { title: 'Apni senaon ko jaaniye', intro: 'Awards, veer, yuddh, rank, regiment, hathiyar aur seemayein: har aspirant ko jo jaanna chahiye, aasaan bhasha mein. Har fact ke neeche uska source diya gaya hai. Jaankari badalti rehti hai; agar source mein kuch naya likha ho, toh source ko hi sahi maaniye.', lang: 'Bhasha', all: 'Saare topics', checked: 'Check kiya gaya', trust: 'Neeche har fact ke saath uska source diya gaya hai.', search: 'Is page mein khojiye', src: 'Source', makeQ: 'Isse question banaiye', notYet: 'Yeh page abhi is bhasha mein taiyaar nahin hai, isliye English mein dikhaya ja raha hai.', loading: 'Khul raha hai…', failed: 'Yeh page nahin khul saka. Ek baar internet se judkar phir koshish kijiye.' }
};
const KTOPICS = [ // [id, title, what is inside], each in en / hi / hn
  ['awards', { en: 'Gallantry awards and the Param Vir Chakra', hi: 'वीरता पुरस्कार और परमवीर चक्र', hn: 'Veerta puraskar aur Param Vir Chakra' }, { en: 'What each award is for, how they rank, and the story of every Param Vir Chakra.', hi: 'हर पुरस्कार किस लिए दिया जाता है, उनका क्रम क्या है, और हर परमवीर चक्र विजेता की कहानी।', hn: 'Har award kis liye diya jaata hai, unka kram kya hai, aur har Param Vir Chakra vijeta ki kahani.' }],
  ['heroes', { en: 'Heroes and their stories', hi: 'वीरों की कहानियाँ', hn: 'Veeron ki kahaniyan' }, { en: 'Ashoka Chakra, Maha Vir Chakra and other awards, brave women, and heroes too few people know.', hi: 'अशोक चक्र, महावीर चक्र और अन्य पुरस्कार, साहसी महिलाएँ, और वे वीर जिन्हें कम लोग जानते हैं।', hn: 'Ashoka Chakra, Maha Vir Chakra aur doosre awards, bahadur mahilayein, aur woh veer jinhe kam log jaante hain.' }],
  ['wars', { en: 'Wars and operations', hi: 'युद्ध और अभियान', hn: 'Yuddh aur operations' }, { en: 'From 1947 to today: the wars, the battles to remember, operations and relief missions.', hi: '1947 से आज तक: युद्ध, याद रखने योग्य लड़ाइयाँ, सैन्य अभियान और राहत मिशन।', hn: '1947 se aaj tak: yuddh, yaad rakhne layak ladaiyan, military operations aur relief missions.' }],
  ['forces', { en: 'Ranks, units and regiments', hi: 'रैंक, यूनिट और रेजिमेंट', hn: 'Rank, unit aur regiment' }, { en: 'From Sepoy to General, from section to command: how the three services are organised, led and trained.', hi: 'सिपाही से जनरल तक, सेक्शन से कमान तक: तीनों सेनाएँ कैसे संगठित हैं, कौन उनका नेतृत्व करता है और प्रशिक्षण कहाँ होता है।', hn: 'Sepoy se General tak, section se command tak: teeno senayein kaise organised hain, kaun lead karta hai aur training kahaan hoti hai.' }],
  ['equipment', { en: 'Weapons, ships and aircraft', hi: 'हथियार, जहाज़ और विमान', hn: 'Hathiyar, jahaz aur aircraft' }, { en: 'Tanks, guns, frigates, submarines, fighter jets and missiles, and who makes them.', hi: 'टैंक, तोपें, युद्धपोत, पनडुब्बियाँ, लड़ाकू विमान और मिसाइलें, और उन्हें बनाने वाले।', hn: 'Tank, top, frigate, submarine, fighter jet aur missile, aur unhe banane wale.' }],
  ['borders', { en: 'Borders, coasts and bases', hi: 'सीमाएँ, तट और ठिकाने', hn: 'Seemayein, coast aur bases' }, { en: 'Our neighbours and border lengths, the forces that guard them, passes, the coastline and well-known bases.', hi: 'हमारे पड़ोसी देश और सीमाओं की लंबाई, उनकी रक्षा करने वाले बल, दर्रे, समुद्र तट और प्रसिद्ध ठिकाने।', hn: 'Hamare padosi desh aur border ki lambai, unki raksha karne wale bal, darre, coastline aur mashhoor bases.' }],
  ['more', { en: 'Briefings, customs and more', hi: 'ब्रीफ़िंग, परंपराएँ और बहुत कुछ', hn: 'Briefing, customs aur bahut kuch' }, { en: 'How orders are given, customs and courtesies, joint exercises, Agnipath, women in uniform, and a glossary.', hi: 'आदेश कैसे दिए जाते हैं, परंपराएँ और शिष्टाचार, संयुक्त अभ्यास, अग्निपथ, वर्दी में महिलाएँ, और शब्दावली।', hn: 'Orders kaise diye jaate hain, customs aur shishtachaar, joint exercises, Agnipath, uniform mein mahilayein, aur glossary.' }]
];
const kLang = () => KL[S.set.lang] ? S.set.lang : 'en';
// undefined: not asked for yet, null: loading, false: no such file, object: loaded
function needKnow(id, l) {
  const k = `${id}.${l}`; if (KNOW[k] !== undefined) return KNOW[k]; KNOW[k] = null;
  document.head.append(Object.assign(document.createElement('script'), { src: `js/know/${k}.js`, onload: () => { KNOW[k] ??= false; route(); }, onerror: () => { KNOW[k] = false; route(); } }));
  return null;
}
function knowPage(a) {
  const L = kLang(), T = KL[L], top = KTOPICS.find(t => t[0] === a);
  const bar = `<nav class="jump" aria-label="${T.lang}">${[['en', 'English'], ['hi', 'हिंदी'], ['hn', 'Hinglish']].map(([k, l]) => `<button class="ghost" data-lang="${k}"${k === L ? ' aria-current="true"' : ''}>${l}</button>`).join('')}</nav>`;
  if (!top) return `<section class="band"><h1>${T.title}</h1>${bar}<p>${T.intro}</p><ul class="plain">${KTOPICS.map(([id, t, d]) => `<li><div><a href="#know/${id}"><b>${esc(t[L])}</b></a><small>${esc(d[L])}</small></div></li>`).join('')}</ul></section>`;
  let D = needKnow(a, L), note = '';
  if (D === false && L !== 'en') { D = needKnow(a, 'en'); note = T.notYet; }
  const head = `<section class="band know"><p><a href="#know">← ${T.all}</a></p><h1>${esc(top[1][L])}</h1>${bar}`;
  if (!D) return `${head}<p>${D === null ? T.loading : T.failed}</p></section>`;
  const src = l => l?.length ? `<p class="src">${T.src}: ${l.map(([n, u]) => /^https:\/\//.test(u) ? `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(n)}</a>` : esc(n)).join(' · ')}</p>` : '';
  const table = t => t?.rows?.length ? `<div class="tscroll"><table class="facts grid"><thead><tr>${t.head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${t.rows.map(r => `<tr>${r.map(c => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` : '';
  return `${head}${note ? `<p class="hint">${note}</p>` : ''}<p>${T.checked} ${when(D.checked)}. ${T.trust}</p>
    <nav class="jump" aria-label="Sections">${D.sections.map(s => `<button class="ghost" data-jump="k-${esc(s.id)}">${esc(s.title)}</button>`).join('')}</nav>
    <input id="ksearch" type="search" placeholder="${T.search}" aria-label="${T.search}">
    ${D.sections.map(s => `<h2 id="k-${esc(s.id)}">${esc(s.title)}</h2>${s.intro ? `<p>${esc(s.intro)}</p>` : ''}${table(s.table)}${src(s.src)}
      <ul class="plain kn">${(s.entries || []).map(x => `<li><div><b>${esc(x.title)}</b>${x.sub ? `<small>${esc(x.sub)}</small>` : ''}<p>${esc(x.text)}</p>${x.facts?.length ? `<dl class="kf">${x.facts.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl>` : ''}${src(x.src)}<button class="ghost" data-do="knowq" data-ks="${esc(s.id)}" data-ke="${esc(x.id)}">${T.makeQ}</button></div></li>`).join('')}</ul>`).join('')}</section>`;
}
document.addEventListener('input', e => { if (e.target.id !== 'ksearch') return; const q = e.target.value.trim().toLowerCase(); $$('.kn li').forEach(li => li.hidden = !!q && !li.textContent.toLowerCase().includes(q)); });
document.addEventListener('click', e => {
  const l = e.target.closest('[data-lang]')?.dataset.lang; if (l && KL[l]) { S.set.lang = l; persist(); route(); }
  const q = e.target.closest('[data-do=knowq]'); if (!q) return;
  const a = location.hash.split('/')[1], D = KNOW[`${a}.${kLang()}`] || KNOW[`${a}.en`], x = D?.sections.find(s => s.id === q.dataset.ks)?.entries.find(y => y.id === q.dataset.ke);
  if (x) { pendingQ = { sec: 'def', text: `Q: \nA) \nB) \nC) \nD) \nAns: \nWhy: ${x.title}: ${x.text}${x.src?.[0] ? ` (${x.src[0][1]})` : ''}\nTopic: ${KTOPICS.find(t => t[0] === a)[1].en}` }; go('mine'); toast('Write one question about it and four options, then add it.'); }
});
