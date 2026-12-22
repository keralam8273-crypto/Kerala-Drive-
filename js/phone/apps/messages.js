// File: js/phone/apps/messages.js
export function renderMessagesApp(container, ctx) {
  const { messages } = ctx;
  if (!messages.length) {
    container.innerHTML = `<div style="font-size:12px;color:rgba(255,255,255,0.65);text-align:center;margin-top:32px;">No messages yet. Call a vehicle from Contacts to request delivery.</div>`;
    return;
  }
  for (const m of [...messages].reverse()) {
    const bubble = document.createElement('div');
    bubble.className = 'msg-bubble';
    bubble.innerHTML = `<div><strong>${m.from}</strong></div><div>${m.text}</div><span class="msg-time">${m.time}</span>`;
    container.appendChild(bubble);
  }
}
