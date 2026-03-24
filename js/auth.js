import { auth, db, googleProvider } from './firebase.js';
import { 
    createUserWithEmailAndPassword, 
    signInWithEmailAndPassword, 
    signInWithPopup 
} from "https://www.gstatic.com/firebasejs/10.8.1/firebase-auth.js";
import { doc, setDoc, getDoc } from "https://www.gstatic.com/firebasejs/10.8.1/firebase-firestore.js";

// Utility Function for Toast
export function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.className = `toast show ${type}`;
    setTimeout(() => {
        toast.className = 'toast hidden';
    }, 3000);
}

// Signup handler
const signupForm = document.getElementById('signup-form');
if (signupForm) {
    signupForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const btn = document.getElementById('signup-btn');
        if (btn) btn.classList.add('loading');
        
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;

        try {
            const userCredential = await createUserWithEmailAndPassword(auth, email, password);
            const user = userCredential.user;
            
            // Save user profile in Firestore
            await setDoc(doc(db, "users", user.uid), {
                name: name,
                email: email,
                createdAt: new Date().toISOString()
            });

            showToast('Account created successfully!', 'success');
            setTimeout(() => window.location.href = 'dashboard.html', 1500);
        } catch (error) {
            showToast(error.message, 'error');
        } finally {
            if (btn) btn.classList.remove('loading');
        }
    });
}

// Login handler
const loginForm = document.getElementById('login-form');
if (loginForm) {
    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const btn = document.getElementById('login-btn');
        if (btn) btn.classList.add('loading');
        
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;

        try {
            await signInWithEmailAndPassword(auth, email, password);
            showToast('Logged in successfully!', 'success');
            setTimeout(() => window.location.href = 'dashboard.html', 1500);
        } catch (error) {
            showToast(error.message, 'error');
        } finally {
            if (btn) btn.classList.remove('loading');
        }
    });
}

// Google Sign In
const googleLoginBtn = document.getElementById('google-login-btn');
const googleSignupBtn = document.getElementById('google-signup-btn');

[googleLoginBtn, googleSignupBtn].forEach(btn => {
    if (btn) {
        btn.addEventListener('click', async (e) => {
            e.preventDefault();
            btn.classList.add('loading');
            try {
                const result = await signInWithPopup(auth, googleProvider);
                const user = result.user;
                
                // Check if user exists in Firestore, if not create record
                const userDocRef = doc(db, "users", user.uid);
                const userDoc = await getDoc(userDocRef);
                
                if (!userDoc.exists()) {
                    await setDoc(userDocRef, {
                        name: user.displayName || 'Google User',
                        email: user.email,
                        createdAt: new Date().toISOString()
                    });
                }
                
                showToast('Logged in with Google!', 'success');
                setTimeout(() => window.location.href = 'dashboard.html', 1500);
            } catch (error) {
                showToast(error.message, 'error');
            } finally {
                btn.classList.remove('loading');
            }
        });
    }
});
