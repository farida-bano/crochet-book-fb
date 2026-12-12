import React, {useState} from 'react';

export default function Root({children}: {children: React.ReactNode}) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {sender: 'bot', text: 'Hello! 🧶 I am your Crochet & Knitting AI Assistant. Ask me anything about stitches, yarn sizes, or patterns!'}
  ]);
  const [input, setInput] = useState('');

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = input;
    setMessages(prev => [...prev, {sender: 'user', text: userMsg}]);
    setInput('');

    // Simulate smart AI response based on crochet/knitting keywords
    setTimeout(() => {
      let botReply = "That's a wonderful crafting question! Check our Stitch Library chapters for detailed instructions, or watch the embedded video tutorials.";
      const lower = userMsg.toLowerCase();

      if (lower.includes('crochet') || lower.includes('hook')) {
        botReply = "For crochet, always remember to check your gauge swatch and hook size (e.g., H/8 5mm for standard worsted yarn). Check Chapter 3 and Chapter 5 for step-by-step stitch guides!";
      } else if (lower.includes('knit') || lower.includes('needle') || lower.includes('purl')) {
        botReply = "For knitting, mastering the knit and purl stitch combination is key. Check Chapter 4 and Chapter 6 for garter, stockinette, and seed stitch tutorials!";
      } else if (lower.includes('scarf') || lower.includes('project') || lower.includes('hat')) {
        botReply = "Head over to Part 4 (Projects) — Chapter 12 has great beginner scarf and beanie patterns!";
      } else if (lower.includes('hello') || lower.includes('hi')) {
        botReply = "Hi there! Ready to practice some stitches today? Ask me about crochet or knitting!";
      }

      setMessages(prev => [...prev, {sender: 'bot', text: botReply}]);
    }, 600);
  };

  return (
    <>
      {children}

      {/* Floating Chatbot Widget */}
      <div style={{
        position: 'fixed',
        bottom: '20px',
        right: '20px',
        zIndex: 9999,
        fontFamily: 'system-ui, sans-serif'
      }}>
        {!isOpen && (
          <button
            onClick={() => setIsOpen(true)}
            style={{
              backgroundColor: '#7b2cbf',
              color: 'white',
              border: 'none',
              borderRadius: '50px',
              padding: '12px 20px',
              fontSize: '1rem',
              fontWeight: 'bold',
              cursor: 'pointer',
              boxShadow: '0 4px 15px rgba(123, 44, 191, 0.4)',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              transition: 'transform 0.2s'
            }}
          >
            <span>💬 Ask AI Stitch Assistant</span>
          </button>
        )}

        {isOpen && (
          <div style={{
            width: '320px',
            height: '450px',
            backgroundColor: '#ffffff',
            borderRadius: '12px',
            boxShadow: '0 8px 30px rgba(0,0,0,0.2)',
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
            border: '1px solid #e2e8f0'
          }}>
            {/* Header */}
            <div style={{
              backgroundColor: '#7b2cbf',
              color: 'white',
              padding: '12px 16px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              fontWeight: 'bold'
            }}>
              <span>🧶 Stitch AI Assistant</span>
              <button
                onClick={() => setIsOpen(false)}
                style={{
                  background: 'none',
                  border: 'none',
                  color: 'white',
                  fontSize: '1.2rem',
                  cursor: 'pointer'
                }}
              >
                ✕
              </button>
            </div>

            {/* Messages Area */}
            <div style={{
              flex: 1,
              padding: '12px',
              overflowY: 'auto',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
              backgroundColor: '#faf8f5'
            }}>
              {messages.map((m, idx) => (
                <div key={idx} style={{
                  alignSelf: m.sender === 'user' ? 'flex-end' : 'flex-start',
                  backgroundColor: m.sender === 'user' ? '#7b2cbf' : '#f3e8ff',
                  color: m.sender === 'user' ? 'white' : '#2d3748',
                  padding: '8px 12px',
                  borderRadius: '8px',
                  maxWidth: '80%',
                  fontSize: '0.9rem',
                  lineHeight: '1.4'
                }}>
                  {m.text}
                </div>
              ))}
            </div>

            {/* Input Form */}
            <form onSubmit={handleSend} style={{
              display: 'flex',
              padding: '10px',
              borderTop: '1px solid #e2e8f0',
              backgroundColor: 'white'
            }}>
              <input
                type="text"
                placeholder="Ask about stitches, yarn..."
                value={input}
                onChange={e => setInput(e.target.value)}
                style={{
                  flex: 1,
                  padding: '8px 10px',
                  borderRadius: '6px',
                  border: '1px solid #cbd5e1',
                  fontSize: '0.9rem',
                  outline: 'none'
                }}
              />
              <button
                type="submit"
                style={{
                  marginLeft: '8px',
                  backgroundColor: '#7b2cbf',
                  color: 'white',
                  border: 'none',
                  borderRadius: '6px',
                  padding: '8px 14px',
                  cursor: 'pointer',
                  fontWeight: 'bold'
                }}
              >
                Send
              </button>
            </form>
          </div>
        )}
      </div>
    </>
  );
}
