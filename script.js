// script.js: theme toggle, project cards, filters

// Sample projects, used if Supabase is not set up yet
var sampleProjects = [
  {id:1,title:"Paro Terrace Farming Support",dzongkhag:"Paro",category:"Farming",dates:"10-17 Apr",skills:"Farm work, stamina",spots:8},
  {id:2,title:"Punakha River Clean-Up",dzongkhag:"Punakha",category:"Environment",dates:"3-5 May",skills:"Teamwork, waste sorting",spots:15},
  {id:3,title:"Trashigang Rural Tech Literacy",dzongkhag:"Trashigang",category:"Education",dates:"1-14 Jun",skills:"Teaching, basic IT",spots:5},
  {id:4,title:"Bumthang Heritage Trail Care",dzongkhag:"Bumthang",category:"Heritage",dates:"20-24 Jul",skills:"Trail work, history interest",spots:10}
];
var allProjects = sampleProjects;
var dzongkhags = ["Bumthang","Chhukha","Dagana","Gasa","Haa","Lhuentse","Mongar","Paro","Pemagatshel","Punakha","Samdrup Jongkhar","Samtse","Sarpang","Thimphu","Trashigang","Trashiyangtse","Trongsa","Tsirang","Wangdue Phodrang","Zhemgang"];

// Light/dark mode, remembered in the browser
document.getElementById("themeBtn").onclick = function () {
  var next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = next;
  try { localStorage.setItem("theme", next); } catch (e) {}
};
try { document.documentElement.dataset.theme = localStorage.getItem("theme") || "light"; } catch (e) {}

// Fill a <select> with options
function fillSelect(id, items, firstLabel) {
  var sel = document.getElementById(id);
  var html = firstLabel ? '<option value="">' + firstLabel + '</option>' : "";
  items.forEach(function (i) { html += '<option value="' + i.value + '">' + i.label + '</option>'; });
  sel.innerHTML = html;
}

// Draw project cards, applying the two filters
function renderProjects() {
  var d = document.getElementById("filterDzongkhag").value;
  var c = document.getElementById("filterCategory").value;
  var html = "";
  allProjects.forEach(function (p) {
    if ((d && p.dzongkhag !== d) || (c && p.category !== c)) return;
    html += '<article class="card"><h3>' + p.title + '</h3>' +
      '<small>Where: ' + p.dzongkhag + '</small><small>When: ' + p.dates + '</small>' +
      '<small>Skills: ' + p.skills + '</small><small><strong>' + p.spots + ' spots left</strong></small></article>';
  });
  document.getElementById("projectGrid").innerHTML = html || "<p>No projects match. Try another filter.</p>";
}

// Set up everything once projects are loaded
function setupPage(projects) {
  allProjects = projects;
  var dz = dzongkhags.map(function (n) { return {value:n,label:n}; });
  fillSelect("filterDzongkhag", dz, "All Dzongkhags");
  fillSelect("homeDzongkhag", dz, "Choose...");
  fillSelect("projectChoice", projects.map(function (p) { return {value:p.id,label:p.title}; }), "Choose...");
  renderProjects();
}
document.getElementById("filterDzongkhag").onchange = renderProjects;
document.getElementById("filterCategory").onchange = renderProjects;

loadProjects(); // defined in supabase.js
