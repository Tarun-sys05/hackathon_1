/* --- EXISTING CODE (UNCHANGED) --- */
let isAuthenticated = false; // Tracks if the user is logged in
const skills = [
    { id: 1, name: "Machine Learning Basics", category: "technology", level: "intermediate", userName: "Sarah Chen", userAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop", rating: 4.9 },
    { id: 2, name: "Guitar for Beginners", category: "music", level: "beginner", userName: "James Wilson", userAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop", rating: 4.6 },
    { id: 3, name: "Data Visualization", category: "technology", level: "advanced", userName: "Michael Brown", userAvatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop", rating: 4.7 },
    { id: 4, name: "Portrait Photography", category: "arts", level: "intermediate", userName: "Emma Davis", userAvatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop", rating: 4.9 },
    { id: 5, name: "Public Speaking", category: "business", level: "beginner", userName: "Sarah Chen", userAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop", rating: 4.9 },
    { id: 6, name: "Digital Marketing", category: "business", level: "intermediate", userName: "Emma Davis", userAvatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop", rating: 4.9 },
    { id: 7, name: "Web Development", category: "technology", level: "beginner", userName: "Alex Johnson", userAvatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop", rating: 4.8 },
    { id: 8, name: "Graphic Design", category: "arts", level: "intermediate", userName: "Alex Johnson", userAvatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop", rating: 4.8 }
];

const requests = [
    { id: 1, userName: "Sarah Chen", userAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop", skill: "React Development", type: "incoming", time: "2 hours ago" },
    { id: 2, userName: "Michael Brown", userAvatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop", skill: "UI/UX Design", type: "incoming", time: "5 hours ago" },
    { id: 3, userName: "Emma Davis", userAvatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop", skill: "Machine Learning", type: "sent", time: "1 day ago" },
    { id: 4, userName: "James Wilson", userAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop", skill: "Data Science", type: "sent", time: "2 days ago" }
];

const chatSessions = [
    { id: 1, userName: "Sarah Chen", userAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop", skill: "Machine Learning", lastMessage: "Great! See you tomorrow at 3 PM", time: "10 min ago", unread: 2, messages: [{ text: "Hi! I'm interested in learning React from you.", own: false, time: "10:30 AM" }, { text: "Hello Sarah! I'd be happy to help. When are you available?", own: true, time: "10:32 AM" }, { text: "How about tomorrow at 3 PM?", own: false, time: "10:35 AM" }, { text: "Perfect! I'll prepare some materials for you.", own: true, time: "10:36 AM" }, { text: "Great! See you tomorrow at 3 PM", own: false, time: "10:38 AM" }] },
    { id: 2, userName: "Emma Davis", userAvatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop", skill: "Photography", lastMessage: "Thanks for the tips!", time: "1 hour ago", unread: 0, messages: [{ text: "Thanks for the photography session today!", own: false, time: "2:30 PM" }, { text: "You're welcome! You did great with the lighting techniques.", own: true, time: "2:32 PM" }, { text: "Thanks for the tips!", own: false, time: "2:35 PM" }] },
    { id: 3, userName: "James Wilson", userAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop", skill: "Guitar Basics", lastMessage: "Could you share those resources?", time: "Yesterday", unread: 0, messages: [{ text: "Hey! Can you recommend any beginner resources?", own: false, time: "Yesterday" }, { text: "Sure! I'll send you some great YouTube channels.", own: true, time: "Yesterday" }, { text: "Could you share those resources?", own: false, time: "Yesterday" }] }
];

const leaderboardUsers = [
    { name: "Sarah Chen", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop", rating: 4.9, sessions: 32, points: 1680 },
    { name: "Emma Davis", avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop", rating: 4.9, sessions: 28, points: 1420 },
    { name: "Alex Johnson", avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop", rating: 4.8, sessions: 24, points: 1250 },
    { name: "Michael Brown", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop", rating: 4.7, sessions: 19, points: 980 },
    { name: "James Wilson", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop", rating: 4.6, sessions: 15, points: 750 }
];

let currentCategory = 'all';
let currentLevel = 'all';
let currentRequestsTab = 'incoming';
let selectedChatId = null;

document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const page = link.dataset.page;
        navigateTo(page);
    });
});

function navigateTo(page) {
    // 🚨 AUTHENTICATION GUARD 🚨
    // If not logged in and trying to access anything other than 'home', force login!
    if (!isAuthenticated && page !== 'home') {
        triggerLoginFlow();
        return; 
    }

    document.querySelectorAll('.nav-link').forEach(link => { 
        link.classList.remove('active'); 
        if (link.dataset.page === page) { link.classList.add('active'); } 
    });
    
    document.querySelectorAll('.page').forEach(p => { p.classList.remove('active'); });
    document.getElementById(page).classList.add('active');

    if (page === 'explore') { renderSkills(); } 
    else if (page === 'requests') { renderRequests(); } 
    else if (page === 'chat') { renderChatList(); } 
    else if (page === 'dashboard') { renderDashboard(); }
    
    window.location.hash = page;
}
function renderSkills() {
    const filtered = skills.filter(skill => {
        const matchesCategory = currentCategory === 'all' || skill.category === currentCategory;
        const matchesLevel = currentLevel === 'all' || skill.level === currentLevel;
        const searchTerm = document.getElementById('searchInput').value.toLowerCase();
        const matchesSearch = skill.name.toLowerCase().includes(searchTerm) || skill.userName.toLowerCase().includes(searchTerm);
        return matchesCategory && matchesLevel && matchesSearch;
    });

    document.getElementById('resultsCount').textContent = filtered.length;
    const grid = document.getElementById('skillsGrid');
    grid.innerHTML = filtered.map(skill => `
        <div class="skill-card">
            <div class="skill-card-header">
                <div><h3>${skill.name}</h3><div class="skill-category">${skill.category.charAt(0).toUpperCase() + skill.category.slice(1)}</div></div>
                <div class="level-badge level-${skill.level}">${skill.level.charAt(0).toUpperCase() + skill.level.slice(1)}</div>
            </div>
            <div class="skill-user">
                <img src="${skill.userAvatar}" alt="${skill.userName}" class="skill-avatar">
                <div class="skill-user-info">
                    <div class="skill-user-name">${skill.userName}</div>
                    <div class="skill-rating"><svg class="star-icon" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg><span>${skill.rating}</span></div>
                </div>
            </div>
            <button class="skill-card-btn" onclick="requestSession('${skill.name}', '${skill.userName}')">
                Request Session (1 Credit)
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" style="width: 1rem; height: 1rem;"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"/></svg>
            </button>
        </div>
    `).join('');
}

function filterSkills(category) { currentCategory = category; document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active')); event.target.classList.add('active'); renderSkills(); }
function filterLevel(level) { currentLevel = level; document.querySelectorAll('.filter-btn-level').forEach(btn => btn.classList.remove('active')); event.target.classList.add('active'); renderSkills(); }
function searchSkills() { renderSkills(); }
function resetFilters() { currentCategory = 'all'; currentLevel = 'all'; document.getElementById('searchInput').value = ''; document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active')); document.querySelectorAll('.filter-btn-level').forEach(btn => btn.classList.remove('active')); document.querySelector('.filter-btn').classList.add('active'); document.querySelector('.filter-btn-level').classList.add('active'); renderSkills(); }

function switchTab(tab) { currentRequestsTab = tab; document.querySelectorAll('.tab').forEach(t => t.classList.remove('active')); event.target.closest('.tab').classList.add('active'); renderRequests(); }
function acceptRequest(id) { alert('Request accepted!'); renderRequests(); }
function rejectRequest(id) { alert('Request declined.'); renderRequests(); }

function renderChatList() {
    const list = document.getElementById('chatList');
    list.innerHTML = chatSessions.map(chat => `
        <div class="chat-item ${selectedChatId === chat.id ? 'active' : ''}" onclick="selectChat(${chat.id})">
            <div class="chat-item-avatar-wrapper"><img src="${chat.userAvatar}" alt="${chat.userName}" class="chat-item-avatar">${chat.unread > 0 ? `<div class="unread-badge">${chat.unread}</div>` : ''}</div>
            <div class="chat-item-info">
                <div class="chat-item-header"><div class="chat-item-name">${chat.userName}</div><div class="chat-item-time">${chat.time}</div></div>
                <div class="chat-item-skill">${chat.skill}</div><div class="chat-item-message">${chat.lastMessage}</div>
            </div>
        </div>
    `).join('');
}

function selectChat(id) {
    selectedChatId = id; const chat = chatSessions.find(c => c.id === id); renderChatList();
    document.getElementById('chatMain').innerHTML = `
        <div class="chat-header">
            <div class="chat-header-user"><img src="${chat.userAvatar}" alt="${chat.userName}" class="chat-header-avatar"><div><div class="chat-header-name">${chat.userName}</div><div class="chat-header-skill">${chat.skill}</div></div></div>
            <div class="chat-actions"><button class="chat-action-btn"><svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg></button></div>
        </div>
        <div class="chat-messages">${chat.messages.map(msg => `<div class="chat-message ${msg.own ? 'own' : ''}"><div class="message-bubble ${msg.own ? 'own' : 'other'}"><div class="message-text">${msg.text}</div><div class="message-time">${msg.time}</div></div></div>`).join('')}</div>
        <div class="chat-input-area"><div class="chat-input-wrapper"><input type="text" id="chatInput" placeholder="Type your message..." onkeypress="handleChatEnter(event)"><button class="chat-send-btn" onclick="sendMessage()"><svg style="width: 1.25rem; height: 1.25rem;" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"/></svg></button></div></div>
    `;
}

function handleChatEnter(e) { if (e.key === 'Enter') { sendMessage(); } }
function sendMessage() { const input = document.getElementById('chatInput'); if (!input || !input.value.trim()) return; alert('Message sent: ' + input.value); input.value = ''; }

function renderDashboard() { renderLeaderboard(); renderCharts(); }
function renderLeaderboard() {
    const list = document.getElementById('leaderboardList'); const medals = ['🥇', '🥈', '🥉'];
    list.innerHTML = leaderboardUsers.map((user, index) => `
        <div class="leaderboard-item ${user.name === 'Alex Johnson' ? 'current-user' : ''}">
            <div class="rank-number">${index < 3 ? `<span class="rank-medal">${medals[index]}</span>` : `#${index + 1}`}</div>
            <img src="${user.avatar}" alt="${user.name}" class="leaderboard-avatar">
            <div class="leaderboard-user-info">
                <div class="leaderboard-user-name"><h4>${user.name}</h4>${user.name === 'Alex Johnson' ? '<span class="current-user-badge">You</span>' : ''}</div>
                <div class="leaderboard-user-stats"><div class="leaderboard-rating"><svg class="star-icon" fill="currentColor" viewBox="0 0 20 20" style="width: 1rem; height: 1rem; color: #fbbf24;"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg><span>${user.rating}</span></div><span>${user.sessions} sessions</span></div>
            </div>
            <div class="leaderboard-points"><div class="leaderboard-points-value">${user.points}</div><div class="leaderboard-points-label">points</div></div>
        </div>
    `).join('');
}

function renderCharts() {
    const sessionsCtx = document.getElementById('sessionsChart');
    if (sessionsCtx && !sessionsCtx.chart) {
        sessionsCtx.chart = new Chart(sessionsCtx, { type: 'line', data: { labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'], datasets: [{ label: 'Sessions', data: [3, 5, 4, 7, 6, 8], borderColor: '#3b82f6', backgroundColor: 'rgba(59, 130, 246, 0.1)', tension: 0.4, fill: true, borderWidth: 3 }] }, options: { responsive: true, maintainAspectRatio: true, plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true } } } });
    }
    const skillsCtx = document.getElementById('skillsChart');
    if (skillsCtx && !skillsCtx.chart) {
        skillsCtx.chart = new Chart(skillsCtx, { type: 'bar', data: { labels: ['React', 'Python', 'Design', 'ML'], datasets: [{ label: 'Hours', data: [12, 8, 15, 6], backgroundColor: ['rgba(139, 92, 246, 0.8)', 'rgba(99, 102, 241, 0.8)', 'rgba(59, 130, 246, 0.8)', 'rgba(34, 211, 238, 0.8)'], borderRadius: 8 }] }, options: { responsive: true, maintainAspectRatio: true, plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true } } } });
    }
}

const GROQ_API_KEY = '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'; 
const GROQ_MODEL = 'llama-3.1-8b-instant'; 

const systemInstruction = `
    You are the 'SkillExchange AI', an expert tutor and platform guide.
    Your jobs:
    1. Create detailed learning roadmaps for any skill.
    2. Answer doubts and explain concepts simply.
    3. Help navigate the SkillExchange platform.
    
    NAVIGATING: If the user asks to go to a page (e.g., "show me my profile", "take me to dashboard", "find a tutor"), you MUST include one of these exact tags in your response:
    [NAV_HOME], [NAV_EXPLORE], [NAV_REQUESTS], [NAV_CHAT], [NAV_DASHBOARD], [NAV_PROFILE].
    Keep your responses encouraging and concise unless generating a roadmap.
`;

let chatHistory = [
    { role: "system", content: systemInstruction }
]; 

function toggleAI() { 
    document.getElementById('aiChat').classList.toggle('hidden'); 
}

function handleAIEnter(e) { 
    if (e.key === 'Enter') sendAIMessage(); 
}

function formatAIText(text) {
    return text
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
        .replace(/\*(.*?)\*/g, '<em>$1</em>')
        .replace(/\n/g, '<br>');
}

async function sendAIMessage() {
    const input = document.getElementById('aiInput'); 
    const message = input.value.trim();
    if (!message) return;

    const messagesDiv = document.getElementById('aiMessages');

    messagesDiv.innerHTML += `
        <div class="ai-message user">
            <div class="message-bubble user-bubble">${message}</div>
        </div>
    `;
    input.value = '';
    messagesDiv.scrollTop = messagesDiv.scrollHeight;

    const loadingId = 'loading-' + Date.now();
    messagesDiv.innerHTML += `
        <div class="ai-message" id="${loadingId}">
            <div class="message-bubble ai-bubble">Thinking fast... ⚡</div>
        </div>
    `;
    messagesDiv.scrollTop = messagesDiv.scrollHeight;

    chatHistory.push({ role: "user", content: message });

    try {
        const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
            method: 'POST',
            headers: { 
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${GROQ_API_KEY}`
            },
            body: JSON.stringify({
                model: GROQ_MODEL,
                messages: chatHistory,
                temperature: 0.7,
                max_tokens: 1024
            })
        });

        const data = await response.json();
        
        document.getElementById(loadingId).remove();

        if (data.error) throw new Error(data.error.message);

        let aiResponseText = data.choices[0].message.content;

        chatHistory.push({ role: "assistant", content: aiResponseText });

        const navMap = {
            '[NAV_HOME]': 'home',
            '[NAV_EXPLORE]': 'explore',
            '[NAV_REQUESTS]': 'requests',
            '[NAV_CHAT]': 'chat',
            '[NAV_DASHBOARD]': 'dashboard',
            '[NAV_PROFILE]': 'profile'
        };

        for (const [tag, page] of Object.entries(navMap)) {
            if (aiResponseText.includes(tag)) {
                navigateTo(page);
                aiResponseText = aiResponseText.replace(tag, `<em>*Navigating to ${page}...*</em>`);
                break; 
            }
        }

        messagesDiv.innerHTML += `
            <div class="ai-message">
                <div class="message-bubble ai-bubble">${formatAIText(aiResponseText)}</div>
            </div>
        `;
        messagesDiv.scrollTop = messagesDiv.scrollHeight;

    } catch (error) {
        console.error("AI Error:", error);
        document.getElementById(loadingId).remove();
        messagesDiv.innerHTML += `
            <div class="ai-message">
                <div class="message-bubble ai-bubble" style="background:#fca5a5; color:#991b1b;">
                    Oops! Connection error. Check the console or your Groq API key.
                </div>
            </div>
        `;
    }
}

// =========================================================
// NEW 10-STEP WORKFLOW JAVASCRIPT (APPENDED)
// =========================================================

// State for Workflow
let userCredits = 3;
let lockedCredits = 0;

// Update Wallet UI globally
function updateWalletUI() {
    document.getElementById('navAvailCredits').innerHTML = `🟢 ${userCredits} Credits`;
    document.getElementById('navLockCredits').innerHTML = `🔒 ${lockedCredits} Locked`;
}

// Step 1: Onboarding Logic
document.querySelectorAll('.workflow-tag').forEach(tag => {
    tag.addEventListener('click', function() {
        this.classList.toggle('selected');
    });
});



// Step 4: Pre-Book Flow (OVERWRITTEN requestSession function)
function requestSession(skill, user) {
    if(userCredits < 1) {
        alert("Not enough available credits. You must complete a teaching session to earn more.");
        return;
    }
    
    // Lock the credit
    userCredits--;
    lockedCredits++;
    updateWalletUI();
    
    alert(`Request sent to ${user} for ${skill}. \n\n1 Credit has been locked in escrow.`);
}

// Step 5 & 6: Rendering "Upcoming Sessions" in the Requests Tab
// Overwriting the renderRequests to handle the new "upcoming" tab
function renderRequests() {
    const container = document.getElementById('requestsContent');
    
    if(currentRequestsTab === 'upcoming') {
        container.innerHTML = `
            <div class="request-card">
                <div class="request-content" style="align-items:center;">
                    <div class="request-info">
                        <h3 style="margin-bottom:0.5rem;">React Development with Sarah Chen</h3>
                        <p style="color:#f59e0b; font-size:0.85rem;">Starts in: 4 minutes</p>
                    </div>
                    <button class="btn btn-primary" onclick="startVideoSession()">Join Video Session</button>
                </div>
            </div>
            <div class="request-card">
                <div class="request-content" style="align-items:center;">
                    <div class="request-info">
                        <h3 style="margin-bottom:0.5rem;">Guitar Basics with James Wilson</h3>
                        <p style="color:#6b7280; font-size:0.85rem;">Starts tomorrow</p>
                    </div>
                    <button class="btn btn-secondary" disabled>Unlocks 5 mins before start</button>
                </div>
            </div>
        `;
        return;
    }

    const filtered = requests.filter(r => r.type === currentRequestsTab);
    
    if (filtered.length === 0) {
        container.innerHTML = `<div style="text-align: center; padding: 2rem;">No ${currentRequestsTab} requests</div>`;
        return;
    }

    container.innerHTML = filtered.map(req => `
        <div class="request-card">
            <div class="request-content">
                <img src="${req.userAvatar}" alt="${req.userName}" class="request-avatar">
                <div class="request-info">
                    <div class="request-header">
                        <div>
                            <div class="request-name">${req.userName}</div>
                            <div class="request-skill">${currentRequestsTab === 'incoming' ? 'wants to learn' : 'you want to learn'} <strong>${req.skill}</strong></div>
                        </div>
                        <div class="request-time">${req.time}</div>
                    </div>
                    ${currentRequestsTab === 'incoming' ? `
                        <div class="request-actions">
                            <button class="btn-accept" onclick="acceptRequest(${req.id})">Accept</button>
                            <button class="btn-reject" onclick="rejectRequest(${req.id})">Decline</button>
                        </div>
                    ` : `<div class="request-status status-pending">Pending</div>`}
                </div>
            </div>
        </div>
    `).join('');
}

// Step 7: Video Session Logic
function startVideoSession() {
    document.getElementById('appMainContent').style.display = 'none';
    document.getElementById('videoRoom').style.display = 'flex';
}

function endSession() {
    document.getElementById('videoRoom').style.display = 'none';
    document.getElementById('ratingModal').style.display = 'flex';
    
    // Simulate Backend Validation Time
    setTimeout(() => {
        document.getElementById('validationStep').style.display = 'none';
        document.getElementById('ratingStep').style.display = 'block';
    }, 2500);
}

// Step 8 & 9: Validation and Rating
function setRating(val) {
    const stars = document.getElementById('stars').children;
    for(let i=0; i<stars.length; i++) {
        stars[i].classList.toggle('active', i < val);
    }
    document.getElementById('submitRatingBtn').disabled = false;
}

function submitRating() {
    // Release locked credit on successful session
    if(lockedCredits > 0) {
        lockedCredits--;
        userCredits++; // Or logic depending on if teaching/learning
    }
    updateWalletUI();
    
    document.getElementById('ratingModal').style.display = 'none';
    document.getElementById('appMainContent').style.display = 'block';
    
    // Reset Modal
    document.getElementById('validationStep').style.display = 'block';
    document.getElementById('ratingStep').style.display = 'none';
    document.getElementById('submitRatingBtn').disabled = true;
    
    alert("Session Validated! Rating submitted and credits released.");
}

// Initialization
window.addEventListener('DOMContentLoaded', () => {
    // 1. Set the initial page route
    const hash = window.location.hash.slice(1) || 'home';
    
    // 2. FORCE the main website to be visible
    const mainContent = document.getElementById('appMainContent');
    if (mainContent) {
        mainContent.style.display = 'block';
    }

    // 3. FORCE the onboarding modal to be hidden on load
    const onboarding = document.getElementById('onboardingModal');
    if (onboarding) {
        onboarding.style.display = 'none';
        onboarding.classList.remove('active-overlay');
    }
    
    // 4. Run the navigation logic
    navigateTo(hash);
});
// Function to show the login modal
function triggerLoginFlow() {
    document.getElementById('loginModal').style.display = 'flex';
}

// Function to process details and update the UI
// Function to process details and update the UI
// Function to process details and update the UI
function processLogin() {
    const nameInput = document.getElementById('regName').value;
    const emailInput = document.getElementById('regEmail').value;

    if (!nameInput || !emailInput) {
        alert("Please enter all details to continue.");
        return;
    }

    // Update the Profile section name AND email
    document.getElementById('profileBigName').innerText = nameInput;
    document.getElementById('profileEmail').innerText = emailInput; // <-- ADD THIS LINE

    // Close Login Modal and proceed to Onboarding (Step 1)
    document.getElementById('loginModal').style.display = 'none';
    document.getElementById('onboardingModal').classList.add('active-overlay');
    document.getElementById('onboardingModal').style.display = 'flex';
}

// Ensure the Get Started button in Onboarding flows correctly
// Ensure the Get Started button in Onboarding flows correctly
function completeOnboarding() {
    // Get the modal element
    const modal = document.getElementById('onboardingModal');
    
    // Remove the active class and hide it
    modal.classList.remove('active-overlay');
    modal.style.display = 'none';
    
    // ✅ MARK USER AS LOGGED IN ✅
    isAuthenticated = true;

    // 🔓 REVEAL PROTECTED UI ELEMENTS 🔓
    document.getElementById('navLinksAuth').style.display = 'flex';
    document.getElementById('walletAuth').style.display = 'flex';
    document.getElementById('aiAssistant').style.display = 'block';
    
    // Navigate to the explore page to see matches
    navigateTo('explore');
    
    // Show success message
    alert("Welcome aboard! Profile saved. Now showing curated matches.");
}
