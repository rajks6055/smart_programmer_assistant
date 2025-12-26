import { useState } from 'react';
import type { CodeResponse } from './types'; // Using your interface

function App() {
  const [codeSnippet, setCodeSnippet] = useState<string>('');
  const [aiOutput, setAiOutput] = useState<string>('');
  const [loading, setLoading] = useState(false);

  // 1. Function to grab code from the active tab
  const handleGrabCode = async () => {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    
    if (tab.id) {
      // Send message to content script
      chrome.tabs.sendMessage(tab.id, { action: "GET_SELECTED_TEXT" }, (response: CodeResponse) => {
        if (response && response.code) {
          setCodeSnippet(response.code);
        } else {
          setCodeSnippet("Could not read code. Make sure you selected text!");
        }
      });
    }
  };

  // 2. Function to ask AI (Mocking it for now)
  const handleAskAI = async () => {
    setLoading(true);
    // TODO: Replace this with actual Gemini/OpenAI API call
    setTimeout(() => {
      setAiOutput(`Here is the explanation for: \n"${codeSnippet.substring(0, 30)}..."\n\nIt seems like a logic error in your loop.`);
      setLoading(false);
    }, 1500);
  };

  return (
    <div style={{ width: '350px', padding: '15px', fontFamily: 'Arial' }}>
      <h2>👨‍💻 Smart Helper</h2>
      
      <button onClick={handleGrabCode} style={{ width: '100%', marginBottom: '10px' }}>
        📥 Grab Selected Code
      </button>

      <textarea 
        value={codeSnippet} 
        onChange={(e) => setCodeSnippet(e.target.value)}
        rows={6}
        style={{ width: '100%', marginBottom: '10px' }}
        placeholder="Code will appear here..."
      />

      <button onClick={handleAskAI} disabled={!codeSnippet || loading} style={{ width: '100%', backgroundColor: '#28a745', color: 'white' }}>
        {loading ? "Thinking..." : "🧠 Ask AI Helper"}
      </button>

      {aiOutput && (
        <div style={{ marginTop: '15px', padding: '10px', background: '#f0f0f0', borderRadius: '5px' }}>
          <strong>AI Explanation:</strong>
          <p>{aiOutput}</p>
        </div>
      )}
    </div>
  );
}

export default App;