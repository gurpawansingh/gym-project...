import { useEffect, useRef, useState } from 'react';
import { Bot, Send, X } from 'lucide-react';
import { getChatReply } from './chatKnowledge.js';

const starterMessage = {
  id: 0,
  from: 'assistant',
  text: 'Hi, I’m the FitForge Guide. Ask me about memberships, training, exercises, or general nutrition. My answers are based on information published on this site.',
};

const suggestedQuestions = [
  'Which plan includes classes?',
  'I’m new to the gym',
  'How do I book a free trial?',
];

export default function ChatWidget({ onBookTrial, onCallback }) {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([starterMessage]);
  const inputRef = useRef(null);
  const launcherRef = useRef(null);
  const messagesEndRef = useRef(null);
  const messageId = useRef(0);

  useEffect(() => {
    if (isOpen) inputRef.current?.focus();
  }, [isOpen]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ block: 'nearest' });
  }, [messages]);

  function closeChat() {
    setIsOpen(false);
    launcherRef.current?.focus();
  }

  function sendMessage(value = input) {
    const text = value.trim();
    if (!text) return;

    setMessages((current) => [
      ...current,
      { id: ++messageId.current, from: 'user', text },
      { id: ++messageId.current, from: 'assistant', text: getChatReply(text) },
    ]);
    setInput('');
  }

  function handleKeyDown(event) {
    if (event.key === 'Escape') closeChat();
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      sendMessage();
    }
  }

  function chooseAction(action) {
    closeChat();
    action();
  }

  return (
    <aside className="chat-widget" aria-label="FitForge chat">
      {isOpen && (
        <section id="chat-panel" className="chat-panel" aria-labelledby="chat-title" onKeyDown={handleKeyDown}>
          <header className="chat-header">
            <div>
              <span className="chat-status"><span aria-hidden="true" /> FITFORGE GUIDE</span>
              <h2 id="chat-title">How can I help?</h2>
            </div>
            <button className="chat-icon-button" type="button" aria-label="Close chat" onClick={closeChat}>
              <X size={20} aria-hidden="true" />
            </button>
          </header>

          <div className="chat-messages" role="log" aria-label="Chat messages" aria-live="polite" aria-relevant="additions">
            {messages.map(({ id, from, text }) => (
              <p className={`chat-message chat-message-${from}`} key={id}>{text}</p>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {messages.length === 1 && (
            <div className="chat-suggestions" aria-label="Suggested questions">
              {suggestedQuestions.map((question) => (
                <button type="button" key={question} onClick={() => sendMessage(question)}>{question}</button>
              ))}
            </div>
          )}

          <form
            className="chat-form"
            onSubmit={(event) => {
              event.preventDefault();
              sendMessage();
            }}
          >
            <label className="sr-only" htmlFor="chat-input">Your message</label>
            <input
              id="chat-input"
              ref={inputRef}
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Ask a question…"
              maxLength={500}
              autoComplete="off"
            />
            <button type="submit" className="chat-send" aria-label="Send message" disabled={!input.trim()}>
              <Send size={18} aria-hidden="true" />
            </button>
          </form>

          <footer className="chat-actions">
            <button type="button" onClick={() => chooseAction(onBookTrial)}>Book a free trial</button>
            <button type="button" onClick={() => chooseAction(onCallback)}>Talk to our team</button>
          </footer>
        </section>
      )}
      <button
        ref={launcherRef}
        className={`chat-launcher${isOpen ? ' is-open' : ''}`}
        type="button"
        aria-label={isOpen ? 'Close FitForge chat' : 'Open FitForge chat'}
        aria-expanded={isOpen}
        aria-controls={isOpen ? 'chat-panel' : undefined}
        onClick={() => setIsOpen((open) => !open)}
      >
        {isOpen ? <X size={23} aria-hidden="true" /> : <Bot size={23} aria-hidden="true" />}
      </button>
    </aside>
  );
}
