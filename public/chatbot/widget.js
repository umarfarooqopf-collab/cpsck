/**
 * widget.js
 * Embeddable AI Chatbot Widget for Iqra Public School & College Kohat.
 * Inject this script into any page on the website to render the chatbot bubble.
 */

(function () {
  // Prevent duplicate script execution
  if (window.IqraChatbotInitialized) return;
  window.IqraChatbotInitialized = true;

  // 1. Dynamic Path Resolution
  // Finds the base URL of the currently executing script to resolve style.css and chat.php paths
  let basePath = 'chatbot/index.html';
  const currentScript = document.currentScript || document.querySelector('script[src*="widget.js"]');
  if (currentScript && currentScript.src) {
    try {
      const url = new URL(currentScript.src);
      const pathname = url.pathname;
      basePath = pathname.substring(0, pathname.lastIndexOf('/') + 1);
    } catch (e) {
      console.warn("Could not dynamically resolve chatbot base path, using fallback: " + basePath, e);
    }
  }
  const styleUrl = basePath + 'style.css';
  const chatApiUrl = basePath + 'chat.php';

  // 2. Load Stylesheet Dynamically
  if (!document.querySelector(`link[href="${styleUrl}"]`)) {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.type = 'text/css';
    link.href = styleUrl;
    document.head.appendChild(link);
  }

  // 3. Setup Conversation History state
  // Session storage key keeps the conversation persisting across page refreshes
  const STORAGE_KEY = 'ips_chatbot_history';
  let messageHistory = [];

  // Load existing history from sessionStorage if available
  try {
    const storedHistory = sessionStorage.getItem(STORAGE_KEY);
    if (storedHistory) {
      messageHistory = JSON.parse(storedHistory);
    }
  } catch (e) {
    console.error("Failed to read chatbot history from session storage", e);
  }

  // Default welcome message if history is empty
  const defaultWelcome = {
    role: 'model',
    content: 'Hello! Welcome to Iqra Public School & College Kohat. I am Iqra AI, your virtual assistant. How can I help you today?'
  };

  if (messageHistory.length === 0) {
    messageHistory.push(defaultWelcome);
  }

  // 4. Inject Chatbot HTML Structure into DOM
  const widgetContainer = document.createElement('div');
  widgetContainer.className = 'ips-chat-widget';
  widgetContainer.innerHTML = `
    <!-- Tooltip Prompt -->
    <div class="ips-chat-tooltip" id="ips-chat-tooltip">Ask me about the Institute</div>

    <!-- Floating Bubble Button -->
    <button class="ips-chat-bubble" id="ips-chat-trigger" title="Chat with Iqra AI">
      <svg viewBox="0 0 24 24">
        <path fill="currentColor" d="M19,9h-2V7a3,3,0,0,0-3-3h-1V2h-2v2h-1A3,3,0,0,0,7,7V9H5a2,2,0,0,0-2,2v6a2,2,0,0,0,2,2H7v1a2,2,0,0,0,2,2h6a2,2,0,0,0,2-2V19h2a2,2,0,0,0,2-2V11A2,2,0,0,0,19,9ZM9,7a1,1,0,0,1,1-1h4a1,1,0,0,1,1,1V9H9Zm6,12H9V17h6ZM17,15H7V11H17Zm-7-2.5a1,1,0,1,1-1-1A1,1,0,0,1,10,12.5Zm5,0a1,1,0,1,1-1-1A1,1,0,0,1,15,12.5Z"/>
      </svg>
    </button>

    <!-- Chat Window Dialog -->
    <div class="ips-chat-window" id="ips-chat-container">
      <!-- Header -->
      <div class="ips-chat-header">
        <div class="ips-chat-header-info">
          <div class="ips-chat-avatar">
            <svg viewBox="0 0 24 24" style="width: 24px; height: 24px;">
              <path fill="currentColor" d="M19,9h-2V7a3,3,0,0,0-3-3h-1V2h-2v2h-1A3,3,0,0,0,7,7V9H5a2,2,0,0,0-2,2v6a2,2,0,0,0,2,2H7v1a2,2,0,0,0,2,2h6a2,2,0,0,0,2-2V19h2a2,2,0,0,0,2-2V11A2,2,0,0,0,19,9ZM9,7a1,1,0,0,1,1-1h4a1,1,0,0,1,1,1V9H9Zm6,12H9V17h6ZM17,15H7V11H17Zm-7-2.5a1,1,0,1,1-1-1A1,1,0,0,1,10,12.5Zm5,0a1,1,0,1,1-1-1A1,1,0,0,1,15,12.5Z"/>
            </svg>
          </div>
          <div class="ips-chat-title-group">
            <h3 class="ips-chat-title">Iqra AI</h3>
            <span class="ips-chat-subtitle">Online Support</span>
          </div>
        </div>
        <button class="ips-chat-close-btn" id="ips-chat-close" title="Close Chat">
          <svg viewBox="0 0 24 24">
            <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
          </svg>
        </button>
      </div>

      <!-- Messages Stream -->
      <div class="ips-chat-messages" id="ips-chat-messages-container"></div>

      <!-- Footer Input -->
      <div class="ips-chat-footer">
        <div class="ips-chat-input-wrapper">
          <input type="text" class="ips-chat-input" id="ips-chat-input" placeholder="Type a message..." autocomplete="off">
        </div>
        <button class="ips-chat-send-btn" id="ips-chat-send" title="Send Message">
          <svg viewBox="0 0 24 24">
            <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/>
          </svg>
        </button>
      </div>
    </div>
  `;
  document.body.appendChild(widgetContainer);

  // 5. Select DOM Elements
  const triggerBtn = document.getElementById('ips-chat-trigger');
  const chatContainer = document.getElementById('ips-chat-container');
  const closeBtn = document.getElementById('ips-chat-close');
  const messagesContainer = document.getElementById('ips-chat-messages-container');
  const chatInput = document.getElementById('ips-chat-input');
  const sendBtn = document.getElementById('ips-chat-send');

  // 6. UI Handlers and Helpers

  // Format timestamp
  function getFormattedTime() {
    const now = new Date();
    return now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }

  // Scroll messages to the bottom
  function scrollToBottom() {
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
  }

  // Render a single message into the chat window
  function renderMessage(msg) {
    const isUser = msg.role === 'user';
    const messageDiv = document.createElement('div');
    messageDiv.className = `ips-message ${isUser ? 'user' : 'bot'}`;
    
    // Add time label
    const timeStr = msg.time || getFormattedTime();
    
    messageDiv.innerHTML = `
      <div class="ips-message-content">${escapeHTML(msg.content)}</div>
      <div class="ips-message-time">${timeStr}</div>
    `;
    messagesContainer.appendChild(messageDiv);
  }

  // Escape HTML helper for security
  function escapeHTML(str) {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  // Save history state to sessionStorage
  function saveHistoryToStorage() {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(messageHistory));
    } catch (e) {
      console.warn("Could not save chatbot history state to sessionStorage", e);
    }
  }

  // Show / Remove Typing Indicator
  function showTypingIndicator() {
    const indicatorExists = document.getElementById('ips-typing-indicator-wrapper');
    if (indicatorExists) return;

    const indicatorDiv = document.createElement('div');
    indicatorDiv.className = 'ips-message bot';
    indicatorDiv.id = 'ips-typing-indicator-wrapper';
    indicatorDiv.innerHTML = `
      <div class="ips-message-content">
        <div class="ips-typing-indicator">
          <div class="ips-typing-dot"></div>
          <div class="ips-typing-dot"></div>
          <div class="ips-typing-dot"></div>
        </div>
      </div>
    `;
    messagesContainer.appendChild(indicatorDiv);
    scrollToBottom();
  }

  function removeTypingIndicator() {
    const indicatorDiv = document.getElementById('ips-typing-indicator-wrapper');
    if (indicatorDiv) {
      indicatorDiv.remove();
    }
  }

  // Render all messages in loaded history
  function renderAllMessages() {
    messagesContainer.innerHTML = '';
    messageHistory.forEach(renderMessage);
    scrollToBottom();
  }

  // Toggle chat window open/close
  function toggleChat(forceState) {
    const isCurrentlyOpen = chatContainer.classList.contains('open');
    const nextState = typeof forceState === 'boolean' ? forceState : !isCurrentlyOpen;

    if (nextState) {
      chatContainer.classList.add('open');
      triggerBtn.classList.add('open');
      renderAllMessages();
      // Dismiss tooltip when chatbot opens
      dismissTooltip();
      // Focus input field on desktop screens
      if (window.innerWidth > 768) {
        setTimeout(() => chatInput.focus(), 100);
      }
    } else {
      chatContainer.classList.remove('open');
      triggerBtn.classList.remove('open');
    }
  }

  // 7. Send message to backend endpoint
  async function sendMessage() {
    const text = chatInput.value.trim();
    if (!text) return;

    // Clear input
    chatInput.value = '';
    
    // Add user message to local state
    const userMsg = {
      role: 'user',
      content: text,
      time: getFormattedTime()
    };
    messageHistory.push(userMsg);
    renderMessage(userMsg);
    scrollToBottom();
    saveHistoryToStorage();

    // Disable input while waiting
    chatInput.disabled = true;
    sendBtn.disabled = true;
    showTypingIndicator();

try {
  // Send history contents to proxy backend endpoint
  const response = await fetch(chatApiUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      messages: messageHistory.map(m => ({ role: m.role, content: m.content }))
    })
  });

  removeTypingIndicator();

  let data = null;

  try {
    data = await response.json();
  } catch (jsonError) {
    data = null;
  }

  if (!response.ok) {
    const backendMessage = data && data.error ? data.error : `HTTP Error Status: ${response.status}`;
    const customError = new Error(backendMessage);
    customError.status = response.status;
    throw customError;
  }

  if (data && data.error) {
    const customError = new Error(data.error);
    customError.status = response.status;
    throw customError;
  }

  const botMsg = {
    role: 'model',
    content: data.reply || "I’m sorry, I could not generate a proper answer. Please try again.",
    time: getFormattedTime()
  };

  messageHistory.push(botMsg);
  renderMessage(botMsg);
  scrollToBottom();
  saveHistoryToStorage();

} catch (error) {
  console.error("Chatbot backend request failed", error);
  removeTypingIndicator();

  const status = error.status || 0;
  let friendlyMessage = "Iqra AI is temporarily unavailable. Please try again shortly, or contact the IPSCK administration office for confirmed assistance.";

  if (status === 429) {
    friendlyMessage = "Iqra AI is receiving many questions right now. Please wait a minute and try again. For urgent help, please contact the IPSCK administration office.";
  } else if (status === 503) {
    friendlyMessage = "Iqra AI is temporarily busy. Please try again in a few moments.";
  } else if (status === 400) {
    friendlyMessage = "I could not understand that request properly. Please refresh the page and try again.";
  } else if (status === 401 || status === 403) {
    friendlyMessage = "Iqra AI is temporarily unavailable due to a configuration issue. Please contact the school administration for assistance.";
  } else if (status >= 500) {
    friendlyMessage = "Iqra AI is having a temporary server issue. Please try again later.";
  }

  const errorMsg = {
    role: 'model',
    content: friendlyMessage,
    time: getFormattedTime()
  };

  renderMessage(errorMsg);
  scrollToBottom();

} finally {
  // Re-enable inputs
  chatInput.disabled = false;
  sendBtn.disabled = false;
  chatInput.focus();
}
  }

  // 8. Tooltip Prompt Logic
  const tooltip = document.getElementById('ips-chat-tooltip');
  
  // Show tooltip after 1.5s delay
  let tooltipTimeout = setTimeout(() => {
    if (tooltip && !chatContainer.classList.contains('open')) {
      tooltip.classList.add('visible');
    }
  }, 1500);

  function dismissTooltip() {
    clearTimeout(tooltipTimeout);
    if (tooltip) {
      tooltip.classList.remove('visible');
    }
  }

  if (tooltip) {
    tooltip.addEventListener('click', () => {
      dismissTooltip();
      toggleChat(true);
    });
  }

  // 9. Event Listeners
  triggerBtn.addEventListener('click', () => toggleChat());
  closeBtn.addEventListener('click', () => toggleChat(false));
  
  sendBtn.addEventListener('click', sendMessage);
  chatInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      sendMessage();
    }
  });

  // Check if open state is stored in sessionStorage (keeps chat open across page loads if user had it open)
  // Currently defaulting to closed, but loaded in background.
  renderAllMessages();
})();
