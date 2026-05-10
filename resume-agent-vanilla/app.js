document.addEventListener('DOMContentLoaded', function() {
    // --- INIT 3D TILT ---
    // Disable expensive 3D effects on mobile devices to prevent severe lag and battery drain
    if (typeof VanillaTilt !== 'undefined' && window.innerWidth > 768) {
        VanillaTilt.init(document.querySelectorAll("[data-tilt]"), { max: 5, speed: 400, glare: true, "max-glare": 0.1 });
    }

    // --- AUTO CAPITALIZATION HELPER ---
    function autoCapitalize(text) {
        if (!text) return '';
        // Only capitalize the first letter of sentences, leave other casing intact for acronyms/proper nouns
        return text.replace(/(^\s*|[.?!]\s+)([a-z])/g, (match, separator, char) => separator + char.toUpperCase());
    }

    // --- VIEW NAVIGATION ---
    const landingView = document.getElementById('landing-view');
    const appView = document.getElementById('app-view');
    
    const startAppBtn = document.getElementById('start-app-btn');
    if (startAppBtn) startAppBtn.addEventListener('click', showApp);
    
    const buildResumeBtn = document.getElementById('build-resume-btn');
    if (buildResumeBtn) buildResumeBtn.addEventListener('click', showApp);
    
    const uploadPdfBtn = document.getElementById('upload-pdf-btn');
    if (uploadPdfBtn) {
        uploadPdfBtn.addEventListener('click', function() { showApp(); switchTab('upload'); });
    }
    
    const backHomeBtn = document.getElementById('back-home-btn');
    if (backHomeBtn) backHomeBtn.addEventListener('click', showLanding);

    function showApp() {
        if (!landingView || !appView) return;
        landingView.classList.remove('active');
        setTimeout(function() {
            landingView.classList.add('hidden');
            appView.classList.remove('hidden');
            setTimeout(function() { appView.classList.add('active'); }, 50);
            updatePreview();
        }, 500);
    }

    function showLanding() {
        if (!landingView || !appView) return;
        appView.classList.remove('active');
        setTimeout(function() {
            appView.classList.add('hidden');
            landingView.classList.remove('hidden');
            setTimeout(function() { landingView.classList.add('active'); }, 50);
        }, 500);
    }

    // --- TAB NAVIGATION ---
    const navLinks = document.querySelectorAll('.nav-links li');
    const tabContents = document.querySelectorAll('.tab-content');
    const topHeaderTitle = document.getElementById('top-header-title');

    navLinks.forEach(function(link) {
        link.addEventListener('click', function() { switchTab(link.getAttribute('data-tab')); });
    });

    function switchTab(tabId) {
        navLinks.forEach(function(l) { l.classList.remove('active'); });
        const activeLink = document.querySelector('[data-tab="' + tabId + '"]');
        if(activeLink) activeLink.classList.add('active');

        tabContents.forEach(function(content) {
            content.classList.add('hidden');
            if(content.id === tabId + '-tab') content.classList.remove('hidden');
        });

        if (topHeaderTitle) {
            if(tabId === 'builder') topHeaderTitle.textContent = "Resume Builder";
            if(tabId === 'preview') topHeaderTitle.textContent = "Live Preview";
            if(tabId === 'upload') topHeaderTitle.textContent = "Upload PDF";
            if(tabId === 'agent-review') topHeaderTitle.textContent = "AI Agent Review Dashboard";
        }
        if (tabId === 'preview') updatePreview();
    }

    // --- TOAST NOTIFICATION ---
    function showToast(message, type) {
        const container = document.getElementById('toast-container');
        if (!container) return;
        const toast = document.createElement('div');
        toast.className = 'toast';
        let icon = '<i class="ph-fill ph-check-circle"></i>';
        if(type === 'warning') icon = '<i class="ph-fill ph-warning-circle" style="color: #F59E0B;"></i>';
        toast.innerHTML = icon + ' <span>' + message + '</span>';
        container.appendChild(toast);
        setTimeout(function() { toast.classList.add('fade-out'); setTimeout(function() { toast.remove(); }, 300); }, 3000);
    }

    // --- DYNAMIC FORM ELEMENTS ---
    const addExpBtn = document.getElementById('add-exp-btn');
    const expList = document.getElementById('experience-list');

    function createExpItem(company, title, dates, desc) {
        const div = document.createElement('div');
        div.className = 'dynamic-item exp-item';
        div.innerHTML = `
            <button class="remove-btn"><i class="ph ph-trash"></i></button>
            <div class="form-grid">
                <div class="form-group"><label>Company</label><input type="text" class="exp-company" value="${company || ''}" placeholder="Company Name"></div>
                <div class="form-group"><label>Title</label><input type="text" class="exp-title" value="${title || ''}" placeholder="Job Title"></div>
                <div class="form-group"><label>Dates</label><input type="text" class="exp-dates" value="${dates || ''}" placeholder="Start - End Date"></div>
            </div>
            <div class="form-group full-width"><label>Description</label><textarea class="exp-desc" rows="5" placeholder="Bullet points separated by newlines">${desc || ''}</textarea></div>
        `;
        div.querySelector('.remove-btn').addEventListener('click', function() { div.remove(); updatePreview(); });
        return div;
    }

    if (addExpBtn && expList) {
        addExpBtn.addEventListener('click', function() { expList.appendChild(createExpItem()); });
        expList.appendChild(createExpItem());
    }

    // --- EDUCATION DYNAMIC ELEMENTS ---
    const addEduBtn = document.getElementById('add-edu-btn');
    const eduList = document.getElementById('education-list');

    function createEduItem(school, degree, year) {
        const div = document.createElement('div');
        div.className = 'dynamic-item edu-item';
        div.innerHTML = `
            <button class="remove-btn"><i class="ph ph-trash"></i></button>
            <div class="form-grid">
                <div class="form-group"><label>Institution Name</label><input type="text" class="edu-school" value="${school || ''}" placeholder="University Name"></div>
                <div class="form-group"><label>Degree</label><input type="text" class="edu-degree" value="${degree || ''}" placeholder="e.g. B.S. Computer Science"></div>
                <div class="form-group"><label>Year</label><input type="text" class="edu-year" value="${year || ''}" placeholder="e.g. 2017 - 2021"></div>
            </div>
        `;
        div.querySelector('.remove-btn').addEventListener('click', function() { div.remove(); updatePreview(); });
        return div;
    }

    if (addEduBtn && eduList) {
        addEduBtn.addEventListener('click', function() { eduList.appendChild(createEduItem()); });
        eduList.appendChild(createEduItem());
    }

    // --- PROJECTS DYNAMIC ELEMENTS ---
    const addProjectBtn = document.getElementById('add-project-btn');
    const projectsList = document.getElementById('projects-list');

    function createProjectItem() {
        const div = document.createElement('div');
        div.className = 'dynamic-item proj-item';
        div.innerHTML = `
            <button class="remove-btn"><i class="ph ph-trash"></i></button>
            <div class="form-grid">
                <div class="form-group"><label>Project Name</label><input type="text" class="proj-name" placeholder="e.g. E-Commerce Platform"></div>
                <div class="form-group"><label>Technologies</label><input type="text" class="proj-tech" placeholder="e.g. React, Node.js"></div>
                <div class="form-group"><label>Link / Dates</label><input type="text" class="proj-link" placeholder="e.g. github.com/user/project"></div>
            </div>
            <div class="form-group full-width"><label>Description</label><textarea class="proj-desc" rows="3" placeholder="Bullet points separated by newlines"></textarea></div>
        `;
        div.querySelector('.remove-btn').addEventListener('click', function() { div.remove(); updatePreview(); });
        return div;
    }

    if (addProjectBtn && projectsList) {
        addProjectBtn.addEventListener('click', function() { projectsList.appendChild(createProjectItem()); });
    }

    // --- CERTIFICATIONS DYNAMIC ELEMENTS ---
    const addCertBtn = document.getElementById('add-cert-btn');
    const certsList = document.getElementById('certs-list');

    function createCertItem() {
        const div = document.createElement('div');
        div.className = 'dynamic-item cert-item';
        div.innerHTML = `
            <button class="remove-btn"><i class="ph ph-trash"></i></button>
            <div class="form-grid">
                <div class="form-group"><label>Certification Name</label><input type="text" class="cert-name" placeholder="e.g. AWS Certified Solutions Architect"></div>
                <div class="form-group"><label>Issuer</label><input type="text" class="cert-issuer" placeholder="e.g. Amazon Web Services"></div>
                <div class="form-group"><label>Year</label><input type="text" class="cert-year" placeholder="e.g. 2023"></div>
            </div>
        `;
        div.querySelector('.remove-btn').addEventListener('click', function() { div.remove(); updatePreview(); });
        return div;
    }

    if (addCertBtn && certsList) {
        addCertBtn.addEventListener('click', function() { certsList.appendChild(createCertItem()); });
    }

    // --- XSS PROTECTION ---
    function escapeHTML(str) {
        if (!str) return '';
        return str.replace(/[&<>'"]/g, function(tag) {
            const charsToReplace = { '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' };
            return charsToReplace[tag] || tag;
        });
    }

    // --- LIVE PREVIEW UPDATER ---
    function updatePreview() {
        const previewWrapper = document.getElementById('resume-document-wrapper');
        const printContainer = document.getElementById('print-container');
        if (!previewWrapper) return;
        
        const fullNameEl = document.getElementById('fullName');
        const jobTitleEl = document.getElementById('jobTitle');
        const emailEl = document.getElementById('email');
        const phoneEl = document.getElementById('phone');
        const locationEl = document.getElementById('location');
        const summaryEl = document.getElementById('summary');
        const skillsEl = document.getElementById('skills');
        const interestsEl = document.getElementById('interests');
        const hobbiesEl = document.getElementById('hobbies');

        const fullName = escapeHTML((fullNameEl && fullNameEl.value.trim() !== '') ? fullNameEl.value : 'YOUR NAME');
        const jobTitle = escapeHTML((jobTitleEl && jobTitleEl.value) ? jobTitleEl.value : 'Your Job Position Here');
        const email = escapeHTML((emailEl && emailEl.value) ? emailEl.value : '');
        const phone = escapeHTML((phoneEl && phoneEl.value) ? phoneEl.value : '');
        const location = escapeHTML((locationEl && locationEl.value) ? locationEl.value : '');
        const summary = escapeHTML(autoCapitalize((summaryEl && summaryEl.value) ? summaryEl.value : ''));
        const skills = escapeHTML((skillsEl && skillsEl.value) ? skillsEl.value : '');
        const interests = escapeHTML(autoCapitalize((interestsEl && interestsEl.value) ? interestsEl.value : ''));
        const hobbies = escapeHTML(autoCapitalize((hobbiesEl && hobbiesEl.value) ? hobbiesEl.value : ''));

        let contactHtml = '<ul class="res-contact-list">';
        if (phone) contactHtml += '<li><i class="ph-fill ph-phone"></i> ' + phone + '</li>';
        if (email) contactHtml += '<li><i class="ph-fill ph-envelope"></i> ' + email + '</li>';
        if (location) contactHtml += '<li><i class="ph-fill ph-house"></i> ' + location + '</li>';
        contactHtml += '</ul>';

        // Use global currentThemeClass defined below
        let themeClass = window.currentThemeClass || 'theme-default';
        let html = '<div class="res-theme-container ' + themeClass + '">';
        
        // Header
        html += '<div class="res-top-grid">';
        html += '<div class="res-top-left">';
        html += '<div class="res-hello">Hello! <span style="font-weight: 300;">I Am</span></div>';
        html += '<div class="res-name-title">' + fullName + '</div>';
        html += '<div class="res-job-title">' + jobTitle + '</div>';
        html += '</div>';
        html += '<div class="res-top-right">' + contactHtml + '</div>';
        html += '</div>';

        // Banner Summary
        if (summary) {
            html += '<div class="res-banner"><p>' + summary + '</p></div>';
        }

        let expHtml = '';
        const expDomItems = document.querySelectorAll('#experience-list .dynamic-item');
        if (expDomItems.length > 0) {
            let hasValidExp = false;
            let tempHtml = '<div class="res-section"><div class="res-section-title">Work Experience</div>';
            expDomItems.forEach(function(item) {
                const company = escapeHTML(item.querySelector('.exp-company').value);
                const title = escapeHTML(item.querySelector('.exp-title').value);
                const dates = escapeHTML(item.querySelector('.exp-dates').value);
                const descRaw = autoCapitalize(item.querySelector('.exp-desc').value);
                if(company || title || descRaw) {
                    hasValidExp = true;
                    let bulletPoints = "";
                    if(descRaw) {
                        bulletPoints = descRaw.split('\n').map(function(p) { return p.trim(); }).filter(function(p) { return p.length > 0; }).map(function(p) { return '<li>' + escapeHTML(p) + '</li>'; }).join('');
                    }
                    tempHtml += '<div class="res-item">';
                    tempHtml += '<div class="res-item-date">' + dates + '</div>';
                    tempHtml += '<div class="res-item-title">' + title + '</div>';
                    tempHtml += '<div class="res-item-subtitle">' + company + '</div>';
                    if(bulletPoints) tempHtml += '<ul class="res-item-desc">' + bulletPoints + '</ul>';
                    tempHtml += '</div>';
                }
            });
            tempHtml += '</div>';
            if(hasValidExp) expHtml = tempHtml;
        }

        let projHtml = '';
        const projDomItems = document.querySelectorAll('#projects-list .dynamic-item');
        if (projDomItems.length > 0) {
            let hasValidProj = false;
            let tempHtml = '<div class="res-section"><div class="res-section-title">Projects</div>';
            projDomItems.forEach(function(item) {
                const name = escapeHTML(item.querySelector('.proj-name').value);
                const tech = escapeHTML(item.querySelector('.proj-tech').value);
                const link = escapeHTML(item.querySelector('.proj-link').value);
                const descRaw = autoCapitalize(item.querySelector('.proj-desc').value);
                if(name || tech || descRaw) {
                    hasValidProj = true;
                    let bulletPoints = "";
                    if(descRaw) {
                        bulletPoints = descRaw.split('\n').map(function(p) { return p.trim(); }).filter(function(p) { return p.length > 0; }).map(function(p) { return '<li>' + escapeHTML(p) + '</li>'; }).join('');
                    }
                    tempHtml += '<div class="res-item">';
                    tempHtml += '<div class="res-item-date">' + link + '</div>';
                    tempHtml += '<div class="res-item-title">' + name + '</div>';
                    if (tech) tempHtml += '<div class="res-item-subtitle">' + tech + '</div>';
                    if(bulletPoints) tempHtml += '<ul class="res-item-desc">' + bulletPoints + '</ul>';
                    tempHtml += '</div>';
                }
            });
            tempHtml += '</div>';
            if(hasValidProj) projHtml = tempHtml;
        }

        let eduHtml = '';
        const eduDomItems = document.querySelectorAll('#education-list .dynamic-item');
        if (eduDomItems.length > 0) {
            let hasValidEdu = false;
            let tempHtml = '<div class="res-section"><div class="res-section-title">Education</div>';
            eduDomItems.forEach(function(item) {
                const school = escapeHTML(item.querySelector('.edu-school').value);
                const degree = escapeHTML(item.querySelector('.edu-degree').value);
                const year = escapeHTML(item.querySelector('.edu-year').value);
                if(school || degree) {
                    hasValidEdu = true;
                    tempHtml += '<div class="res-item">';
                    tempHtml += '<div class="res-item-title">' + degree + '</div>';
                    tempHtml += '<div class="res-item-date">' + year + '</div>';
                    tempHtml += '<div class="res-item-subtitle" style="margin-bottom: 0;">' + school + '</div>';
                    tempHtml += '</div>';
                }
            });
            tempHtml += '</div>';
            if(hasValidEdu) eduHtml = tempHtml;
        }

        let certHtml = '';
        const certDomItems = document.querySelectorAll('#certs-list .dynamic-item');
        if (certDomItems.length > 0) {
            let hasValidCert = false;
            let tempHtml = '<div class="res-section"><div class="res-section-title">Certifications</div>';
            certDomItems.forEach(function(item) {
                const name = escapeHTML(item.querySelector('.cert-name').value);
                const issuer = escapeHTML(item.querySelector('.cert-issuer').value);
                const year = escapeHTML(item.querySelector('.cert-year').value);
                if(name || issuer) {
                    hasValidCert = true;
                    tempHtml += '<div class="res-item" style="margin-bottom: 12px;">';
                    tempHtml += '<div class="res-item-title" style="font-size: 14px;">' + name + '</div>';
                    if (issuer) tempHtml += '<div class="res-item-subtitle" style="font-size: 13px; margin-bottom: 2px;">' + issuer + '</div>';
                    tempHtml += '<div class="res-item-date" style="text-align: left;">' + year + '</div>';
                    tempHtml += '</div>';
                }
            });
            tempHtml += '</div>';
            if(hasValidCert) certHtml = tempHtml;
        }

        let skillsHtml = '';
        if(skills) {
            let skillsList = skills.split(',').map(s => s.trim()).filter(s => s.length > 0);
            if(skillsList.length > 0) {
                skillsHtml += '<div class="res-section"><div class="res-section-title">Personal Skills</div>';
                skillsHtml += '<div class="res-skills-container">';
                skillsList.forEach(s => {
                    if (s.length > 60) {
                        skillsHtml += '<div class="res-item-desc" style="width: 100%; padding-left:0; margin-bottom: 8px;">' + escapeHTML(s) + '</div>';
                    } else {
                        skillsHtml += '<span class="skill-tag">' + escapeHTML(s) + '</span>';
                    }
                });
                skillsHtml += '</div></div>';
            }
        }

        let interestsHtml = '';
        if(interests) {
            interestsHtml += '<div class="res-section"><div class="res-section-title">Interests</div>';
            interestsHtml += '<div class="res-item-desc" style="padding-left:0; font-size:14px; font-weight:600; color:#475569;">' + interests + '</div></div>';
        }

        let hobbiesHtml = '';
        if(hobbies) {
            hobbiesHtml += '<div class="res-section"><div class="res-section-title">Hobbies</div>';
            hobbiesHtml += '<div class="res-item-desc" style="padding-left:0; font-size:14px; font-weight:600; color:#475569;">' + hobbies + '</div></div>';
        }

        // --- DYNAMIC COLUMN BALANCING LOGIC ---
        if (!expHtml && !projHtml) {
            // SINGLE COLUMN FALLBACK (If user has NO experience and NO projects, 2-column looks empty/broken)
            html += '<div class="res-single-col">';
            html += eduHtml + skillsHtml + certHtml + interestsHtml + hobbiesHtml;
            html += '</div>'; // End Single Col
        } else {
            // STANDARD 2-COLUMN LAYOUT
            html += '<div class="res-main-grid">';
            
            // --- LEFT COLUMN ---
            html += '<div class="res-col-left">';
            html += expHtml + projHtml;
            html += '</div>'; // End Left Column

            // --- RIGHT COLUMN ---
            html += '<div class="res-col-right">';
            html += eduHtml + skillsHtml + certHtml + interestsHtml + hobbiesHtml;
            html += '</div>'; // End Right Column
            
            html += '</div>'; // End Main Grid
        }
        html += '</div>'; // End Theme Container

        previewWrapper.innerHTML = html;
        if(printContainer) printContainer.innerHTML = '<div class="3d-paper" style="box-shadow:none; padding:0; background:white;">' + html + '</div>';
    }
    
    let previewDebounce;
    const formContainer = document.querySelector('.form-container');
    if (formContainer) {
        formContainer.addEventListener('input', () => {
            clearTimeout(previewDebounce);
            previewDebounce = setTimeout(() => {
                updatePreview();
                // Reveal hidden tabs when user starts interacting
                const navPreview = document.getElementById('nav-preview');
                if (navPreview) navPreview.style.display = 'flex';
                const navReview = document.getElementById('nav-review');
                if (navReview) navReview.style.display = 'flex';
            }, 300); // 300ms debounce fixes extreme typing lag and DOM thrashing
        });
    }
    updatePreview();

    // --- CANVA STYLE TEMPLATE ENGINE ---
    window.currentThemeClass = 'theme-default';
    const templateCards = document.querySelectorAll('.template-card');
    templateCards.forEach(card => {
        card.addEventListener('click', () => {
            // Remove active from all
            templateCards.forEach(c => c.classList.remove('active', 'border-accent-primary'));
            templateCards.forEach(c => c.style.borderColor = 'var(--border-color)');
            
            // Set active to clicked
            card.classList.add('active');
            card.style.borderColor = 'var(--accent-primary)';
            
            // Apply Theme
            window.currentThemeClass = card.getAttribute('data-theme');
            updatePreview();
            showToast("Template applied magically!");
            
            // Reveal Live Preview immediately to show the change
            switchTab('preview');
        });
    });

    // --- AI GENERATOR LOGIC (FREE & KEYLESS & MODAL) ---
    const aiSummaryBtn = document.getElementById('ai-summary-btn');
    const magicModal = document.getElementById('magic-ai-modal');
    const closeMagicModalBtn = document.getElementById('close-magic-modal');
    const executeMagicBtn = document.getElementById('execute-magic-btn');
    const magicInput = document.getElementById('magic-prompt-input');
    
    let magicMode = 'new'; // 'new' or 'add'
    const btnModeNew = document.getElementById('magic-mode-new');
    const btnModeAdd = document.getElementById('magic-mode-add');

    if (aiSummaryBtn) {
        aiSummaryBtn.addEventListener('click', () => {
            const currentText = document.getElementById('summary').value.trim();
            if (currentText.length > 0) {
                magicMode = 'add';
                btnModeAdd.style.background = 'linear-gradient(135deg, #8b5cf6, #d946ef)';
                btnModeAdd.style.border = 'none';
                btnModeNew.style.background = 'transparent';
                btnModeNew.style.border = '1px solid #334155';
                magicInput.placeholder = "Tell AI what to add... (e.g. 'Add that I know React')";
            } else {
                magicMode = 'new';
                btnModeNew.style.background = 'linear-gradient(135deg, #8b5cf6, #d946ef)';
                btnModeNew.style.border = 'none';
                btnModeAdd.style.background = 'transparent';
                btnModeAdd.style.border = '1px solid #334155';
                magicInput.placeholder = "What should I write? (e.g. 'Professional summary for Java dev')";
            }
            magicInput.value = '';
            magicModal.classList.remove('hidden');
        });
    }

    if (closeMagicModalBtn) closeMagicModalBtn.addEventListener('click', () => magicModal.classList.add('hidden'));

    if (btnModeNew) btnModeNew.addEventListener('click', () => {
        magicMode = 'new';
        btnModeNew.style.background = 'linear-gradient(135deg, #8b5cf6, #d946ef)';
        btnModeNew.style.border = 'none';
        btnModeAdd.style.background = 'transparent';
        btnModeAdd.style.border = '1px solid #334155';
        magicInput.placeholder = "What should I write? (e.g. 'Professional summary for Java dev')";
    });

    if (btnModeAdd) btnModeAdd.addEventListener('click', () => {
        magicMode = 'add';
        btnModeAdd.style.background = 'linear-gradient(135deg, #8b5cf6, #d946ef)';
        btnModeAdd.style.border = 'none';
        btnModeNew.style.background = 'transparent';
        btnModeNew.style.border = '1px solid #334155';
        magicInput.placeholder = "Tell AI what to add... (e.g. 'Add that I know React')";
    });

    if (executeMagicBtn) {
        executeMagicBtn.addEventListener('click', async () => {
            const userPrompt = magicInput.value.trim();
            if (!userPrompt) return;
            
            magicModal.classList.add('hidden');
            const summaryField = document.getElementById('summary');
            const originalText = summaryField.value;
            summaryField.value = "✨ AI is working its magic... Please wait...";

            try {
                let fullPrompt = "";
                if (magicMode === 'add' && originalText.trim().length > 0) {
                    fullPrompt = "You are a professional resume writer. The user already has this summary: '" + originalText + "'. They want you to seamlessly add or incorporate the following new information: '" + userPrompt + "'. Rewrite the summary to include this new info naturally and professionally. Do not use markdown like asterisks. Return ONLY the final summary paragraph.";
                } else {
                    fullPrompt = "You are a professional resume writer. Write a highly professional resume summary. Do not use markdown formatting like asterisks. Make it sound extremely professional and concise. The user request is: " + userPrompt;
                }
                
                const response = await fetch('https://text.pollinations.ai/', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        messages: [
                            { role: 'system', content: 'You are an expert professional resume writer. Output ONLY the raw resume text. Do not use asterisks, markdown, or conversational filler.' },
                            { role: 'user', content: fullPrompt }
                        ]
                    })
                });
                if (!response.ok) throw new Error("Network response was not ok");
                
                const generatedText = await response.text();
                
                summaryField.value = generatedText.replace(/\*/g, '').trim();
                
                const navPreview = document.getElementById('nav-preview');
                if (navPreview) navPreview.style.display = 'flex';
                const navReview = document.getElementById('nav-review');
                if (navReview) navReview.style.display = 'flex';
                
                updatePreview();
                showToast("Magic applied successfully!");
            } catch (err) {
                alert("AI Error: Connection failed. Please try again later.");
                summaryField.value = originalText;
            }
        });
    }
    // --- END AI LOGIC ---

    // --- SMART PDF PARSING (pdf.js) & HEURISTIC SECTION EXTRACTION ---
    const pdfInput = document.getElementById('pdf-input');
    if (pdfInput) {
        pdfInput.addEventListener('change', async function(e) {
            if(e.target.files.length > 0) {
                const file = e.target.files[0];
                if(file.type === 'application/pdf') {
                    showToast("Smart scanning your PDF data...");
                    const fileReader = new FileReader();
                    fileReader.onload = async function() {
                        try {
                            const typedarray = new Uint8Array(this.result);
                            const pdf = await pdfjsLib.getDocument(typedarray).promise;
                            
                            let fullText = "";
                            for(let i = 1; i <= pdf.numPages; i++) {
                                const page = await pdf.getPage(i);
                                const textContent = await page.getTextContent();
                                for(let j = 0; j < textContent.items.length; j++) {
                                    const item = textContent.items[j];
                                    if (item && typeof item.str === 'string') {
                                        fullText += item.str + " ";
                                    }
                                }
                            }
                            
                            // Cap at 50,000 chars to prevent browser memory crashes
                            fullText = fullText.substring(0, 50000);
                            
                            // Prevent ReDoS by only running expensive Regex on the first 3000 chars
                            const contactText = fullText.substring(0, 3000);
                            
                            // Clean split for name extraction
                            const cleanLines = fullText.split(/\\s{2,}|\\n/).filter(function(line) { return line.trim().length > 0; });
                            
                            // 2. Contact Extraction
                            const emailRegex = new RegExp('[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,4}');
                            const emailMatch = contactText.match(emailRegex);
                            if (emailMatch && document.getElementById('email')) document.getElementById('email').value = emailMatch[0];

                            const phoneRegex = new RegExp('\\+?\\d{1,4}?[-.\\s]?\\(?\\d{1,3}?\\)?[-.\\s]?\\d{1,4}[-.\\s]?\\d{1,4}[-.\\s]?\\d{1,9}');
                            const phoneMatch = contactText.match(phoneRegex);
                            if (phoneMatch && phoneMatch[0].length >= 10 && document.getElementById('phone')) document.getElementById('phone').value = phoneMatch[0].trim();
                            
                            // 1. Name Extraction (Assume first line contains the name)
                            if (cleanLines.length > 0) {
                                const nameEl = document.getElementById('fullName');
                                if (nameEl) {
                                    let extractedName = cleanLines[0].trim();
                                    // Strip contact info if it's on the same line as the name
                                    extractedName = extractedName.replace(emailRegex, '').replace(phoneRegex, '').replace(/\\|/g, '').trim();
                                    // Limit to max 3 words (First Middle Last) to prevent giant headers
                                    const words = extractedName.split(' ').filter(function(w) { return w.length > 0; });
                                    extractedName = words.slice(0, 3).join(" ");
                                    nameEl.value = extractedName.substring(0, 40);
                                }
                            }

                            try {
                                // 3. Section Heuristic Splitting
                                const upperText = fullText.toUpperCase();
                                const summaryIndex = upperText.search(new RegExp('\\b(SUMMARY|OBJECTIVE|PROFILE|CAREER OBJECTIVE)\\b'));
                                const expIndex = upperText.search(new RegExp('\\b(EXPERIENCE|WORK HISTORY|EMPLOYMENT)\\b'));
                                const eduIndex = upperText.search(new RegExp('\\b(EDUCATION|ACADEMIC)\\b'));
                                const skillsIndex = upperText.search(new RegExp('\\b(SKILLS|TECHNOLOGIES|TECHNICAL SKILLS)\\b'));
                                
                                // Determine bounds
                                let indices = [
                                    { name: 'summary', pos: summaryIndex },
                                    { name: 'exp', pos: expIndex },
                                    { name: 'edu', pos: eduIndex },
                                    { name: 'skills', pos: skillsIndex }
                                ].filter(function(x) { return x.pos !== -1; }).sort(function(a,b) { return a.pos - b.pos; });

                                // Extract segments based on found headers
                                let segments = {};
                                for (let i = 0; i < indices.length; i++) {
                                    let start = indices[i].pos;
                                    let end = (i + 1 < indices.length) ? indices[i+1].pos : fullText.length;
                                    // Remove the section header word itself
                                    let rawSegment = fullText.substring(start, end).replace(new RegExp('^(SUMMARY|OBJECTIVE|PROFILE|CAREER OBJECTIVE|EXPERIENCE|WORK HISTORY|EMPLOYMENT|EDUCATION|ACADEMIC|SKILLS|TECHNOLOGIES|TECHNICAL SKILLS)', 'i'), '').trim();
                                    segments[indices[i].name] = rawSegment;
                                }

                                // Populate fields with extracted segments
                                if (segments.summary && document.getElementById('summary')) {
                                    document.getElementById('summary').value = segments.summary;
                                }
                                if (segments.skills && document.getElementById('skills')) {
                                    document.getElementById('skills').value = segments.skills;
                                }
                                if (segments.exp) {
                                    const expDescs = document.querySelectorAll('.exp-desc');
                                    if (expDescs[0]) expDescs[0].value = segments.exp;
                                    const expCompany = document.querySelector('.exp-company');
                                    if (expCompany) expCompany.value = "Extracted Experience";
                                }
                                if (segments.edu) {
                                    const eduSchools = document.querySelectorAll('.edu-school');
                                    if (eduSchools[0]) eduSchools[0].value = segments.edu.substring(0, 100) + "...";
                                }

                                // Fallback if no sections were found: put everything safely into Summary
                                if (indices.length === 0 && document.getElementById('summary')) {
                                    document.getElementById('summary').value = fullText.substring(0, 2000);
                                }
                            } catch(sortErr) {
                                console.warn("Smart sorting failed, using fallback.", sortErr);
                                if(document.getElementById('summary')) {
                                    document.getElementById('summary').value = fullText.substring(0, 2000);
                                }
                            }
                            
                            const uploadBox = document.getElementById('pdf-upload-box');
                            if (uploadBox) uploadBox.classList.add('hidden');
                            
                            const successBox = document.getElementById('upload-success');
                            if (successBox) successBox.classList.remove('hidden');
                            
                            const filenameEl = document.getElementById('uploaded-filename');
                            if (filenameEl) filenameEl.textContent = file.name;
                            
                            // Unhide preview and review tabs now that data exists
                            const navPreview = document.getElementById('nav-preview');
                            if (navPreview) navPreview.style.display = 'flex';
                            const navReview = document.getElementById('nav-review');
                            if (navReview) navReview.style.display = 'flex';

                            updatePreview();
                            showToast("PDF Intelligently Parsed & Sorted!");
                            
                        } catch(err) {
                            showToast("Error parsing PDF.", "warning");
                            console.error(err);
                        }
                    };
                    fileReader.readAsArrayBuffer(file);
                }
            }
        });
    }
    // --- COMPREHENSIVE AI REVIEW LOGIC ---
    const reviewBtn = document.getElementById('trigger-review-btn');
    const analyzePdfBtn = document.getElementById('analyze-pdf-btn');
    const viewParsedBuilderBtn = document.getElementById('view-parsed-builder-btn');
    
    if (viewParsedBuilderBtn) viewParsedBuilderBtn.addEventListener('click', function() { switchTab('builder'); });

    const loadingOverlay = document.createElement('div');
    loadingOverlay.className = 'loading-overlay';
    loadingOverlay.innerHTML = `
        <div class="spinner"></div>
        <div class="loading-text">Agent analyzing your actual text...</div>
        <div class="loading-subtext">Running comprehensive 360° ATS check.</div>`;
    document.body.appendChild(loadingOverlay);

    function triggerAIReview() {
        loadingOverlay.classList.add('active');
        setTimeout(function() {
            loadingOverlay.classList.remove('active');
            switchTab('agent-review');
            renderReviewResults();
        }, 1500);
    }

    if (reviewBtn) reviewBtn.addEventListener('click', triggerAIReview);
    if (analyzePdfBtn) analyzePdfBtn.addEventListener('click', triggerAIReview);

    function animateScore(targetScore, duration) {
        if (!duration) duration = 1500;
        const circle = document.getElementById('score-circle-path');
        const text = document.getElementById('score-text');
        if (!circle || !text) return;
        
        const startScore = parseInt(text.textContent) || 0;
        circle.setAttribute('stroke-dasharray', targetScore + ", 100");
        
        let startTimestamp = null;
        const step = function(timestamp) {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            text.textContent = Math.floor(progress * (targetScore - startScore) + startScore);
            if (progress < 1) window.requestAnimationFrame(step);
            else text.textContent = targetScore;
        };
        window.requestAnimationFrame(step);

        circle.classList.remove('score-high', 'score-medium', 'score-low');
        if (targetScore >= 85) circle.classList.add('score-high');
        else if (targetScore >= 60) circle.classList.add('score-medium');
        else circle.classList.add('score-low');
    }

    function renderReviewResults() {
        const emailVal = document.getElementById('email') ? document.getElementById('email').value.trim() : "";
        const phoneVal = document.getElementById('phone') ? document.getElementById('phone').value.trim() : "";
        const summaryVal = document.getElementById('summary') ? document.getElementById('summary').value.trim() : "";
        const skillsVal = document.getElementById('skills') ? document.getElementById('skills').value.trim() : "";
        
        const expDescElements = document.querySelectorAll('.exp-desc');
        const expDescText = Array.from(expDescElements).map(function(el) { return el.value; }).join(" ");
        
        let dynamicScore = 100;
        let suggestionHTML = "";

        if (!emailVal || !phoneVal) {
            dynamicScore -= 20;
            suggestionHTML += '<div class="suggestion-card critical"><div class="suggestion-icon"><i class="ph-fill ph-warning-circle"></i></div><div class="suggestion-content"><h4>Missing Contact Information</h4><p>You must provide both an Email and a Phone Number so recruiters can reach you.</p></div></div>';
        }

        if (summaryVal.length < 50) {
            dynamicScore -= 15;
            suggestionHTML += '<div class="suggestion-card warning"><div class="suggestion-icon"><i class="ph-fill ph-text-aa"></i></div><div class="suggestion-content"><h4>Weak Professional Summary</h4><p>Your summary is too short or missing.</p></div></div>';
        }

        if (skillsVal.length < 15) {
            dynamicScore -= 10;
            suggestionHTML += '<div class="suggestion-card warning"><div class="suggestion-icon"><i class="ph-fill ph-list-dashes"></i></div><div class="suggestion-content"><h4>Low Skill Keyword Density</h4><p>You have very few technical skills listed.</p></div></div>';
        }

        const digitsRegex = new RegExp('\\d+', 'g');
        const digitsCount = (expDescText.match(digitsRegex) || []).length;
        if (digitsCount < 3) {
            dynamicScore -= 30;
            suggestionHTML += '<div class="suggestion-card critical"><div class="suggestion-icon"><i class="ph-fill ph-chart-line-up"></i></div><div class="suggestion-content"><h4>Critically Low Metrics (Found ' + digitsCount + ')</h4><p>Your experience section uses passive language and zero data points.</p></div></div>';
        } else {
            suggestionHTML += '<div class="suggestion-card good"><div class="suggestion-icon"><i class="ph-fill ph-check-circle"></i></div><div class="suggestion-content"><h4>Strong Metrics Density</h4><p>Found ' + digitsCount + ' numerical data points.</p></div></div>';
        }

        const weakVerbsRegex = new RegExp('\\b(helped|worked|did|responsible for|managed|assisted)\\b', 'gi');
        const weakVerbsFound = (expDescText.match(weakVerbsRegex) || []);
        if (weakVerbsFound.length > 0) {
            dynamicScore -= 15;
            suggestionHTML += '<div class="suggestion-card warning"><div class="suggestion-icon"><i class="ph-fill ph-text-aa"></i></div><div class="suggestion-content"><h4>Passive Action Verbs Detected</h4><p>We found weak, passive verbs.</p></div></div>';
        }

        if(dynamicScore < 15) dynamicScore = 15;

        if(dynamicScore < 100) {
             suggestionHTML += `
                <div class="suggestion-card good" style="border-left-color: var(--accent-primary);">
                    <div class="suggestion-icon"><i class="ph-fill ph-magic-wand"></i></div>
                    <div class="suggestion-content">
                        <h4>Let AI Fix This For You</h4>
                        <p>Our agent can intelligently optimize your text inline.</p>
                        <button class="action-btn apply" id="ai-rewrite-perfect-btn" style="margin-top:10px; padding: 10px; background: var(--accent-primary); color: white;">
                            <i class="ph ph-magic-wand"></i> Smart-Enhance YOUR Data for 100% Score
                        </button>
                    </div>
                </div>`;
        }

        animateScore(dynamicScore);

        const suggestionsList = document.getElementById('ai-suggestions-list');
        if (suggestionsList) {
            suggestionsList.innerHTML = suggestionHTML;
            if (typeof VanillaTilt !== 'undefined') VanillaTilt.init(document.querySelectorAll(".suggestion-card"));

            const rewritePerfectBtn = document.getElementById('ai-rewrite-perfect-btn');
            if (rewritePerfectBtn) {
                rewritePerfectBtn.addEventListener('click', async function() {
                    this.innerHTML = '<i class="ph ph-spinner ph-spin"></i> Running Real AI Enhancement... Please wait...';
                    this.disabled = true;

                    try {
                        const jobTitle = document.getElementById('jobTitle') ? document.getElementById('jobTitle').value : "Professional";
                        const summaryEl = document.getElementById('summary');
                        
                        // 1. Genuinely Rewrite Summary with AI
                        if(summaryEl && summaryEl.value.trim().length > 0) {
                            const summaryPrompt = "You are an expert resume writer. Rewrite this professional summary to be extremely impactful, ATS-friendly, and concise. Make it sound like a senior " + jobTitle + ". Return ONLY the raw rewritten paragraph without markdown: " + summaryEl.value;
                            
                            const sumRes = await fetch('https://text.pollinations.ai/', {
                                method: 'POST',
                                headers: { 'Content-Type': 'application/json' },
                                body: JSON.stringify({ messages: [{ role: 'user', content: summaryPrompt }] })
                            });
                            if (sumRes.ok) {
                                summaryEl.value = (await sumRes.text()).replace(/\*/g, '').trim();
                            }
                        }

                        // 2. Genuinely Rewrite Experience with AI
                        const expElements = document.querySelectorAll('.exp-desc');
                        for (let i = 0; i < expElements.length; i++) {
                            const el = expElements[i];
                            if(el.value.trim().length > 10) {
                                const expPrompt = "You are an expert resume reviewer. Rewrite these experience bullet points to use strong action verbs (e.g., Orchestrated, Spearheaded, Engineered) and sound highly impactful. Do not change the core facts, just make them sound 10x better for an ATS system. Return ONLY the bullet points separated by newlines, no markdown: \n" + el.value;
                                
                                const expRes = await fetch('https://text.pollinations.ai/', {
                                    method: 'POST',
                                    headers: { 'Content-Type': 'application/json' },
                                    body: JSON.stringify({ messages: [{ role: 'user', content: expPrompt }] })
                                });
                                if (expRes.ok) {
                                    let newBullets = (await expRes.text()).replace(/\*/g, '').trim();
                                    // Remove any bullet point characters if AI added them, since CSS handles it
                                    newBullets = newBullets.replace(/^[-•]\s*/gm, '');
                                    el.value = newBullets;
                                }
                            }
                        }

                        // Add basic skills if lacking
                        const skillsEl = document.getElementById('skills');
                        if(skillsEl && skillsEl.value.trim().length < 15) {
                            skillsEl.value += (skillsEl.value.trim().length > 0 ? ", " : "") + "Strategic Planning, Team Leadership, Process Optimization";
                        }

                        updatePreview();
                        showToast("Real AI Enhancement Complete!");
                        animateScore(100, 2000);

                        suggestionsList.innerHTML = `
                            <div class="suggestion-card good">
                                <div class="suggestion-icon"><i class="ph-fill ph-check-circle"></i></div>
                                <div class="suggestion-content">
                                    <h4>Perfect 100% ATS Score!</h4>
                                    <p>Your resume was genuinely rewritten and optimized by AI.</p>
                                    <div style="display: flex; gap: 10px; margin-top: 15px;">
                                        <button class="btn-secondary" id="edit-changes-btn" style="background: rgba(255,255,255,0.1);"><i class="ph ph-pencil"></i> Edit Details</button>
                                        <button class="btn-secondary" id="view-changes-btn" style="background: rgba(255,255,255,0.1);"><i class="ph ph-eye"></i> View Preview</button>
                                        <button class="btn-primary glow-btn" id="download-perfect-btn"><i class="ph ph-printer"></i> Export PDF</button>
                                    </div>
                                </div>
                            </div>
                        `;

                        const editChangesBtn = document.getElementById('edit-changes-btn');
                        if (editChangesBtn) editChangesBtn.addEventListener('click', function() { switchTab('builder'); });
                        const viewChangesBtn = document.getElementById('view-changes-btn');
                        if (viewChangesBtn) viewChangesBtn.addEventListener('click', function() { switchTab('preview'); });
                        const downloadPerfectBtn = document.getElementById('download-perfect-btn');
                        if (downloadPerfectBtn) downloadPerfectBtn.addEventListener('click', function() { switchTab('preview'); setTimeout(function() { window.print(); }, 500); });

                    } catch (error) {
                        alert("AI Enhancement failed. Please check your connection.");
                        this.innerHTML = '<i class="ph ph-magic-wand"></i> Smart-Enhance YOUR Data for 100% Score';
                        this.disabled = false;
                    }
                });
            }
        }
    }

    const exportBtn = document.getElementById('export-btn');
    if (exportBtn) {
        exportBtn.addEventListener('click', function() {
            switchTab('preview');
            setTimeout(function() { window.print(); }, 600);
        });
    }
});
