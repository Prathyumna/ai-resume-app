import { auth, db } from './firebase.js';
import { onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.8.1/firebase-auth.js";
import { doc, getDoc } from "https://www.gstatic.com/firebasejs/10.8.1/firebase-firestore.js";

function toast(message, type = 'success') {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = message;
    el.className = `toast show ${type}`;
    setTimeout(() => {
        el.className = 'toast hidden';
    }, 3000);
}

// Auth State Observer
onAuthStateChanged(auth, async (user) => {
    if (!user) {
        window.location.href = 'login.html';
    } else {
        // Load user data
        const userDoc = await getDoc(doc(db, "users", user.uid));
        if (userDoc.exists()) {
            const data = userDoc.data();
            document.getElementById('user-greeting').textContent = `Welcome, ${data.name || 'User'}`;
            document.getElementById('profile-name').value = data.name || 'N/A';
            document.getElementById('profile-email').value = data.email || 'N/A';
            if (data.createdAt) {
                document.getElementById('profile-date').textContent = new Date(data.createdAt).toLocaleDateString();
            }
        } else {
            document.getElementById('profile-email').value = user.email;
        }
    }
});

// Logout
document.getElementById('logout-btn').addEventListener('click', async () => {
    try {
        await signOut(auth);
    } catch (error) {
        console.error("Logout Error:", error);
    }
});

// Theme Toggle
const themeToggle = document.getElementById('theme-toggle');
if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', newTheme);
        themeToggle.textContent = newTheme === 'dark' ? '☀️' : '🌙';
        localStorage.setItem('theme', newTheme);
    });
    // Init theme
    if (localStorage.getItem('theme') === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
        themeToggle.textContent = '☀️';
    }
}

// Sidebar Navigation
const navBtns = document.querySelectorAll('.nav-btn[data-target]');
const views = document.querySelectorAll('.view-section');

navBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class
        navBtns.forEach(b => b.classList.remove('active'));
        views.forEach(v => v.classList.remove('active'));
        
        // Add active class
        btn.classList.add('active');
        const targetId = btn.getAttribute('data-target');
        const targetView = document.getElementById(targetId);
        if (targetView) targetView.classList.add('active');

        // Render full preview if we just switched to view-preview
        if (targetId === 'view-preview') {
            window.dispatchEvent(new Event('render-full-preview'));
        }
    });
});

// Settings API Key logic
const btnSaveApiKey = document.getElementById('btn-save-api-key');
const apiKeyInput = document.getElementById('gemini-api-key');
if (btnSaveApiKey && apiKeyInput) {
    apiKeyInput.value = localStorage.getItem('geminiApiKey') || '';
    btnSaveApiKey.addEventListener('click', () => {
        localStorage.setItem('geminiApiKey', apiKeyInput.value.trim());
        const status = document.getElementById('api-key-status');
        status.style.display = 'block';
        setTimeout(() => status.style.display = 'none', 3000);
    });
}
