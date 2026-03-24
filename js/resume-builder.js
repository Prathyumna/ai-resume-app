import { auth, db } from './firebase.js';
import { doc, setDoc, getDoc } from "https://www.gstatic.com/firebasejs/10.8.1/firebase-firestore.js";
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.8.1/firebase-auth.js";
import { templates } from './templates.js';

let currentUser = null;
let currentTemplate = 'modern';
let resumeData = {};

const inputs = [
    'name', 'email', 'phone', 'location', 'linkedin', 'portfolio', 
    'summary', 'edu-degree', 'edu-college', 'edu-department', 'edu-year', 'experience', 'skills', 'projects', 'certifications'
];

// Initialize
onAuthStateChanged(auth, async (user) => {
    if (user) {
        currentUser = user;
        await loadResumeData();
        renderPreview();
    }
});

function getFormData() {
    const data = {};
    inputs.forEach(id => {
        const el = document.getElementById(`res-${id}`);
        data[id] = el ? el.value : '';
    });
    return data;
}

function renderPreview() {
    const data = getFormData();
    resumeData = data;
    
    // Safety check to ensure template exists
    const templateFn = templates[currentTemplate] || templates['modern'];
    const html = templateFn(data);

    // Render to small preview
    const previewContainer = document.getElementById('live-preview-container');
    if (previewContainer) {
        previewContainer.innerHTML = html;
        previewContainer.style.background = currentTemplate === 'minimal' ? '#fcfcfc' : 'white';
    }

    // Auto save whenever preview updates
    debounceSave();
}

// Add input event listeners
inputs.forEach(id => {
    const el = document.getElementById(`res-${id}`);
    if (el) {
        el.addEventListener('input', renderPreview);
    }
});

// Full Preview Event
window.addEventListener('render-full-preview', () => {
    const data = getFormData();
    const templateFn = templates[currentTemplate] || templates['modern'];
    const html = templateFn(data);
    const fullContainer = document.getElementById('full-preview-container');
    if (fullContainer) {
        fullContainer.innerHTML = html;
    }
});

// Template Selection Logic
const templateCards = document.querySelectorAll('.template-card');
templateCards.forEach(card => {
    card.addEventListener('click', () => {
        templateCards.forEach(c => c.classList.remove('selected'));
        card.classList.add('selected');
        currentTemplate = card.dataset.template;
        renderPreview();
        
        // Ensure auto-save captures template change
        debounceSave();
    });
});

// Save to Firestore with Debounce
let saveTimeout;
function debounceSave() {
    clearTimeout(saveTimeout);
    saveTimeout = setTimeout(async () => {
        if (!currentUser) return;
        try {
            await setDoc(doc(db, "resumes", currentUser.uid), {
                data: resumeData,
                template: currentTemplate,
                lastUpdated: new Date().toISOString()
            }, { merge: true });
        } catch (error) {
            console.error("Auto-save failed:", error);
        }
    }, 1500); // Wait 1.5s after last typing before save
}

// Load from Firestore
async function loadResumeData() {
    try {
        const docSnap = await getDoc(doc(db, "resumes", currentUser.uid));
        if (docSnap.exists()) {
            const data = docSnap.data();
            resumeData = data.data || {};
            currentTemplate = data.template || 'modern';
            
            // Populate form
            inputs.forEach(id => {
                const el = document.getElementById(`res-${id}`);
                if (el && resumeData[id]) {
                    el.value = resumeData[id];
                }
            });

            // Update template UI
            templateCards.forEach(c => c.classList.remove('selected'));
            const activeCard = document.querySelector(`.template-card[data-template="${currentTemplate}"]`);
            if (activeCard) activeCard.classList.add('selected');
        }
    } catch (error) {
        console.error("Error loading resume data:", error);
    }
}

// PDF Download Logic
const btnDownloadPdf = document.getElementById('btn-download-pdf');
if(btnDownloadPdf) {
    btnDownloadPdf.addEventListener('click', () => {
        // Render latest first
        const data = getFormData();
        const templateFn = templates[currentTemplate] || templates['modern'];
        const html = templateFn(data);
        const fullContainer = document.getElementById('full-preview-container');
        fullContainer.innerHTML = html;

        const element = document.getElementById('full-preview-export-wrapper');
        const originalShadow = element.style.boxShadow;
        element.style.boxShadow = 'none';

        const opt = {
            margin:       0,
            filename:     `Resume_${resumeData.name || 'document'}.pdf`,
            image:        { type: 'jpeg', quality: 0.98 },
            html2canvas:  { scale: 2, useCORS: true, scrollY: 0 },
            jsPDF:        { unit: 'mm', format: 'a4', orientation: 'portrait' }
        };

        html2pdf().set(opt).from(element).save().then(() => {
            element.style.boxShadow = originalShadow;
        });
    });
}

// Expose renderPreview to window for AI text override injections
window.updateResumeField = function(fieldId, value) {
    const el = document.getElementById(`res-${fieldId}`);
    if (el) {
        el.value = value;
        renderPreview();
    }
};
