import { ChatAPI } from './api';
import { createUI, styles } from './ui';

(function() {
  // 1. Configuration detection
  const script = document.currentScript as HTMLScriptElement;
  const apiKey = script?.getAttribute('data-api-key') || '';
  const baseUrl = script?.getAttribute('data-api-url') || 'http://localhost:8000';

  if (!apiKey) {
    console.error('Botmind AI Widget: data-api-key is missing');
    return;
  }

  // 2. Session initialization
  let sessionId = sessionStorage.getItem('botmind_session_id');
  if (!sessionId) {
    sessionId = Math.random().toString(36).substring(7);
    sessionStorage.setItem('botmind_session_id', sessionId);
  }

  const api = new ChatAPI(apiKey, baseUrl);

  // 3. Create Shadow DOM
  const host = document.createElement('div');
  host.id = 'botmind-widget-root';
  document.body.appendChild(host);

  const shadow = host.attachShadow({ mode: 'open' });
  
  const styleTag = document.createElement('style');
  styleTag.textContent = styles;
  shadow.appendChild(styleTag);

  const ui = createUI();
  shadow.appendChild(ui);

  // 4. Elements & State
  const toggleBtn = shadow.getElementById('toggle-btn');
  const chatWindow = shadow.getElementById('chat-window');
  const chatInput = shadow.getElementById('chat-input') as HTMLInputElement;
  const sendBtn = shadow.getElementById('send-btn');
  const messagesContainer = shadow.getElementById('chat-messages');

  let isOpen = false;

  // 5. Interactions
  toggleBtn?.addEventListener('click', () => {
    isOpen = !isOpen;
    chatWindow?.classList.toggle('open', isOpen);
  });

  const addMessage = (text: string, role: 'user' | 'bot') => {
    const msgDiv = document.createElement('div');
    msgDiv.className = `message ${role}`;
    msgDiv.textContent = text;
    messagesContainer?.appendChild(msgDiv);
    messagesContainer?.scrollTo(0, messagesContainer.scrollHeight);
  };

  const showTyping = () => {
    const typing = document.createElement('div');
    typing.id = 'typing-indicator';
    typing.className = 'typing-indicator';
    typing.innerHTML = '<div class="dot"></div><div class="dot"></div><div class="dot"></div>';
    messagesContainer?.appendChild(typing);
    messagesContainer?.scrollTo(0, messagesContainer.scrollHeight);
    return typing;
  };

  const handleSend = async () => {
    const text = chatInput.value.trim();
    if (!text) return;

    chatInput.value = '';
    addMessage(text, 'user');

    const typing = showTyping();

    try {
      const data = await api.sendMessage(text, sessionId!);
      typing.remove();
      addMessage(data.response, 'bot');
    } catch (error) {
      typing.remove();
      addMessage('Sorry, I encountered an error. Please try again later.', 'bot');
    }
  };

  sendBtn?.addEventListener('click', handleSend);
  chatInput?.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleSend();
  });

})();
