const SCHOOLS = ["Eksu","Fuoye","Gumed","Lasu","Lautech","Oau","Oou","Unilag","Unilorin","Uniosun"];
const ENDINGS = {Eksu:"274",Fuoye:"519",Gumed:"836",Lasu:"162",Lautech:"947",Oau:"385",Oou:"701",Unilag:"458",Unilorin:"623",Uniosun:"092"};
const LOGINS = Object.fromEntries(SCHOOLS.map(s => [`AGT/${s}/${ENDINGS[s]}`.toUpperCase(), s]));
const TIERS = [["1–20","10%","₦400"],["21–40","12.5%","₦500"],["41–60","15%","₦600"],["61 and above","17.5%","₦700"]];
const tierTable = () => "<table><tr><th>Monthly activations</th><th>Rate</th><th>Per student</th></tr>" +
  TIERS.map(t => `<tr><td>${t[0]}</td><td>${t[1]}</td><td>${t[2]}</td></tr>`).join("") + "</table>";
const $ = id => document.getElementById(id);
const storeKey = id => "agreement:" + id;
const loadAgreement = id => { try { return JSON.parse(localStorage.getItem(storeKey(id))); } catch { return null; } };

// Deterrent only: cannot fully block developer tools
document.addEventListener("contextmenu", e => e.preventDefault());
document.addEventListener("keydown", e => {
  const k = e.key.toUpperCase(), c = e.ctrlKey || e.metaKey;
  if (k === "F12" || (c && (e.shiftKey || e.altKey) && ["I","J","C"].includes(k)) || (c && ["U","S"].includes(k))) e.preventDefault();
});
