

document.addEventListener("DOMContentLoaded", function () {
  const aiWidgetHTML = `
    <style>
      #ai-chat-btn {
        position: fixed; bottom: 25px; right: 25px; background: #ff6b5b; color: white;
        border: none; border-radius: 50px; padding: 14px 22px; font-size: 16px;
        font-weight: bold; cursor: pointer; box-shadow: 0 4px 15px rgba(255, 107, 91, 0.4);
        z-index: 99999; display: flex; align-items: center; gap: 8px;
      }
      #ai-chat-box {
        display: none; position: fixed; bottom: 85px; right: 25px; width: 330px; height: 430px;
        background: #13192b; border: 1px solid #2a3454; border-radius: 15px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.6); flex-direction: column; overflow: hidden;
        z-index: 99999; font-family: sans-serif;
      }
      .chat-header {
        background: #1c2541; color: white; padding: 15px; font-weight: bold;
        display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #2a3454;
      }
      #chat-messages {
        flex: 1; padding: 15px; overflow-y: auto; color: #e2e8f0; font-size: 14px;
        display: flex; flex-direction: column; gap: 10px;
      }
      .msg-ai { background: #1e293b; padding: 10px 12px; border-radius: 10px; align-self: flex-start; max-width: 80%; }
      .msg-user { background: #ff6b5b; color: white; padding: 10px 12px; border-radius: 10px; align-self: flex-end; max-width: 80%; }
      .chat-input-area { display: flex; border-top: 1px solid #2a3454; background: #0f1525; }
      #user-input { flex: 1; background: transparent; border: none; color: white; padding: 12px; outline: none; }
      #send-btn { background: #ff6b5b; color: white; border: none; padding: 0 18px; cursor: pointer; font-weight: bold; }
    </style>

    <button id="ai-chat-btn">🤖 AI Assistant</button>
    <div id="ai-chat-box">
      <div class="chat-header">
        <span>KALPNA Shopping AI</span>
        <span id="close-chat" style="cursor:pointer;">✖</span>
      </div>
      <div id="chat-messages">
        <div class="msg-ai">Hi! Main KALPNA store ka AI assistant hoon. Aapko kaunsa product dhundhne mein help chahiye?</div>
      </div>
      <div class="chat-input-area">
        <input type="text" id="user-input" placeholder="Ask about products, deals...">
        <button id="send-btn">Send</button>
      </div>
    </div>
  `;

  document.body.insertAdjacentHTML("beforeend", aiWidgetHTML);

  const chatBtn = document.getElementById("ai-chat-btn");
  const chatBox = document.getElementById("ai-chat-box");
  const closeChat = document.getElementById("close-chat");
  const sendBtn = document.getElementById("send-btn");
  const userInput = document.getElementById("user-input");
  const messages = document.getElementById("chat-messages");

  chatBtn.onclick = () => chatBox.style.display = chatBox.style.display === "flex" ? "none" : "flex";
  closeChat.onclick = () => chatBox.style.display = "none";

  function getStoreDataFromPage() {
    const clone = document.body.cloneNode(true);
    const widget = clone.querySelector("#ai-chat-box");
    const btn = clone.querySelector("#ai-chat-btn");
    if (widget) widget.remove();
    if (btn) btn.remove();
    return clone.innerText.replace(/\s+/g, " ").trim().slice(0, 12000);
  }

  async function sendMessage() {
    const text = userInput.value.trim();
    if (!text) return;

    messages.innerHTML += `<div class="msg-user">${text}</div>`;
    userInput.value = "";
    messages.scrollTop = messages.scrollHeight;

    const loadingId = "loading-" + Date.now();
    messages.innerHTML += `<div class="msg-ai" id="${loadingId}">Typing...</div>`;

    const liveStoreContent = getStoreDataFromPage();

    try {
      const response = await fetch('/api/chat', {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: text,
          storeData: liveStoreContent
        })
      });

      const data = await response.json();
      if (data.error) {
        document.getElementById(loadingId).innerText = "Error: " + data.error;
      } else {
        document.getElementById(loadingId).innerText = data.reply;
      }
    } catch (error) {
      document.getElementById(loadingId).innerText = "Network Error: " + error.message;
    }
    messages.scrollTop = messages.scrollHeight;
  }

  sendBtn.onclick = sendMessage;
  userInput.addEventListener("keypress", (e) => { if (e.key === "Enter") sendMessage(); });
});

