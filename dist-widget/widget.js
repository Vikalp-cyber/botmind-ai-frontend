(function(){var e=class{constructor(e,t){this.apiKey=e,this.baseUrl=t}async sendMessage(e,t){let n=await fetch(`${this.baseUrl}/api/v1/chat`,{method:`POST`,headers:{"Content-Type":`application/json`,"X-API-Key":this.apiKey},body:JSON.stringify({message:e,session_id:t,tenant_id:`widget-client`})});if(!n.ok)throw Error(`Failed to send message`);return n.json()}},t=`
  :host {
    --primary-color: #aa3bff;
    --primary-hover: #9333ea;
    --bg-color: #ffffff;
    --text-color: #1f2937;
    --gray-light: #f3f4f6;
    --gray-dark: #6b7280;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
  }

  .widget-container {
    position: fixed;
    bottom: 20px;
    right: 20px;
    z-index: 9999;
    display: flex;
    flex-direction: column;
    align-items: flex-end;
  }

  .chat-window {
    width: 350px;
    height: 500px;
    background: var(--bg-color);
    border-radius: 16px;
    box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1);
    margin-bottom: 16px;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    transform-origin: bottom right;
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    opacity: 0;
    transform: scale(0.9) translateY(20px);
    pointer-events: none;
    border: 1px solid #e5e7eb;
  }

  .chat-window.open {
    opacity: 1;
    transform: scale(1) translateY(0);
    pointer-events: auto;
  }

  .chat-header {
    background: var(--primary-color);
    padding: 16px;
    color: white;
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .chat-header h3 {
    margin: 0;
    font-size: 16px;
    font-weight: 600;
  }

  .chat-messages {
    flex: 1;
    overflow-y: auto;
    padding: 16px;
    display: flex;
    flex-direction: column;
    gap: 12px;
    background: #f9fafb;
  }

  .message {
    max-width: 80%;
    padding: 10px 14px;
    border-radius: 12px;
    font-size: 14px;
    line-height: 1.5;
    word-wrap: break-word;
  }

  .message.user {
    align-self: flex-end;
    background: var(--primary-color);
    color: white;
    border-bottom-right-radius: 2px;
  }

  .message.bot {
    align-self: flex-start;
    background: white;
    color: var(--text-color);
    border-bottom-left-radius: 2px;
    border: 1px solid #e5e7eb;
  }

  .chat-input-container {
    padding: 16px;
    border-top: 1px solid #e5e7eb;
    background: white;
    display: flex;
    gap: 8px;
  }

  .chat-input {
    flex: 1;
    border: 1px solid #e5e7eb;
    border-radius: 8px;
    padding: 8px 12px;
    font-size: 14px;
    outline: none;
    transition: border-color 0.2s;
  }

  .chat-input:focus {
    border-color: var(--primary-color);
  }

  .send-btn {
    background: var(--primary-color);
    color: white;
    border: none;
    border-radius: 8px;
    width: 36px;
    height: 36px;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: background 0.2s;
  }

  .send-btn:hover {
    background: var(--primary-hover);
  }

  .toggle-btn {
    width: 60px;
    height: 60px;
    background: var(--primary-color);
    border-radius: 50%;
    box-shadow: 0 4px 12px rgba(170, 59, 255, 0.4);
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: transform 0.2s, background 0.2s;
  }

  .toggle-btn:hover {
    transform: scale(1.05);
    background: var(--primary-hover);
  }

  .toggle-btn svg {
    width: 30px;
    height: 30px;
    fill: white;
  }

  .typing-indicator {
    display: flex;
    gap: 4px;
    padding: 10px 14px;
    background: white;
    border-radius: 12px;
    width: fit-content;
    border: 1px solid #e5e7eb;
    margin-bottom: 8px;
  }

  .dot {
    width: 6px;
    height: 6px;
    background: var(--gray-dark);
    border-radius: 50%;
    animation: bounce 1.4s infinite ease-in-out both;
  }

  .dot:nth-child(1) { animation-delay: -0.32s; }
  .dot:nth-child(2) { animation-delay: -0.16s; }

  @keyframes bounce {
    0%, 80%, 100% { transform: scale(0); }
    40% { transform: scale(1.0); }
  }
`;function n(){let e=document.createElement(`div`);return e.className=`widget-container`,e.innerHTML=`
    <div class="chat-window" id="chat-window">
      <div class="chat-header">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
        <h3>Botmind AI Support</h3>
      </div>
      <div class="chat-messages" id="chat-messages">
        <div class="message bot">Hello! How can I help you today?</div>
      </div>
      <div class="chat-input-container">
        <input type="text" class="chat-input" id="chat-input" placeholder="Type a message...">
        <button class="send-btn" id="send-btn">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
        </button>
      </div>
    </div>
    <div class="toggle-btn" id="toggle-btn">
      <svg viewBox="0 0 24 24"><path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z"/></svg>
    </div>
  `,e}(function(){let r=document.currentScript,i=r?.getAttribute(`data-api-key`)||``,a=r?.getAttribute(`data-api-url`)||`http://localhost:8000`;if(!i){console.error(`Botmind AI Widget: data-api-key is missing`);return}let o=sessionStorage.getItem(`botmind_session_id`);o||(o=Math.random().toString(36).substring(7),sessionStorage.setItem(`botmind_session_id`,o));let s=new e(i,a),c=document.createElement(`div`);c.id=`botmind-widget-root`,document.body.appendChild(c);let l=c.attachShadow({mode:`open`}),u=document.createElement(`style`);u.textContent=t,l.appendChild(u);let d=n();l.appendChild(d);let f=l.getElementById(`toggle-btn`),p=l.getElementById(`chat-window`),m=l.getElementById(`chat-input`),h=l.getElementById(`send-btn`),g=l.getElementById(`chat-messages`),_=!1;f?.addEventListener(`click`,()=>{_=!_,p?.classList.toggle(`open`,_)});let v=(e,t)=>{let n=document.createElement(`div`);n.className=`message ${t}`,n.textContent=e,g?.appendChild(n),g?.scrollTo(0,g.scrollHeight)},y=()=>{let e=document.createElement(`div`);return e.id=`typing-indicator`,e.className=`typing-indicator`,e.innerHTML=`<div class="dot"></div><div class="dot"></div><div class="dot"></div>`,g?.appendChild(e),g?.scrollTo(0,g.scrollHeight),e},b=async()=>{let e=m.value.trim();if(!e)return;m.value=``,v(e,`user`);let t=y();try{let n=await s.sendMessage(e,o);t.remove(),v(n.response,`bot`)}catch{t.remove(),v(`Sorry, I encountered an error. Please try again later.`,`bot`)}};h?.addEventListener(`click`,b),m?.addEventListener(`keypress`,e=>{e.key===`Enter`&&b()})})()})();