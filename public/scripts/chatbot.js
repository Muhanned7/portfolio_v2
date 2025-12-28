// public/scripts/chatbot.js

class Chatbot {
    constructor() {
        this.sessionId = null;
        this.apiUrl = '/api';
        this.isOpen = false;
        
        this.elements = {
            toggle: document.getElementById('chatbotToggle'),
            container: document.getElementById('chatbotContainer'),
            close: document.getElementById('chatbotClose'),
            minimize: document.getElementById('chatbotMinimize'),
            messages: document.getElementById('chatbotMessages'),
            input: document.getElementById('chatbotInput'),
            sendBtn: document.getElementById('chatbotSendBtn'),
            clearBtn: document.getElementById('chatbotClearBtn'),
            typing: document.getElementById('chatbotTyping')
        };
        
        this.init();
    }
    
    init() {
        // Event listeners
        this.elements.toggle.addEventListener('click', () => this.open());
        this.elements.close.addEventListener('click', () => this.close());
        this.elements.minimize.addEventListener('click', () => this.close());
        this.elements.sendBtn.addEventListener('click', () => this.sendMessage());
        this.elements.clearBtn.addEventListener('click', () => this.clearHistory());
        
        // Send on Enter key
        this.elements.input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                this.sendMessage();
            }
        });
        
        // Load session from localStorage
        this.sessionId = localStorage.getItem('chatbot_session_id');
    }
    
    open() {
        this.elements.container.classList.add('active');
        this.elements.toggle.classList.add('hidden');
        this.isOpen = true;
        this.elements.input.focus();
    }
    
    close() {
        this.elements.container.classList.remove('active');
        this.elements.toggle.classList.remove('hidden');
        this.isOpen = false;
    }
    
    async sendMessage() {
        const message = this.elements.input.value.trim();
        
        if (!message) return;
        
        // Add user message to UI
        this.addMessage(message, 'user');
        
        // Clear input
        this.elements.input.value = '';
        
        // Show typing indicator
        this.showTyping();
        
        // Disable send button
        this.elements.sendBtn.disabled = true;
        
        try {
            const response = await fetch(`${this.apiUrl}/chat`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    question: message,
                    session_id: this.sessionId
                })
            });
            
            const data = await response.json();
            
            if (data.success) {
                // Save session ID
                this.sessionId = data.session_id;
                localStorage.setItem('chatbot_session_id', this.sessionId);
                
                // Add bot response
                this.addMessage(data.answer, 'bot');
            } else {
                this.addMessage('Sorry, I encountered an error. Please try again.', 'bot');
                console.error('Chatbot error:', data.error);
            }
            
        } catch (error) {
            this.addMessage('Sorry, I couldn\'t connect to the server. Please try again later.', 'bot');
            console.error('Network error:', error);
        } finally {
            this.hideTyping();
            this.elements.sendBtn.disabled = false;
            this.elements.input.focus();
        }
    }
    
    addMessage(text, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `chatbot-message ${sender}`;
        
        const avatar = document.createElement('div');
        avatar.className = 'message-avatar';
        avatar.textContent = sender === 'user' ? '👤' : '🤖';
        
        const content = document.createElement('div');
        content.className = 'message-content';
        
        messageDiv.appendChild(avatar);
        messageDiv.appendChild(content);
        
        this.elements.messages.appendChild(messageDiv);
        
        // If bot message, use typewriter effect
        if (sender === 'bot') {
            this.typewriterEffect(content, text);
        } else {
            content.textContent = text;
            this.scrollToBottom();
        }
    }
    
    typewriterEffect(element, text, speed = 10) {
        let index = 0;
        element.textContent = '';
        element.classList.add('typing');
        
        const type = () => {
            if (index < text.length) {
                element.textContent += text.charAt(index);
                index++;
                this.scrollToBottom();
                setTimeout(type, speed);
            } else {
                element.classList.remove('typing');
            }
        };
        
        type();
    }
    
    scrollToBottom() {
        this.elements.messages.scrollTop = this.elements.messages.scrollHeight;
    }
    
    showTyping() {
        this.elements.typing.style.display = 'flex';
    }
    
    hideTyping() {
        this.elements.typing.style.display = 'none';
    }
    
    async clearHistory() {
        if (!this.sessionId) {
            alert('No conversation to clear');
            return;
        }
        
        if (!confirm('Are you sure you want to clear the conversation history?')) {
            return;
        }
        
        try {
            const response = await fetch(`${this.apiUrl}/clear-history`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    session_id: this.sessionId
                })
            });
            
            const data = await response.json();
            
            if (data.success) {
                // Clear messages except welcome
                const welcomeMsg = this.elements.messages.querySelector('.chatbot-welcome');
                this.elements.messages.innerHTML = '';
                if (welcomeMsg) {
                    this.elements.messages.appendChild(welcomeMsg);
                }
                
                // Reset session
                this.sessionId = null;
                localStorage.removeItem('chatbot_session_id');
                
                this.addMessage('Conversation cleared! Feel free to ask me anything.', 'bot');
            }
            
        } catch (error) {
            console.error('Clear history error:', error);
            alert('Failed to clear history');
        }
    }
}

// Initialize chatbot when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.chatbot = new Chatbot();
});