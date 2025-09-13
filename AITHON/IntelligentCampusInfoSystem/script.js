// Chatbot functionality
const chatWindow = document.getElementById('chat-window');
const userInput = document.getElementById('user-input');
const sendButton = document.getElementById('send-button');

// Function to add a message to the chat window
function addMessage(message, isUser = false) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${isUser ? 'user-message' : 'bot-message'}`;
    messageDiv.innerHTML = `<strong>${isUser ? 'You' : 'Bot'}:</strong> ${message}`;
    chatWindow.appendChild(messageDiv);
    chatWindow.scrollTop = chatWindow.scrollHeight;
}

// Function to process user query and generate response
function processQuery(query) {
    const lowerQuery = query.toLowerCase();
    let response = "I'm sorry, I didn't understand that. Can you please rephrase your question?";

    // Check for direct matches in campusData
    for (const [key, value] of Object.entries(campusData)) {
        if (lowerQuery.includes(key)) {
            response = `${value.description}<br><br>`;
            for (const [detailKey, detailValue] of Object.entries(value.details)) {
                response += `<strong>${detailKey.charAt(0).toUpperCase() + detailKey.slice(1)}:</strong> ${detailValue}<br>`;
            }
            break;
        }
    }

    // If no direct match, check keywords
    if (response === "I'm sorry, I didn't understand that. Can you please rephrase your question?") {
        for (const [keyword, category] of Object.entries(keywords)) {
            if (lowerQuery.includes(keyword)) {
                const data = campusData[category];
                response = `${data.description}<br><br>`;
                for (const [detailKey, detailValue] of Object.entries(data.details)) {
                    response += `<strong>${detailKey.charAt(0).toUpperCase() + detailKey.slice(1)}:</strong> ${detailValue}<br>`;
                }
                break;
            }
        }
    }

    // Add some AI-like conversational responses
    if (lowerQuery.includes('hello') || lowerQuery.includes('hi')) {
        response = "Hello! How can I assist you with campus information today?";
    } else if (lowerQuery.includes('thank')) {
        response = "You're welcome! Is there anything else I can help you with?";
    } else if (lowerQuery.includes('bye') || lowerQuery.includes('goodbye')) {
        response = "Goodbye! Have a great day on campus!";
    }

    return response;
}

// Function for quick queries from buttons
function quickQuery(topic) {
    addMessage(`Tell me about ${topic}`, true);
    const response = processQuery(topic);
    setTimeout(() => addMessage(response), 500);
}

// Event listeners
sendButton.addEventListener('click', () => {
    const message = userInput.value.trim();
    if (message) {
        addMessage(message, true);
        userInput.value = '';
        const response = processQuery(message);
        setTimeout(() => addMessage(response), 1000); // Simulate typing delay
    }
});

userInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        sendButton.click();
    }
});

// Initialize with welcome message (already in HTML)
