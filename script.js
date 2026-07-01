/* ==========================================================================
   Tanisha Goyal Portfolio Script - Interactive Features & Chatbot
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

    /* --------------------------------------------------------------------------
       1. Mobile Menu Toggle
       -------------------------------------------------------------------------- */
    const mobileToggle = document.getElementById('mobile-toggle');
    const mobileNav = document.getElementById('mobile-navigation');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    mobileToggle.addEventListener('click', () => {
        mobileToggle.classList.toggle('active');
        mobileNav.classList.toggle('open');
    });

    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileToggle.classList.remove('active');
            mobileNav.classList.remove('open');
        });
    });

    /* Header scroll class toggle */
    const mainHeader = document.getElementById('main-header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            mainHeader.classList.add('scrolled');
        } else {
            mainHeader.classList.remove('scrolled');
        }
    });

    /* --------------------------------------------------------------------------
       2. Typing Subtitle Animation
       -------------------------------------------------------------------------- */
    const typedTextSpan = document.getElementById('typed-text');
    const roles = [
        "MERN Stack Specialist",
        "AI Agent & Chatbot Developer",
        "Python Programmer",
        "2nd Year CSE Undergrad"
    ];
    const typingSpeed = 100;
    const erasingSpeed = 60;
    const newTextDelay = 2000; // Delay between roles
    let roleIndex = 0;
    let charIndex = 0;

    function type() {
        if (charIndex < roles[roleIndex].length) {
            typedTextSpan.textContent += roles[roleIndex].charAt(charIndex);
            charIndex++;
            setTimeout(type, typingSpeed);
        } else {
            setTimeout(erase, newTextDelay);
        }
    }

    function erase() {
        if (charIndex > 0) {
            typedTextSpan.textContent = roles[roleIndex].substring(0, charIndex - 1);
            charIndex--;
            setTimeout(erase, erasingSpeed);
        } else {
            roleIndex++;
            if (roleIndex >= roles.length) roleIndex = 0;
            setTimeout(type, typingSpeed + 500);
        }
    }

    // Start typing animation
    if (typedTextSpan) {
        setTimeout(type, 1000);
    }

    /* --------------------------------------------------------------------------
       3. Interactive Particle Canvas (AI Node connections)
       -------------------------------------------------------------------------- */
    const canvas = document.getElementById('particle-canvas');
    const ctx = canvas.getContext('2d');
    
    let particlesArray = [];
    const maxParticles = 65;
    const connectionDistance = 110;
    
    const mouse = {
        x: null,
        y: null,
        radius: 150
    };

    window.addEventListener('mousemove', (event) => {
        mouse.x = event.clientX;
        mouse.y = event.clientY;
    });

    window.addEventListener('mouseout', () => {
        mouse.x = null;
        mouse.y = null;
    });

    function setCanvasSize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    setCanvasSize();
    window.addEventListener('resize', setCanvasSize);

    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 2 + 1;
            this.speedX = Math.random() * 0.8 - 0.4;
            this.speedY = Math.random() * 0.8 - 0.4;
        }

        update() {
            this.x += this.speedX;
            this.y += this.speedY;

            // Bounce off edges
            if (this.x > canvas.width || this.x < 0) this.speedX = -this.speedX;
            if (this.y > canvas.height || this.y < 0) this.speedY = -this.speedY;
        }

        draw() {
            ctx.fillStyle = 'rgba(168, 85, 247, 0.4)';
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    function initParticles() {
        particlesArray = [];
        for (let i = 0; i < maxParticles; i++) {
            particlesArray.push(new Particle());
        }
    }
    initParticles();

    function connectParticles() {
        for (let a = 0; a < particlesArray.length; a++) {
            for (let b = a + 1; b < particlesArray.length; b++) {
                let dx = particlesArray[a].x - particlesArray[b].x;
                let dy = particlesArray[a].y - particlesArray[b].y;
                let distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < connectionDistance) {
                    let opacity = 1 - (distance / connectionDistance);
                    ctx.strokeStyle = `rgba(99, 102, 241, ${opacity * 0.15})`;
                    ctx.lineWidth = 1;
                    ctx.beginPath();
                    ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
                    ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
                    ctx.stroke();
                }
            }

            // Connect to mouse
            if (mouse.x !== null) {
                let dx = particlesArray[a].x - mouse.x;
                let dy = particlesArray[a].y - mouse.y;
                let distance = Math.sqrt(dx * dx + dy * dy);
                if (distance < mouse.radius) {
                    let opacity = 1 - (distance / mouse.radius);
                    ctx.strokeStyle = `rgba(168, 85, 247, ${opacity * 0.2})`;
                    ctx.lineWidth = 1;
                    ctx.beginPath();
                    ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
                    ctx.lineTo(mouse.x, mouse.y);
                    ctx.stroke();
                }
            }
        }
    }

    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // Subtle background grid
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.01)';
        ctx.lineWidth = 0.5;
        const gridGap = 80;
        for (let x = 0; x < canvas.width; x += gridGap) {
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x, canvas.height);
            ctx.stroke();
        }
        for (let y = 0; y < canvas.height; y += gridGap) {
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(canvas.width, y);
            ctx.stroke();
        }

        particlesArray.forEach(p => {
            p.update();
            p.draw();
        });
        connectParticles();
        requestAnimationFrame(animateParticles);
    }
    animateParticles();

    /* --------------------------------------------------------------------------
       4. Projects Data & Population
       -------------------------------------------------------------------------- */
    const projects = [
        {
            id: "school_website",
            title: "Tiny Scholars High School",
            category: "web",
            accentClass: "web-accent",
            tags: ["React 18", "TailwindCSS", "Framer Motion", "React Router"],
            shortDesc: "A premium K-10 school portal styled with a deep navy and gold aesthetic, incorporating scroll-linked roadmap timelines and carousel wheels.",
            github: "https://github.com/goyaltanisha447-pixel/school_website",
            features: [
                "**Academic Roadmap**: A timeline drawing animation that transitions from grey to gold on scroll and unfolds stage nodes.",
                "**3D Circular Highlight Carousel**: Responsive card layout displaying core pillars, optimizing rendering depth for desktop down to mobile indicators.",
                "**Dynamic Notices Panel**: Timeline rows highlighting recent alerts with pulsing indicator badges and details expansion.",
                "**Admissions Interactive Helper**: Responsive chat panel floating on screen providing preconfigured routing answers."
            ],
            architecture: "React Client ──► Framer Motion Layouts ──► Tailwind Core Tokens"
        },
        {
            id: "Amul_website",
            title: "Amul Animated Branding Page",
            category: "web",
            accentClass: "web-accent",
            tags: ["HTML5", "CSS3", "JavaScript", "GSAP Animations"],
            shortDesc: "An interactive, visually rich animated landing page celebrating Amul's iconic branding with smooth scroll trigger timelines.",
            github: "https://github.com/goyaltanisha447-pixel/Amul_website",
            features: [
                "**GSAP Timeline Animations**: Entrance timelines displaying products and text with smooth bezier curves.",
                "**Hover Parallax Effects**: Interactive product details that transform subtly based on cursor motion.",
                "**ScrollTrigger Milestones**: Dynamic scroll sections detailing the historic milk cooperatives journey.",
                "**Responsive Assets**: Fully optimized SVG branding shapes and clean fluid layout for mobile displays."
            ],
            architecture: "Static HTML/CSS ──► GSAP Timeline Engine ──► ScrollTrigger Integrations"
        },
        {
            id: "HireAi",
            title: "HireIQ - AI Recruiter Dashboard",
            category: "ai",
            accentClass: "ai-accent",
            tags: ["Vanilla JS", "Chart.js", "PDF.js", "jsPDF"],
            shortDesc: "A complete client-side recruiter system evaluating candidates. Parses resumes, grades skills semantically, and builds analytics charts.",
            github: "https://github.com/goyaltanisha447-pixel/HireAi",
            features: [
                "**Client-side PDF Extraction**: Drag-and-drop resume parser utilizing PDF.js text layer reading with plain-text falls.",
                "**Semantic Technical Scoring**: Map-matching heuristics comparing resume skill density with JD prerequisites.",
                "**Recruiter Charts**: Dynamic data rendering using Chart.js (Scattered radar grids, stacked score bars, and breakdown donut wheels).",
                "**shortlist PDF Generator**: jsPDF-rendered reports complete with candidate scores, skill gap details, and recruiter action badges."
            ],
            architecture: "Local Resumes ──► PDF.js Parser ──► JS Match Heuristic ──► Chart.js / jsPDF"
        },
        {
            id: "zyro-hr-helpdesk",
            title: "Zyro HR AI Helpdesk",
            category: "ai",
            accentClass: "ai-accent",
            tags: ["Python", "Streamlit", "FAISS", "Sentence-Transformers", "Claude LLM"],
            shortDesc: "An AI-powered HR policy assistant using a RAG pipeline. Computes embeddings, searches a FAISS index, and outputs cited answers via Claude.",
            github: "https://github.com/goyaltanisha447-pixel/zyro-hr-helpdesk",
            features: [
                "**RAG Pipeline**: PDF policy parsing, sentence chunking (400-word window with 80-word overlap), and embedding calculation.",
                "**FAISS Indexing**: Local storage index yielding ultra-fast cosine similarity lookups during query times.",
                "**Out-of-Scope Guardrails**: Rejects input queries below 0.35 similarity scores to prevent halluncinatory LLM calls.",
                "**Streamlit Dashboard**: A clean employee interface containing direct question submission and source file links."
            ],
            architecture: "PDF Docs ──► Sentence-Transformers ──► FAISS Index ──► Claude API ──► Streamlit UI"
        },
        {
            id: "bharat-sahayak-",
            title: "Bharat Sahayak 🇮🇳",
            category: "ai",
            accentClass: "ai-accent",
            tags: ["Next.js", "React", "TypeScript", "Web Speech API"],
            shortDesc: "A voice-first, bilingual (Hindi/English) helper allowing Indian citizens to search government programs, jobs, and mandi rates.",
            github: "https://github.com/goyaltanisha447-pixel/bharat-sahayak-",
            features: [
                "**Voice Navigation Interface**: Direct text-to-speech feedback and speech-to-text inputs optimizing usage for low literacy users.",
                "**Localized Static Databases**: Integrated datasets covering scholarships, agricultural grids, and regional wholesales.",
                "**Elderly-Friendly Accessibility**: Toggle options adjusting font size, audio speeds, and high contrast layout schemes.",
                "**Smart NLP Routing**: Maps verbal queries to specific schemes (like PM-KISAN, Ayushman Bharat, UPSC, railway banking jobs)."
            ],
            architecture: "React Speech Hook ──► Multilingual NLP Router ──► JSON Datasets"
        },
        {
            id: "AI-clutter",
            title: "Map Clutter Decluttering AI",
            category: "systems",
            accentClass: "sys-accent",
            tags: ["Python 3.x", "Matplotlib", "Geometry / OOP"],
            shortDesc: "An optimization algorithm solving visual overlap conflicts of icons and labels on digital map tiles with minimal coordinate offsets.",
            github: "https://github.com/goyaltanisha447-pixel/AI-clutter",
            features: [
                "**Overlap Detection**: Geometry formulas computing axis-aligned bounding box (AABB) intersection conflicts.",
                "**Priority Ranking**: Preserves fixed infrastructures (roads/rivers) while adjusting secondary texts/icons.",
                "**Smart Offset Search**: Tests 8 directional offsets (cardinal & diagonal) in sorted sequence to resolve overlap with minimal shift.",
                "**Plot Visualizer**: Matplotlib engine compiling coordinate states to before/after comparison PNG charts."
            ],
            architecture: "Map Coordinates ──► AABB Overlap Evaluator ──► Offset Repositioning ──► Matplotlib Output"
        },
        {
            id: "railways_crack_detection",
            title: "Railway Track Crack Detector Robot",
            category: "systems",
            accentClass: "sys-accent",
            tags: ["Arduino Uno", "L298N Driver", "GSM SIM800L", "GPS GY-NEO6MV2"],
            shortDesc: "Hardware robot tracking railway lines, identifying physical structural cracks, halting, and broadcasting text alerts with GPS links.",
            github: "https://github.com/goyaltanisha447-pixel/railways_crack_detection",
            features: [
                "**Line Tracking**: Infrared sensors tracking guide lines for robot course navigation.",
                "**Gaps Detection**: Continuous monitoring of lines to locate track gaps or cracks.",
                "**GPS Geolocation**: Real-time position tracking via GY-NEO6MV2 coordinates.",
                "**SMS Alerts**: Instant SIM800L GSM text broadcasting to emergency systems."
            ],
            architecture: "Arduino Sensors (IR / Ultrasonic) ──► Motor Control (L298N) ──► GSM / GPS Alert Modules"
        }
    ];

    const projectsGrid = document.getElementById('projects-grid');
    const filterButtons = document.querySelectorAll('.filter-btn');

    function populateProjects(categoryFilter = "all") {
        projectsGrid.innerHTML = "";
        
        const filteredProjects = categoryFilter === "all" 
            ? projects 
            : projects.filter(p => p.category === categoryFilter);
            
        filteredProjects.forEach(p => {
            const projectCard = document.createElement('div');
            projectCard.className = `project-card ${p.accentClass}`;
            projectCard.setAttribute('data-category', p.category);
            
            // Build tags markup
            const tagsHTML = p.tags.map(t => `<span class="project-tag">${t}</span>`).join('');
            
            projectCard.innerHTML = `
                <div class="project-body">
                    <span class="project-category">${p.category === 'web' ? 'MERN / Web' : p.category === 'ai' ? 'AI & Chatbots' : 'Python & Systems'}</span>
                    <h3 class="project-title">${p.title}</h3>
                    <p class="project-desc">${p.shortDesc}</p>
                    <div class="project-tags">
                        ${tagsHTML}
                    </div>
                    <div class="project-footer">
                        <a href="${p.github}" target="_blank" class="project-link">
                            <i class="fab fa-github"></i> Repository
                        </a>
                        <button class="project-details-trigger" data-id="${p.id}">
                            View Details <i class="fas fa-arrow-right"></i>
                        </button>
                    </div>
                </div>
            `;
            projectsGrid.appendChild(projectCard);
        });

        // Re-attach event listeners to triggers
        const detailButtons = document.querySelectorAll('.project-details-trigger');
        detailButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const projectId = btn.getAttribute('data-id');
                openProjectModal(projectId);
            });
        });
    }

    // Initial load
    populateProjects();

    /* Filter clicks */
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            const filterValue = button.getAttribute('data-filter');
            populateProjects(filterValue);
        });
    });

    /* --------------------------------------------------------------------------
       5. Project Details Modal Logic
       -------------------------------------------------------------------------- */
    const modal = document.getElementById('project-modal');
    const modalCloseBtn = document.getElementById('modal-close-btn');
    const modalContentBody = document.getElementById('modal-content-body');

    function openProjectModal(id) {
        const p = projects.find(proj => proj.id === id);
        if (!p) return;

        // Compile Markdown-like features list to HTML
        const featuresHTML = p.features.map(f => {
            // Replace **bold** with <strong>bold</strong>
            const formatted = f.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
            return `<li><i class="fas fa-check-circle"></i> <span>${formatted}</span></li>`;
        }).join('');

        const techTagsHTML = p.tags.map(t => `<span class="skill-tag">${t}</span>`).join('');

        modalContentBody.innerHTML = `
            <div class="modal-header-info">
                <span class="modal-tagline">${p.category === 'web' ? 'MERN Stack / Frontend' : p.category === 'ai' ? 'AI & Chatbots / NLP' : 'Python & Hardware / Systems'}</span>
                <h2>${p.title}</h2>
            </div>
            
            <div class="modal-grid">
                <div class="modal-left">
                    <h3>Project Overview</h3>
                    <p class="modal-desc">${p.shortDesc}</p>
                    
                    <h3>Key Features</h3>
                    <ul class="modal-features-list">
                        ${featuresHTML}
                    </ul>
                    
                    <h3>System Flow</h3>
                    <div style="font-family: var(--font-mono); font-size: 0.8rem; background: rgba(0,0,0,0.3); padding: 1rem; border-radius: 8px; border: 1px solid var(--border-color); overflow-x: auto; color: var(--accent-web-start);">
                        ${p.architecture}
                    </div>
                </div>
                
                <div class="modal-right">
                    <h3>Project Metadata</h3>
                    <div class="meta-info-block">
                        <div class="meta-item">
                            <span class="meta-title">Technologies</span>
                            <div class="modal-tech-tags">
                                ${techTagsHTML}
                            </div>
                        </div>
                        <div class="meta-item">
                            <span class="meta-title">Developer</span>
                            <span class="meta-val">Tanisha Goyal</span>
                        </div>
                        <div class="meta-item">
                            <span class="meta-title">Category</span>
                            <span class="meta-val">${p.category.toUpperCase()}</span>
                        </div>
                    </div>
                    
                    <div class="modal-cta-buttons">
                        <a href="${p.github}" target="_blank" class="btn btn-primary">
                            <i class="fab fa-github"></i> View Repository
                        </a>
                    </div>
                </div>
            </div>
        `;

        modal.classList.add('open');
        document.body.style.overflow = 'hidden'; // Stop scrolling background
    }

    function closeModal() {
        modal.classList.remove('open');
        document.body.style.overflow = 'auto'; // Re-enable scroll
    }

    modalCloseBtn.addEventListener('click', closeModal);
    
    // Close modal clicking backdrop
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    /* --------------------------------------------------------------------------
       6. Simulated AI Chatbot Logic (NLP-based Portfolio Assistant)
       -------------------------------------------------------------------------- */
    const chatInput = document.getElementById('chat-input');
    const sendChatBtn = document.getElementById('send-chat-btn');
    const chatMessages = document.getElementById('chat-messages');
    const quickOptions = document.getElementById('quick-options');
    const clearChatBtn = document.getElementById('clear-chat');

    const botKnowledge = {
        greetings: [
            "Hi there! How can I help you explore Tanisha Goyal's work today? You can ask me about her projects, skill stack, or how to get in touch.",
            "Hello! I am Tanisha's portfolio bot. Ready to show you her technical expertise in MERN stack, Python, and Chatbots."
        ],
        projects: "Tanisha has worked on several notable projects:<br>• 🥛 **Amul Animated Website**: An interactive GSAP front-end celebration of Amul's branding.<br>• 🏫 **Tiny Scholars High School Website**: A premium React portal featuring a scroll-linked gold roadmap timeline.<br>• 🧠 **HireIQ**: A recruiter dashboard parsing PDFs client-side, scoring skill gaps, and generating PDF summaries.<br>• 💬 **Zyro HR Helpdesk**: A Python Streamlit RAG chatbot parsing documents, building FAISS indices, and answering via Claude LLM.<br>• 🇮🇳 **Bharat Sahayak**: A voice-first Next.js scheme portal supporting speech recognition for low-literacy audiences.<br>• 🗺️ **Map Decluttering**: A Python geometry algorithm resolving label overlaps using AABB checks and offset searches.<br>• 🤖 **Railway Crack Detector**: An Arduino-based monitoring robot with GSM SIM800L SMS and GPS reporting.",
        skills: "Tanisha's technical stack includes:<br>• **Frontend**: HTML5, CSS3, JavaScript (ES6+), React.js, Next.js, TailwindCSS, GSAP Animations.<br>• **Backend & DB**: Node.js, Express.js, Python, C++, MongoDB, SQL.<br>• **AI & Chatbots**: Retrieval-Augmented Generation (RAG), FAISS Vector Indices, Web Speech API (Audio Recognition/Synthesis), LLM APIs (Claude, GPT).",
        contact: "You can reach Tanisha Goyal via:<br>• 📧 **Email**: [goyaltanisha447@gmail.com](mailto:goyaltanisha447@gmail.com)<br>• 🔗 **LinkedIn**: [Tanisha Goyal Profile](https://www.linkedin.com/in/tanisha-goyal-0758b034a)<br>• 💻 **GitHub**: [goyaltanisha447-pixel](https://github.com/goyaltanisha447-pixel)<br>Feel free to click on these links or email her directly!",
        education: "Tanisha is a **2nd-year Computer Science & Engineering** student. She is building a solid base in Algorithms, Data Structures, Object-Oriented Programming, and bridging theoretical concepts with high-fidelity practical implementations.",
        amul: "The **Amul Animated Website** is an interactive, frontend project showcasing smooth GSAP timelines. It replicates Amul's branding and features product entrance transitions, scroll-triggered zooms, and responsive hover parallax details built using HTML, CSS, and JS.",
        school: "The **Tiny Scholars School Website** is built using React 18 and Vite. It utilizes TailwindCSS v4 and Framer Motion to animate gold roadmap lines that draw on scroll, auto-rotating circular card carousels, notice grids, and an admissions helper chatbot.",
        hire: "The **HireIQ** project is a comprehensive recruiter dashboard built as a client-side prototype. It parses PDF resumes directly in the browser (via PDF.js), scores skills semantically against a Job Description, groups them into fit clusters, maps visual statistics with Chart.js, and exports shortlist summaries using jsPDF."
    };

    function appendMessage(text, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `chat-message ${sender === 'user' ? 'user-message' : 'bot-message'}`;
        
        // Formulate times
        const now = new Date();
        const timeString = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        
        messageDiv.innerHTML = `
            <div class="message-text">${text}</div>
            <span class="message-time">${timeString}</span>
        `;
        
        chatMessages.appendChild(messageDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight; // Auto-scroll
    }

    function processUserMessage(msg) {
        const query = msg.toLowerCase().trim();
        appendMessage(msg, 'user');
        
        // Simulate thinking delay
        setTimeout(() => {
            let reply = "I'm sorry, I couldn't find a specific detail in my knowledge base about that. Feel free to ask about Tanisha's **projects**, **skills**, **education**, or **contact info**!";
            
            // Keyword matching logic
            if (query.includes('hi') || query.includes('hello') || query.includes('hey') || query.includes('who are you')) {
                reply = botKnowledge.greetings[Math.floor(Math.random() * botKnowledge.greetings.length)];
            } else if (query.includes('project') || query.includes('portfolio') || query.includes('work')) {
                reply = botKnowledge.projects;
            } else if (query.includes('skill') || query.includes('stack') || query.includes('language') || query.includes('tech')) {
                reply = botKnowledge.skills;
            } else if (query.includes('contact') || query.includes('hire') || query.includes('email') || query.includes('linkedin') || query.includes('reach')) {
                reply = botKnowledge.contact;
            } else if (query.includes('education') || query.includes('college') || query.includes('year') || query.includes('cse') || query.includes('student')) {
                reply = botKnowledge.education;
            } else if (query.includes('amul')) {
                reply = botKnowledge.amul;
            } else if (query.includes('school') || query.includes('scholars')) {
                reply = botKnowledge.school;
            } else if (query.includes('hireiq') || query.includes('hireai') || query.includes('resume')) {
                reply = botKnowledge.hire;
            } else if (query.includes('rag') || query.includes('zyro') || query.includes('helpdesk') || query.includes('hr')) {
                reply = "The **Zyro HR Helpdesk** is a Python chatbot built with a RAG pipeline. It splits policy PDFs into chunks, generates vector embeddings using a sentence-transformer model, stores them in a FAISS index, matches employee queries via cosine similarity, and queries Claude LLM for cited answers.";
            } else if (query.includes('speech') || query.includes('voice') || query.includes('bharat') || query.includes('sahayak')) {
                reply = "The **Bharat Sahayak** app is a Next.js/React voice portal for Indian schemes, integrating the browser's Web Speech API for hands-free operations in Hindi and English, facilitating accessibility for low digital literacy individuals.";
            } else if (query.includes('clutter') || query.includes('map') || query.includes('declutter')) {
                reply = "The **Map Decluttering** project resolves labels overlapping roads/rivers on maps. It checks axis-aligned bounding boxes (AABB) for conflicts, ranks element priorities, finds nearby free directions (up, down, diagonals), and updates coordinates dynamically.";
            } else if (query.includes('railway') || query.includes('crack') || query.includes('robot')) {
                reply = "The **Railway Crack Detector** is an Arduino robot that tracks lines, stops when track cracks are found, gathers live GPS coordinates via a GY-NEO6MV2 receiver, and alerts authorities via a SIM800L GSM SMS transmitter.";
            }
            
            // Format links and bold text
            let formattedReply = reply
                .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
                .replace(/\[(.*?)\]\((.*?)\)/g, '<a href="$2" target="_blank" class="chat-link" style="color: var(--accent-web-start); text-decoration: underline;">$1</a>');
                
            appendMessage(formattedReply, 'bot');
        }, 600);
    }

    // Trigger on send button click
    sendChatBtn.addEventListener('click', () => {
        const val = chatInput.value.trim();
        if (val) {
            processUserMessage(val);
            chatInput.value = "";
        }
    });

    // Trigger on enter key
    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            const val = chatInput.value.trim();
            if (val) {
                processUserMessage(val);
                chatInput.value = "";
            }
        }
    });

    // Preset quick options clicks
    quickOptions.addEventListener('click', (e) => {
        if (e.target.classList.contains('quick-opt-btn')) {
            const queryKey = e.target.getAttribute('data-query');
            let queryText = e.target.textContent;
            
            // Pre-process response
            appendMessage(queryText, 'user');
            
            setTimeout(() => {
                let reply = botKnowledge[queryKey] || "How else can I assist you?";
                let formattedReply = reply
                    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
                    .replace(/\[(.*?)\]\((.*?)\)/g, '<a href="$2" target="_blank" class="chat-link" style="color: var(--accent-web-start); text-decoration: underline;">$1</a>');
                appendMessage(formattedReply, 'bot');
            }, 500);
        }
    });

    // Clear conversation
    clearChatBtn.addEventListener('click', () => {
        chatMessages.innerHTML = `
            <div class="chat-message bot-message">
                <div class="message-text">
                    Conversation reset. I am Tanisha's Portfolio Assistant. What would you like to ask me about her stack or projects?
                </div>
                <span class="message-time">Just now</span>
            </div>
        `;
    });

    /* --------------------------------------------------------------------------
       7. Copy Email & Toast Alerts
       -------------------------------------------------------------------------- */
    const emailText = document.getElementById('email-text');
    const toast = document.getElementById('toast-notification');

    if (emailText) {
        emailText.addEventListener('click', () => {
            // Copy action
            const rawEmail = "goyaltanisha447@gmail.com";
            navigator.clipboard.writeText(rawEmail).then(() => {
                // Show toast
                toast.classList.add('show');
                setTimeout(() => {
                    toast.classList.remove('show');
                }, 2000);
            }).catch(err => {
                console.error('Could not copy text: ', err);
            });
        });
    }

    /* --------------------------------------------------------------------------
       8. Navbar Active Link Update on Scroll
       -------------------------------------------------------------------------- */
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        let current = "";
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= (sectionTop - 180)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    });

    /* --------------------------------------------------------------------------
       9. Developer CLI Terminal Sandbox
       -------------------------------------------------------------------------- */
    const termInput = document.getElementById('terminal-input');
    const termHistory = document.getElementById('terminal-history');
    const termConsole = document.getElementById('terminal-console');
    const termQuickBtns = document.querySelectorAll('.term-cmd-btn');

    const filesList = {
        "map_declutter.py": "Python code resolving label/icon overlaps using AABB logic.",
        "zyro_hr_helpdesk.py": "Python Streamlit RAG indexing PDF policy documents.",
        "railways_detector.ino": "Arduino project tracking lines and reporting cracks via GPS/GSM.",
        "school_portal.jsx": "React 18 & Framer Motion premium school web application.",
        "amul_animated.js": "GSAP dynamic visual entrance scroll trigger scripts.",
        "hire_iq_dashboard.js": "PDF.js resume client evaluator and shortlisting engine."
    };

    const termCommands = {
        help: "Display list of commands:<br>  • **help**: Show command overview<br>  • **ls**: List mock code files representing projects<br>  • **whoami**: Display details of Tanisha Goyal<br>  • **cat [file]**: View mock code configuration for a project file<br>  • **run [project]**: Simulate running an algorithmic pipeline in real-time<br>  • **clear**: Clear the console log window",
        
        ls: "Listing executable files in current directory:<br>" + 
            Object.keys(filesList).map(f => `  • <span class="term-highlight">${f}</span> - ${filesList[f]}`).join("<br>"),
            
        whoami: "Tanisha Goyal<br>" +
                "--------------------------------------------------<br>" +
                "Status   : 2nd Year B.Tech CSE Undergrad<br>" +
                "Focus    : Full-Stack Web (MERN) & Conversational AI Agent Pipelines<br>" +
                "Location : Hyderabad, India<br>" +
                "GitHub   : github.com/goyaltanisha447-pixel<br>" +
                "LinkedIn : linkedin.com/in/tanisha-goyal-0758b034a<br>" +
                "Email    : goyaltanisha447@gmail.com",
                
        cat: {
            map_declutter: "# map_declutter.py - Axis-Aligned Bounding Box (AABB) Decluttering Algorithm\n" +
                           "class BoundingBox:\n" +
                           "    def __init__(self, x, y, width, height):\n" +
                           "        self.x1, self.y1 = x, y\n" +
                           "        self.x2, self.y2 = x + width, y + height\n" +
                           "    def intersects(self, other):\n" +
                           "        return not (self.x2 < other.x1 or self.x1 > other.x2 or \\\n" +
                           "                    self.y2 < other.y1 or self.y1 > other.y2)\n\n" +
                           "class MapDeclutterEngine:\n" +
                           "    def resolve(self, fixed_elements, movable_elements):\n" +
                           "        for element in movable_elements:\n" +
                           "            offsets = [(0,-10), (0,10), (10,0), (-10,0), (-10,-10), (10,10)]\n" +
                           "            for dx, dy in offsets:\n" +
                           "                element.shift(dx, dy)\n" +
                           "                if not self.has_collision(element, fixed_elements):\n" +
                           "                    break # Resolved! Code optimized.",
            zyro_hr: "# zyro-hr-helpdesk/app.py - RAG Pipeline Settings\n" +
                     "CFG = {\n" +
                     "    'data_dir': './hr_docs/',\n" +
                     "    'embed_model': 'all-MiniLM-L6-v2',  # 384-dimensional normalized vectors\n" +
                     "    'chunk_size': 400,                # sliding window words limit\n" +
                     "    'chunk_overlap': 80,             # sliding overlap window\n" +
                     "    'vector_index': 'FAISS',          # local inner-product similarity search\n" +
                     "    'llm_model': 'claude-sonnet-3.5',\n" +
                     "    'out_of_scope_threshold': 0.35    # min similarity score required\n" +
                     "}\n" +
                     "def query_helpdesk(question):\n" +
                     "    chunks = retrieve_similar_chunks(question, top_k=5)\n" +
                     "    if chunks[0].score < CFG['out_of_scope_threshold']:\n" +
                     "        return 'I am sorry, this query falls outside policy scope.'\n" +
                     "    return call_claude_api(question, context=chunks)",
            railways_detector: "// railways_crack_detection.ino - Track monitoring firmware\n" +
                               "#include <SoftwareSerial.h>\n" +
                               "SoftwareSerial gpsSerial(4, 5); // RX, TX\n" +
                               "SoftwareSerial gsmSerial(6, 7); // RX, TX\n" +
                               "const int IR_SENSOR_PIN = 2;\n\n" +
                               "void setup() {\n" +
                               "  pinMode(IR_SENSOR_PIN, INPUT);\n" +
                               "  gpsSerial.begin(9600); gsmSerial.begin(9600);\n" +
                               "}\n\n" +
                               "void loop() {\n" +
                               "  if (digitalRead(IR_SENSOR_PIN) == LOW) { // Track line disappeared (crack)\n" +
                               "    haltMotors();\n" +
                               "    String coordinates = readGPS();\n" +
                               "    sendGSMAlert(coordinates);\n" +
                               "    delay(10000); // Alert timeout\n" +
                               "  }\n" +
                               "}"
        }
    };

    function appendTerminalLine(text, type = 'output') {
        const line = document.createElement('div');
        line.className = `term-line ${type}`;
        line.innerHTML = text;
        termHistory.appendChild(line);
        termConsole.scrollTop = termConsole.scrollHeight; // Auto scroll
    }

    function runSimulatedScript(scriptType) {
        termInput.disabled = true; // Block terminal inputs during run
        
        let steps = [];
        if (scriptType === 'map_declutter') {
            steps = [
                { text: "⏳ Initializing decluttering engine...", type: "system", delay: 300 },
                { text: "🔍 Analyzing map tiles... Found 3 fixed components (Roads, Rivers) and 5 text labels.", type: "output", delay: 700 },
                { text: "⚠️ [OVERLAP CONFLICT] Bounding box collision detected: 'Main Hospital' label intersects with 'State Highway 4' at coordinates (130, 240).", type: "system", delay: 900 },
                { text: "🔄 Invoking offset candidate checks: offset (+0, -10) -> Collides with 'River'! offset (+10, +0) -> Cleared!", type: "output", delay: 800 },
                { text: "✅ Repositioned 'Main Hospital' label to offset (140, 240). Vector shift = 10px.", type: "output", delay: 600 },
                { text: "🔄 Running validation pass 2: Checking remaining 4 labels... No conflicts.", type: "output", delay: 500 },
                { text: "✨ CONVERGENCE ACHIEVED: Map overlap conflicts successfully resolved in 2 iterations.", type: "system", delay: 600 },
                { text: "📊 Final execution statistics: Success Rate: 100%, Shift Distance: 10px, Render output: 'declutter_demo.png' saved.", type: "output", delay: 400 }
            ];
        } else if (scriptType === 'zyro_hr') {
            steps = [
                { text: "⏳ Loading local files from directory: ./hr_docs/ ...", type: "system", delay: 400 },
                { text: "📄 Found 3 policies: leave_policy.pdf, benefits.pdf, conduct.txt.", type: "output", delay: 600 },
                { text: "⚡ Chunking documents... Created 42 sub-chunks. Overlap parameter: 80 words.", type: "output", delay: 800 },
                { text: "🧬 Running sentence-transformers all-MiniLM-L6-v2 (384 dimensions)... Embeddings generated successfully.", type: "system", delay: 900 },
                { text: "⚡ Indexing database: FAISS vector space constructed. Mode: Cosine similarity.", type: "output", delay: 500 },
                { text: "💬 User Input Received: 'How do I claim medical reimbursement?'", type: "system", delay: 700 },
                { text: "🔍 Searching FAISS index... Retrieved top 3 matching chunks. Max similarity score: 0.84", type: "output", delay: 600 },
                { text: "🧠 Passing chunks as context to Claude model for grounded synthesis...", type: "system", delay: 800 },
                { text: "🤖 [Claude LLM]: Based on benefits_handbook.pdf (Sec. 5), claims can be submitted via the HR portal under 'My Claims' with receipts. The annual allowance is INR 25,000.", type: "output", delay: 900 },
                { text: "✅ Sources Cited: benefits_handbook.pdf#page=4 (Confidence Score: 94%)", type: "system", delay: 300 }
            ];
        } else if (scriptType === 'railways_detector') {
            steps = [
                { text: "🔌 Initializing hardware connections... Arduino Uno board active.", type: "system", delay: 400 },
                { text: "🛰️ Calibrating sensors: IR line tracking -> OK, Ultrasonic HC-SR04 -> OK.", type: "output", delay: 600 },
                { text: "📡 Establishing cellular communication link (GSM SIM800L)... Connection verified. Signal: Good.", type: "output", delay: 700 },
                { text: "🛰️ Establishing satellite coordinates link (GPS GY-NEO6MV2)... Satellite locked.", type: "system", delay: 800 },
                { text: "🤖 Robot Mode: AUTOMATED. Motor drivers set to forward speed 130.", type: "output", delay: 500 },
                { text: "⚠️ [ALERT] Digital PIN D2 (IR Tracking Sensor) returned LOW. Track crack/gap detected!", type: "system", delay: 1000 },
                { text: "🛑 Interrupting motor controls. L298N Motor Driver set to (0,0,0,0). Robot HALTED.", type: "output", delay: 400 },
                { text: "🛰️ Reading GPS receiver state... Coordinates found: 17.385045 N, 78.486671 E (Hyderabad, India)", type: "output", delay: 700 },
                { text: "📧 Formatting emergency SMS payload... Sending to control center...", type: "system", delay: 600 },
                { text: "💬 SIM800L: 'ALERT: Track fracture found at Lat:17.3850, Lon:78.4867. Robot stopped safely.' -> STATUS: SMS SENT SUCCESS.", type: "output", delay: 800 }
            ];
        }

        let currentStep = 0;
        function executeStep() {
            if (currentStep < steps.length) {
                appendTerminalLine(steps[currentStep].text, steps[currentStep].type);
                setTimeout(executeStep, steps[currentStep].delay);
                currentStep++;
            } else {
                termInput.disabled = false; // Re-enable input
                termInput.focus();
            }
        }
        executeStep();
    }

    function processCommand(cmdText) {
        appendTerminalLine(`tanisha@hyderabad:~$ ${cmdText}`, 'cmd-echo');
        
        const trimmed = cmdText.trim();
        if (trimmed === '') {
            return;
        }

        const args = trimmed.split(' ');
        const primaryCmd = args[0].toLowerCase();
        
        if (primaryCmd === 'help') {
            appendTerminalLine(termCommands.help);
        } else if (primaryCmd === 'ls') {
            appendTerminalLine(termCommands.ls);
        } else if (primaryCmd === 'whoami') {
            appendTerminalLine(termCommands.whoami);
        } else if (primaryCmd === 'clear') {
            termHistory.innerHTML = '';
        } else if (primaryCmd === 'cat') {
            if (args.length < 2) {
                appendTerminalLine("Error: cat requires a file name. Example: <span class='term-highlight'>cat map_declutter</span>", "system");
            } else {
                const target = args[1].toLowerCase().replace('.py', '').replace('.ino', '').replace('.jsx', '').replace('.js', '').replace('.tsx', '');
                if (target === 'map_declutter') {
                    appendTerminalLine(`<pre style="font-family: var(--font-mono); font-size: 0.8rem; line-height: 1.4; color: #a7f3d0; margin-top:0.5rem; text-align:left;">${termCommands.cat.map_declutter}</pre>`);
                } else if (target === 'zyro_hr' || target === 'zyro-hr-helpdesk') {
                    appendTerminalLine(`<pre style="font-family: var(--font-mono); font-size: 0.8rem; line-height: 1.4; color: #a7f3d0; margin-top:0.5rem; text-align:left;">${termCommands.cat.zyro_hr}</pre>`);
                } else if (target === 'railways_detector' || target === 'railways_crack_detection') {
                    appendTerminalLine(`<pre style="font-family: var(--font-mono); font-size: 0.8rem; line-height: 1.4; color: #a7f3d0; margin-top:0.5rem; text-align:left;">${termCommands.cat.railways_detector}</pre>`);
                } else {
                    appendTerminalLine(`Error: File '${args[1]}' not found or has no preview. Try <span class='term-highlight'>cat map_declutter</span>`, "system");
                }
            }
        } else if (primaryCmd === 'run') {
            if (args.length < 2) {
                appendTerminalLine("Error: run requires a script name. Example: <span class='term-highlight'>run map_declutter</span>", "system");
            } else {
                const target = args[1].toLowerCase().replace('.py', '').replace('.ino', '');
                if (target === 'map_declutter') {
                    runSimulatedScript('map_declutter');
                } else if (target === 'zyro_hr' || target === 'zyro-hr-helpdesk') {
                    runSimulatedScript('zyro_hr');
                } else if (target === 'railways_detector' || target === 'railways_crack_detection') {
                    runSimulatedScript('railways_detector');
                } else {
                    appendTerminalLine(`Error: Script '${args[1]}' not executable. Options: map_declutter, zyro_hr, railways_detector`, "system");
                }
            }
        } else {
            appendTerminalLine(`Command not found: '${primaryCmd}'. Type <span class='term-highlight'>help</span> for valid commands.`, "system");
        }
    }

    if (termInput) {
        termInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                const val = termInput.value;
                processCommand(val);
                termInput.value = '';
            }
        });

        // Click wrapper to focus input
        termConsole.addEventListener('click', () => {
            termInput.focus();
        });
    }

    // Quick Command buttons
    termQuickBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const cmd = btn.getAttribute('data-cmd');
            processCommand(cmd);
        });
    });

});
