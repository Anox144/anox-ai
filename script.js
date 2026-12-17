function startExperience() {

  const dashboard = document.getElementById("dashboard");

  document.querySelector(".hero").style.display = "none";
  document.querySelector(".about").style.display = "none";
  document.querySelector(".features").style.display = "none";

  dashboard.classList.add("active");

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

}
function sendMessage() {

  const input = document.getElementById("user-input");
  const chatBox = document.getElementById("chat-box");

  const message = input.value.trim();

  if (message === "") return;

  const userMessage = document.createElement("div");
  userMessage.className = "user-message";
  userMessage.textContent = message;

  chatBox.appendChild(userMessage);

  input.value = "";

  chatBox.scrollTop = chatBox.scrollHeight;

}
function openChat() {

  document.getElementById("dashboard").style.display = "none";

  const chatPage = document.getElementById("ai-chat");

  chatPage.classList.add("chat-page-active");

  window.scrollTo(0, 0);

}
function closeChat() {

  const chatPage = document.getElementById("ai-chat");

  chatPage.classList.remove("chat-page-active");

  document.getElementById("dashboard").style.display = "block";

  window.scrollTo(0, 0);

}