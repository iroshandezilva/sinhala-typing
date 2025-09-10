import { Clipboard, showHUD, Form, ActionPanel, Action } from "@raycast/api";
import { useState } from "react";

// Sinhala phonetic mapping
const sinhalaPhoneticMap: Record<string, string> = {
  // Vowels
  a: "…",
  aa: "†",
  ae: "‡",
  aae: "ˆ",
  i: "‰",
  ii: "Š",
  u: "‹",
  uu: "Œ",
  e: "‘",
  ee: "’",
  ai: "“",
  o: "”",
  oo: "•",
  au: "–",
  
  // Consonants
  k: "šÊ",
  ka: "š",
  kaa: "šÏ",
  ki: "šÒ",
  kii: "šÓ",
  ku: "šÔ",
  kuu: "šÖ",
  ke: "šÙ",
  kee: "šÚ",
  ko: "šÜ",
  koo: "šÝ",
  
  g: "œÊ",
  ga: "œ",
  gaa: "œÏ",
  gi: "œÒ",
  gii: "œÓ",
  gu: "œÔ",
  guu: "œÖ",
  ge: "œÙ",
  gee: "œÚ",
  go: "œÜ",
  goo: "œÝ",
  
  ng: "žÊ",
  nga: "ž",
  
  ch: " Ê",
  cha: " ",
  chaa: " Ï",
  chi: " Ò",
  chii: " Ó",
  chu: " Ô",
  chuu: " Ö",
  che: " Ù",
  chee: " Ú",
  cho: " Ü",
  choo: " Ý",
  
  j: "¢Ê",
  ja: "¢",
  jaa: "¢Ï",
  ji: "¢Ò",
  jii: "¢Ó",
  ju: "¢Ô",
  juu: "¢Ö",
  je: "¢Ù",
  jee: "¢Ú",
  jo: "¢Ü",
  joo: "¢Ý",
  
  ny: "¤Ê",
  nya: "¤",
  
  t: "§Ê",
  ta: "§",
  taa: "§Ï",
  ti: "§Ò",
  tii: "§Ó",
  tu: "§Ô",
  tuu: "§Ö",
  te: "§Ù",
  tee: "§Ú",
  to: "§Ü",
  too: "§Ý",
  
  d: "©Ê",
  da: "©",
  daa: "©Ï",
  di: "©Ò",
  dii: "©Ó",
  du: "©Ô",
  duu: "©Ö",
  de: "©Ù",
  dee: "©Ú",
  "do": "©Ü",
  doo: "©Ý",
  
  nd: "«Ê",
  nda: "«",
  
  th: "­Ê",
  tha: "­",
  thaa: "­Ï",
  thi: "­Ò",
  thii: "­Ó",
  thu: "­Ô",
  thuu: "­Ö",
  the: "­Ù",
  thee: "­Ú",
  tho: "­Ü",
  thoo: "­Ý",
  
  dh: "¯Ê",
  dha: "¯",
  dhaa: "¯Ï",
  dhi: "¯Ò",
  dhii: "¯Ó",
  dhu: "¯Ô",
  dhuu: "¯Ö",
  dhe: "¯Ù",
  dhee: "¯Ú",
  dho: "¯Ü",
  dhoo: "¯Ý",
  
  n: "±Ê",
  na: "±",
  naa: "±Ï",
  ni: "±Ò",
  nii: "±Ó",
  nu: "±Ô",
  nuu: "±Ö",
  ne: "±Ù",
  nee: "±Ú",
  no: "±Ü",
  noo: "±Ý",
  
  p: "´Ê",
  pa: "´",
  paa: "´Ï",
  pi: "´Ò",
  pii: "´Ó",
  pu: "´Ô",
  puu: "´Ö",
  pe: "´Ù",
  pee: "´Ú",
  po: "´Ü",
  poo: "´Ý",
  
  b: "¶Ê",
  ba: "¶",
  baa: "¶Ï",
  bi: "¶Ò",
  bii: "¶Ó",
  bu: "¶Ô",
  buu: "¶Ö",
  be: "¶Ù",
  bee: "¶Ú",
  bo: "¶Ü",
  boo: "¶Ý",
  
  m: "¸Ê",
  ma: "¸",
  maa: "¸Ï",
  mi: "¸Ò",
  mii: "¸Ó",
  mu: "¸Ô",
  muu: "¸Ö",
  me: "¸Ù",
  mee: "¸Ú",
  mo: "¸Ü",
  moo: "¸Ý",
  
  y: "ºÊ",
  ya: "º",
  yaa: "ºÏ",
  yi: "ºÒ",
  yii: "ºÓ",
  yu: "ºÔ",
  yuu: "ºÖ",
  ye: "ºÙ",
  yee: "ºÚ",
  yo: "ºÜ",
  yoo: "ºÝ",
  
  r: "»Ê",
  ra: "»",
  raa: "»Ï",
  ri: "»Ò",
  rii: "»Ó",
  ru: "»Ô",
  ruu: "»Ö",
  re: "»Ù",
  ree: "»Ú",
  ro: "»Ü",
  roo: "»Ý",
  
  l: "½Ê",
  la: "½",
  laa: "½Ï",
  li: "½Ò",
  lii: "½Ó",
  lu: "½Ô",
  luu: "½Ö",
  le: "½Ù",
  lee: "½Ú",
  lo: "½Ü",
  loo: "½Ý",
  
  v: "ÀÊ",
  va: "À",
  vaa: "ÀÏ",
  vi: "ÀÒ",
  vii: "ÀÓ",
  vu: "ÀÔ",
  vuu: "ÀÖ",
  ve: "ÀÙ",
  vee: "ÀÚ",
  vo: "ÀÜ",
  voo: "ÀÝ",
  
  w: "ÀÊ",
  wa: "À",
  waa: "ÀÏ",
  wi: "ÀÒ",
  wii: "ÀÓ",
  wu: "ÀÔ",
  wuu: "ÀÖ",
  we: "ÀÙ",
  wee: "ÀÚ",
  wo: "ÀÜ",
  woo: "ÀÝ",
  
  sh: "ÁÊ",
  sha: "Á",
  shaa: "ÁÏ",
  shi: "ÁÒ",
  shii: "ÁÓ",
  shu: "ÁÔ",
  shuu: "ÁÖ",
  she: "ÁÙ",
  shee: "ÁÚ",
  sho: "ÁÜ",
  shoo: "ÁÝ",
  
  ss: "ÂÊ",
  ssa: "Â",
  
  s: "ÃÊ",
  sa: "Ã",
  saa: "ÃÏ",
  si: "ÃÒ",
  sii: "ÃÓ",
  su: "ÃÔ",
  suu: "ÃÖ",
  se: "ÃÙ",
  see: "ÃÚ",
  so: "ÃÜ",
  soo: "ÃÝ",
  
  h: "ÄÊ",
  ha: "Ä",
  haa: "ÄÏ",
  hi: "ÄÒ",
  hii: "ÄÓ",
  hu: "ÄÔ",
  huu: "ÄÖ",
  he: "ÄÙ",
  hee: "ÄÚ",
  ho: "ÄÜ",
  hoo: "ÄÝ",
  
  ll: "ÅÊ",
  lla: "Å",
  
  f: "ÆÊ",
  fa: "Æ",
  faa: "ÆÏ",
  fi: "ÆÒ",
  fii: "ÆÓ",
  fu: "ÆÔ",
  fuu: "ÆÖ",
  fe: "ÆÙ",
  fee: "ÆÚ",
  fo: "ÆÜ",
  foo: "ÆÝ",
  
  // Special characters
  " ": " ",
  ".": ".",
  ",": ",",
  "?": "?",
  "!": "!",
  ":": ":",
  ";": ";",
  "(": "(",
  ")": ")",
  "-": "-",
  "0": "0",
  "1": "1",
  "2": "2",
  "3": "3",
  "4": "4",
  "5": "5",
  "6": "6",
  "7": "7",
  "8": "8",
  "9": "9",
};

function convertToSinhala(input: string): string {
  let result = "";
  let i = 0;
  
  while (i < input.length) {
    let matched = false;
    
    // Try to match longer patterns first (up to 4 characters)
    for (let len = Math.min(4, input.length - i); len > 0; len--) {
      const substring = input.substring(i, i + len).toLowerCase();
      
      if (sinhalaPhoneticMap[substring]) {
        result += sinhalaPhoneticMap[substring];
        i += len;
        matched = true;
        break;
      }
    }
    
    // If no match found, add the character as is
    if (!matched) {
      result += input[i];
      i++;
    }
  }
  
  return result;
}

export default function Command() {
  const [input, setInput] = useState("");
  const [sinhalaText, setSinhalaText] = useState("");

  const handleInputChange = (value: string) => {
    setInput(value);
    setSinhalaText(convertToSinhala(value));
  };

  const copyToClipboard = async () => {
    if (sinhalaText) {
      await Clipboard.copy(sinhalaText);
      await showHUD(" Copied to clipboard!");
    }
  };

  return (
    <Form
      actions={
        <ActionPanel>
          <Action title="Copy to Clipboard" onAction={copyToClipboard} />
        </ActionPanel>
      }
    >
      <Form.TextArea
        id="input"
        title="Type in English"
        placeholder="Type phonetically in English (e.g., 'mama sinhala katha karami')"
        value={input}
        onChange={handleInputChange}
      />
      <Form.TextArea
        id="output"
        title="Sinhala Text"
        value={sinhalaText}
        onChange={() => {}} // Read-only
      />
    </Form>
  );
}