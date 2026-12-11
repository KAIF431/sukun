/**
 * Builds assets/js/duas-data.js (the "Duas for every occasion" page) from the verified Dua
 * collection in assets/js/main.js (MasterKnowledge). No Dua text is written here: the
 * Arabic, transliteration, translations and references are copied as they are; only the
 * short page titles and the grouping are defined below.
 *
 * Run after changing a Dua in main.js:  node tools/build-duas-data.js
 * tests/duas_verification.js fails if the two ever differ.
 */
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');

// [group id, group title, [[dua id, page title, Roman Urdu name], ...]]
const GROUPS = [
  ['day', 'Waking & sleeping', [
    ['dua-so-kar-uthna', 'When you wake up', 'So kar uthne ki dua'],
    ['dua-sone-ki', 'Before sleeping', 'Sone ki dua'],
    ['dua-bura-khwab', 'After a bad dream', 'Bura khwab dekhne par']
  ]],
  ['home', 'Home & daily routine', [
    ['dua-ghar-bahar', 'Leaving home', 'Ghar se nikalte waqt'],
    ['dua-ghar-dakhil', 'Entering home', 'Ghar mein dakhil hote waqt'],
    ['dua-toilet-dakhil', 'Entering the washroom', 'Baitul khala jaate waqt'],
    ['dua-toilet-nikal', 'Leaving the washroom', 'Baitul khala se nikalte waqt'],
    ['dua-wudu-baad', 'After wudu', 'Wuzu ke baad'],
    ['dua-kapde', 'Wearing new clothes', 'Naye kapde pehante waqt'],
    ['dua-aaina', 'Looking in the mirror', 'Aaina dekhte waqt'],
    ['dua-chheenk', 'When you sneeze', 'Chheenk aane par']
  ]],
  ['masjid', 'Masjid', [
    ['dua-masjid-dakhil', 'Entering the masjid', 'Masjid mein dakhil hote waqt'],
    ['dua-masjid-nikal', 'Leaving the masjid', 'Masjid se nikalte waqt']
  ]],
  ['food', 'Food & drink', [
    ['dua-khana-pehle', 'Before eating', 'Khana khane se pehle'],
    ['dua-khana-bhool', 'If you forgot Bismillah', 'Bismillah bhool jaane par'],
    ['dua-khana-baad', 'After eating', 'Khana khane ke baad'],
    ['dua-pani-peena', 'Drinking water', 'Paani peene ki Sunnah'],
    ['dua-doodh', 'After drinking milk', 'Doodh peene ke baad']
  ]],
  ['travel', 'Travel & weather', [
    ['dua-safar', 'Starting a journey', 'Safar aur sawari ki dua'],
    ['dua-barish', 'When it rains', 'Baarish ki dua'],
    ['dua-bijli', 'Hearing thunder', 'Badal garajne par']
  ]],
  ['ramadan', 'Ramadan & Islamic months', [
    ['dua-naya-chand', 'Seeing the new moon', 'Naya chand dekhne ki dua'],
    ['dua-rajab', 'When Rajab begins (weak narration)', 'Rajab ki dua'],
    ['dua-roza-kholna', 'Breaking the fast (Iftar)', 'Roza kholne ki dua'],
    ['dua-laylatul-qadr', 'Laylatul Qadr', 'Shab-e-Qadr ki dua']
  ]],
  ['family', 'Family', [
    ['dua-nikah', 'For a righteous spouse and children', 'Nek shareek-e-hayat aur aulad ke liye'],
    ['dua-walidain', 'For your parents', 'Maa baap ke liye']
  ]],
  ['hardship', 'Illness, loss & hardship', [
    ['dua-shifa', 'When you are ill', 'Bimari mein'],
    ['dua-afiyat', 'For well-being', 'Afiyat ki dua'],
    ['dua-ghabrahat', 'In distress or anxiety', 'Pareshani aur ghabrahat mein'],
    ['dua-musibat-loss', 'On hearing of a loss', 'Musibat ya maut ki khabar par'],
    ['dua-qabrastan', 'Visiting the graveyard', 'Qabrastan mein'],
    ['dua-karz', 'For relief from debt', 'Qarz se nijaat'],
    ['dua-gussa', 'When you are angry', 'Gusse ke waqt'],
    ['dua-future-fear', 'For protection from harm', 'Har nuqsan se hifazat'],
    ['dua-nazar-evil', 'Protection from the evil eye', 'Nazar se hifazat']
  ]],
  ['guidance', 'Forgiveness & guidance', [
    ['dua-maghfirat', 'Sayyid al-Istighfar', 'Maghfirat ki sabse afzal dua'],
    ['dua-guidance', 'Istikhara, when deciding', 'Istikhara ki dua'],
    ['dua-heart-firm', 'For a firm heart in faith', 'Deen par saabit qadmi'],
    ['dua-knowledge', 'For more knowledge', 'Ilm mein izafa'],
    ['dua-ease-task', 'When a task is hard', 'Mushkil kaam aasan hone ke liye'],
    ['dua-both-worlds', 'Good in this life and the next', 'Duniya aur aakhirat ki bhalai'],
    ['dua-rizq', 'For halal provision', 'Halal rizq ki dua'],
    ['dua-ishq-mohabbat', 'For the love of Allah', 'Allah ki mohabbat ki dua']
  ]]
];

// Shown references without the long links the home page keeps in brackets.
function cleanReference(ref) {
  return String(ref || '')
    .replace(/\s*\[https?:[^\]]*\]/g, '')
    .replace(/\s*\(https?:[^)]*\)/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function loadMasterKnowledge() {
  const js = fs.readFileSync(path.join(root, 'assets/js/main.js'), 'utf8');
  const m = js.match(/const MasterKnowledge = (\[[\s\S]*?\n\]);/);
  if (!m) throw new Error('MasterKnowledge not found in main.js');
  return (0, eval)(m[1]);
}

function build() {
  const byId = new Map(loadMasterKnowledge().map(d => [d.id, d]));
  return GROUPS.map(([id, title, list]) => ({
    id, title,
    duas: list.map(([duaId, pageTitle, ur]) => {
      const d = byId.get(duaId);
      if (!d) throw new Error('Unknown Dua id ' + duaId);
      return {
        id: duaId, title: pageTitle, ur,
        arabic: d.arabic, roman: d.roman,
        en: d.translationEnglish, urdu: d.translationUrdu,
        reference: cleanReference(d.reference)
      };
    })
  }));
}

function fileText(groups) {
  return '/* Generated by tools/build-duas-data.js from the verified Duas in main.js. Do not edit by hand. */\n' +
    'window.SukunOccasionDuas = ' + JSON.stringify(groups, null, 1) + ';\n';
}

if (require.main === module) {
  const out = path.join(root, 'assets/js/duas-data.js');
  fs.writeFileSync(out, fileText(build()));
  console.log('Wrote', out);
}

module.exports = { build, fileText, cleanReference, GROUPS };
