/**
 * CityMETER · Bank — the names a reader of this page may type (js/shell/finder.js; the entries are those of every page about
 * shops, js/shell/find-shops.js). What is its own: the words before a name, what a brand is called here, what is counted.
 */
import {PROVINCES, SEGMENTS, SEGMENT_SHORT, isAdditive} from './model.js';
import {LANG} from './shell/i18n.js';
import {shopRegister} from './shell/find-shops.js';

const register = shopRegister({
  heads: [["ธนาคาร", "ธ."], "bank"],
  hint: "ลองชื่อธนาคาร สาขา ศูนย์การค้า ย่าน หรือพื้นที่",
  words: {"brand": ["ธนาคาร", "Bank"], "unit": ["สาขา", "branches"]},
  provinces: PROVINCES, segments: SEGMENTS, segmentShort: SEGMENT_SHORT, isAdditive, lang: LANG,
});
export const {SEARCH_KINDS, SEARCH_HEADS, SEARCH_HINT, searchEntries, searchNote, searchAddress} = register;

/** The files the names come from, and how they are read, for the pictures and titles of shared links. */
export const SEARCH_FILES = Object.freeze({data: 'data/shops.json', neighborhoods: 'data/neighborhoods.geojson'});
export const searchContext = files => files;
