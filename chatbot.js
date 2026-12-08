// chatbot.js: simple if / else if / else helper

// Decide a reply by looking for keywords
function getReply(text) {
  var t = text.toLowerCase();
  if (t.indexOf("hello") > -1 || t.indexOf("hi") === 0) {
    return "Kuzuzangpo la! Ask me about registering, cost, places or what to bring.";
  } else if (t.indexOf("register") > -1 || t.indexOf("sign up") > -1) {
    return "Scroll to the Register section, fill in the form and pick a project. It takes about two minutes.";
  } else if (t.indexOf("free") > -1 || t.indexOf("cost") > -1 || t.indexOf("price") > -1) {
    return "Details depend on the host. Please confirm costs for meals and transport with the coordination office.";
  } else if (t.indexOf("where") > -1 || t.indexOf("dzongkhag") > -1) {
    return "Projects are spread across Dzongkhags such as Paro, Punakha, Trashigang and Bumthang. Use the filter in Projects.";
  } else if (t.indexOf("bring") > -1 || t.indexOf("pack") > -1) {
    return "Sturdy shoes, a water bottle, a rain jacket, work gloves, your CID, and a respectful attitude.";
  } else {
    return "I am not sure about that. Try 'register', 'cost', 'where' or 'bring', or use the Contact form.";
  }
}

var log = document.getElementById("chatLog");
function addMsg(text, who) {
  var p = document.createElement("p");
  p.textContent = text;
  p.className = who;
  log.appendChild(p);
  log.scrollTop = log.scrollHeight;
}
function ask(text) { addMsg(text, "me"); addMsg(getReply(text), "bot"); }

document.getElementById("chatToggle").onclick = function () {
  var box = document.getElementById("chatBox");
  box.hidden = !box.hidden;
  if (!box.hidden && !log.children.length) { addMsg(getReply("hello"), "bot"); }
};
document.getElementById("chatForm").onsubmit = function (e) {
  e.preventDefault();
  var input = document.getElementById("chatInput");
  if (input.value.trim()) { ask(input.value); input.value = ""; }
};
document.querySelectorAll("#quick button").forEach(function (b) { b.onclick = function () { ask(b.textContent); }; });
