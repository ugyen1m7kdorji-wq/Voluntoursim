// supabase.js: talks to your database. Paste your own values below.
var SUPABASE_URL = "PASTE_YOUR_PROJECT_URL_HERE";
var SUPABASE_KEY = "PASTE_YOUR_ANON_PUBLIC_KEY_HERE";
var db = null;
if (SUPABASE_URL.indexOf("http") === 0) { db = supabase.createClient(SUPABASE_URL, SUPABASE_KEY); }

// Load projects, or fall back to sample data
async function loadProjects() {
  if (!db) { setupPage(sampleProjects); return; }
  var res = await db.from("projects").select("*").order("id");
  if (res.error || !res.data.length) { setupPage(sampleProjects); return; }
  setupPage(res.data);
}

// Send a form's values to a table and show a message
async function sendForm(formId, table, msgId) {
  var form = document.getElementById(formId);
  var msg = document.getElementById(msgId);
  var data = Object.fromEntries(new FormData(form).entries());
  if (!db) { msg.className = "err"; msg.textContent = "Database not connected yet. Add your Supabase URL and key in supabase.js."; return; }
  var res = await db.from(table).insert(data);
  if (res.error) { msg.className = "err"; msg.textContent = "Sorry, that did not send. Please check the form and try again."; }
  else { msg.className = "ok"; msg.textContent = "Thank you! We have received it and will be in touch."; form.reset(); }
}
document.getElementById("registerForm").onsubmit = function (e) { e.preventDefault(); sendForm("registerForm", "registrations", "registerMsg"); };
document.getElementById("hostForm").onsubmit = function (e) { e.preventDefault(); sendForm("hostForm", "host_inquiries", "hostMsg"); };
