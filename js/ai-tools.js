// AI Placeholder logic for Resume Generator

function showToast(message, type = 'success') {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = message;
    el.className = `toast show ${type}`;
    setTimeout(() => {
        el.className = 'toast hidden';
    }, 3000);
}

// Helper for Real AI Generation
async function callGemini(prompt) {
    const apiKey = localStorage.getItem('geminiApiKey');
    if (!apiKey) return null;
    try {
        const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
        });
        const data = await res.json();
        return data.candidates && data.candidates[0].content.parts[0].text.trim();
    } catch (err) {
        console.error("Gemini API Error", err);
        return null;
    }
}

// AI Enhance Summary
const btnAiSummary = document.getElementById('btn-ai-improve-summary');
if (btnAiSummary) {
    btnAiSummary.addEventListener('click', async () => {
        const summaryInput = document.getElementById('res-summary');
        if (!summaryInput.value.trim()) {
            showToast('Please enter some text in Summary to enhance.', 'error');
            return;
        }
        
        btnAiSummary.textContent = 'Enhancing...';
        btnAiSummary.disabled = true;

        // Call Real AI or Fake Delay
        const original = summaryInput.value;
        const realAiText = await callGemini(`Rewrite the following text to be a highly professional resume summary (around 3-4 sentences total). Return only the rewritten text.\n\nText: ${original}`);
        
        if (realAiText) {
            summaryInput.value = realAiText.replace(/\*/g, ''); // strip markdown bolding just in case
        } else {
            // Mock enhanced text randomized array fallback
            const firstWord = original.split(' ').find(w => w.length > 3) || 'the industry';
            const mockSummaries = [
                `Resourceful and results-driven professional with experience in ${firstWord}. Proven ability to lead projects, optimize performance, and deliver high-quality solutions using modern technologies.`,
                `Innovative and detail-oriented specialist focusing on ${firstWord}. Strong track record of improving metrics, collaborating with cross-functional teams, and driving core business goals.`,
                `Dedicated and highly skilled expert passionate about ${firstWord}. Exceptional problem-solving abilities and a drive for creating impactful, scalable, and user-centric results.`,
                `Strategic thinker with hands-on experience in ${firstWord}. Adept at managing complex workflows, leading initiatives, and fostering a culture of continuous improvement.`
            ];
            summaryInput.value = mockSummaries[Math.floor(Math.random() * mockSummaries.length)];
        }
        
        // Trigger preview update
        summaryInput.dispatchEvent(new Event('input', { bubbles: true }));
        
        showToast('Summary enhanced!', 'success');
        btnAiSummary.textContent = 'Enhance';
        btnAiSummary.disabled = false;
    });
}

// AI Enhance Experience
const btnAiExp = document.getElementById('btn-ai-improve-exp');
if (btnAiExp) {
    btnAiExp.addEventListener('click', async () => {
        const expInput = document.getElementById('res-experience');
        if (!expInput.value.trim()) {
            showToast('Please enter some text in Experience to enhance.', 'error');
            return;
        }
        
        btnAiExp.textContent = 'Enhancing...';
        btnAiExp.disabled = true;

        const original = expInput.value;
        const realAiText = await callGemini(`Rewrite the following work experience as powerful, professional resume bullet points starting with strong action verbs. Return only the rewritten text.\n\nExperience: ${original}`);
        
        if (realAiText) {
            expInput.value = realAiText;
        } else {
            // Mock fallback
            const mockExpVerbs = ["Spearheaded", "Engineered", "Optimized", "Directed", "Executed", "Redesigned"];
            const mockExpResults = [
                "resulting in a 20% increase in measurable efficiency",
                "driving a 15% reduction in project turnaround time",
                "improving overall user engagement by 30%",
                "saving 10+ hours of manual work per week",
                "exceeding quarterly performance targets by 25%"
            ];

            const enhanced = original.split('\n').map(line => {
                const text = line.trim();
                // Random enhancements for bullets
                if(text.startsWith('-') || text.startsWith('•')) {
                    const verb = mockExpVerbs[Math.floor(Math.random() * mockExpVerbs.length)];
                    const result = mockExpResults[Math.floor(Math.random() * mockExpResults.length)];
                    let content = text.substring(1).trim();
                    if (!content) content = "key project deliverables";
                    return `- ${verb} core initiatives regarding ${content}, ${result}.`;
                }
                return line;
            }).join('\n');
            expInput.value = enhanced;
        }

        expInput.dispatchEvent(new Event('input', { bubbles: true }));
        showToast('Experience enhanced!', 'success');
        btnAiExp.textContent = 'Enhance';
        btnAiExp.disabled = false;
    });
}


// AI Chatbot Logic
const chatForm = document.getElementById('chat-form');
const chatInput = document.getElementById('chat-input');
const chatWindow = document.getElementById('chat-window');

if (chatForm) {
    chatForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const text = chatInput.value.trim();
        if(!text) return;

        // Add user msg
        addChatMsg(text, 'user');
        chatInput.value = '';

        // Bot loading
        const typingId = 'typing-' + Date.now();
        addChatMsg('...', 'ai', typingId);

        // Fetch real AI response
        const systemPrompt = `You are an expert AI Resume Copilot. The user is currently building their resume on our platform. 
Your role is to act as a proactive, encouraging guide. Help them understand exactly what details to include, how to showcase their skills, how to structure project descriptions, and how to write a winning summary. 
Provide concrete examples. Keep your response concise (3-5 sentences), impactful, and use bullet points if it helps readability.
User question: ${text}`;

        const realAiText = await callGemini(systemPrompt);

        const loadingMsg = document.getElementById(typingId);
        if(loadingMsg) loadingMsg.remove();

        if (realAiText) {
            addChatMsg(realAiText, 'ai');
        } else {
            // Fallback mock logic
            setTimeout(() => {
                const response = generateMockAIResponse(text);
                addChatMsg(response, 'ai');
            }, 600);
        }
    });
}

function addChatMsg(text, sender, id = null) {
    if (!chatWindow) return;
    const div = document.createElement('div');
    div.className = `chat-msg ${sender}`;
    // Convert basic markdown asterisks to bold for better copilot formatting
    div.innerHTML = text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\n/g, '<br>');
    if (id) div.id = id;
    
    chatWindow.appendChild(div);
    chatWindow.scrollTop = chatWindow.scrollHeight;
}

function generateMockAIResponse(userInput) {
    const lower = userInput.toLowerCase();
    if(lower.includes('summary')) {
        return "As your Copilot, I recommend keeping your summary under 4 sentences. Focus on: <br>• Your core title/identity<br>• Years of experience<br>• One major standout achievement.<br>E.g., 'Senior Developer with 5+ years building scalable web apps.'";
    } else if (lower.includes('experience') || lower.includes('work')) {
        return "When listing experience, use the STAR method (Situation, Task, Action, Result). Start bullet points with strong action verbs like 'Engineered' or 'Optimized', and always include metrics (e.g., 'improved speed by 20%').";
    } else if (lower.includes('project')) {
        return "For projects, include:<br>• The project's purpose<br>• The core technologies used<br>• Your specific contribution<br>E.g., 'Developed a full-stack e-commerce app using React and Node.js, increasing sales conversion by 15%.'";
    } else if (lower.includes('skill')) {
        return "List hard skills relevant to the job you want! Group them logically (e.g., Languages, Frameworks, Tools). Avoid rating your skills with progress bars; let your experience sections prove your expertise.";
    } else if (lower.includes('interview')) {
        return "For interviews, prepare 3-4 STAR stories from your experience that highlight problem-solving. Practice answering 'Tell me about yourself' by summarizing your resume's core highlights.";
    } else if (lower.includes('hello') || lower.includes('hi')) {
        return "Hello! I am your AI Resume Copilot. I can suggest what skills to list, how to describe your projects, or how to format your work experience. What section are you working on?";
    } else {
        return "That's a great question! As your Copilot, I suggest focusing on clarity and impact. Make sure every bullet point proves a skill. If you want specific wording help, try using the ✨ AI Enhance buttons on the form fields!";
    }
}
