// script.js - Professional Interactive Features (Local Storage Persistence)
// Comments and visitor count are saved permanently in localStorage

document.addEventListener('DOMContentLoaded', () => {
    initCustomCursor();
    initActiveNavLinks();
    initDiscordProfileLocal();
    initVisitorCounter();      // Persistent visitor counter
    initCommentsSystem();      // Persistent comments system
    initSkillCardsAnimation();
    initServiceCardsTooltip();
    initScrollReveal();
    initParticles();
    initTypingEffect();
    initHoverGlowEffect();
    initCopyEmailButton();
    initInspireButton();
});

function initCustomCursor() {
    const cursor = document.getElementById('cursor');
    if (!cursor) return;
    
    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    });
    
    const interactive = document.querySelectorAll('a, button, .skill-card, .service-card, .project-card, .sidebar-link, .btn');
    interactive.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.style.transform = 'translate(-50%, -50%) scale(2)';
            cursor.style.background = '#fff';
            cursor.style.mixBlendMode = 'difference';
        });
        el.addEventListener('mouseleave', () => {
            cursor.style.transform = 'translate(-50%, -50%) scale(1)';
            cursor.style.background = '#3b82f6';
            cursor.style.mixBlendMode = 'normal';
        });
    });
}

function initActiveNavLinks() {
    const sections = document.querySelectorAll('.content-card');
    const navLinks = document.querySelectorAll('.sidebar-link');
    
    function updateActiveLink() {
        let current = '';
        const scrollPosition = window.scrollY + 150;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            const href = link.getAttribute('href').substring(1);
            if (href === current) {
                link.classList.add('active');
            }
        });
    }
    
    window.addEventListener('scroll', updateActiveLink);
    updateActiveLink();
}

function initDiscordProfileLocal() {
    const avatarImg = document.getElementById('discord-avatar-img');
    const displayName = document.getElementById('discord-displayname');
    const tagSpan = document.getElementById('discord-tag');
    const bioSpan = document.getElementById('discord-bio');
    const dateSpan = document.getElementById('discord-date');
    const bannerImg = document.getElementById('discord-banner-img');
    
    if (avatarImg) {
        avatarImg.src = 'image/Avatar.png';
        avatarImg.alt = 'Discord Avatar';
    }
    
    if (bannerImg) {
        bannerImg.src = 'image/Bannar.png';
        bannerImg.alt = 'Discord Banner';
    }
    
    if (displayName) displayName.textContent = 'Only 999';
    if (tagSpan) tagSpan.textContent = '.only999';
    if (bioSpan) bioSpan.textContent = '🚀 Web Developer | Discord Bot Creator | UI/UX Designer';
    if (dateSpan) dateSpan.textContent = 'January 2023';
}

// ========== PERSISTENT VISITOR COUNTER ==========
function initVisitorCounter() {
    const counterSpan = document.getElementById('visitorCount');
    if (!counterSpan) return;
    
    // Get stored visitor count or initialize to 0
    let visitorCount = localStorage.getItem('portfolioVisitorCount');
    
    if (visitorCount === null) {
        visitorCount = 0;
        localStorage.setItem('portfolioVisitorCount', visitorCount);
    } else {
        visitorCount = parseInt(visitorCount);
    }
    
    // Check if this session has already been counted
    const hasVisitedThisSession = sessionStorage.getItem('hasVisitedThisSession');
    
    if (!hasVisitedThisSession) {
        // New visit: increment counter
        visitorCount++;
        localStorage.setItem('portfolioVisitorCount', visitorCount);
        sessionStorage.setItem('hasVisitedThisSession', 'true');
    }
    
    // Display the count with animation
    animateNumber(counterSpan, 0, visitorCount, 800);
}

function animateNumber(element, start, end, duration) {
    const range = end - start;
    const increment = range / (duration / 16);
    let current = start;
    const startTime = performance.now();
    
    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(1, elapsed / duration);
        const value = Math.floor(start + (range * progress));
        element.textContent = value;
        
        if (progress < 1) {
            requestAnimationFrame(update);
        } else {
            element.textContent = end;
        }
    }
    
    requestAnimationFrame(update);
}

// ========== PERSISTENT COMMENTS SYSTEM (FIXED) ==========
function initCommentsSystem() {
    const commentsList = document.getElementById('commentsList');
    const submitBtn = document.getElementById('submitCommentBtn');
    const authorInput = document.getElementById('commentAuthor');
    const contentInput = document.getElementById('commentContent');
    const statusSpan = document.getElementById('commentsStatus');
    
    if (!commentsList) return;
    
    // Load comments from localStorage
    let comments = [];
    
    function loadComments() {
        const storedComments = localStorage.getItem('portfolioComments');
        if (storedComments) {
            comments = JSON.parse(storedComments);
        } else {
            // Default comments for initial display
            comments = [
                {
                    id: Date.now() - 86400000,
                    author: 'Alex',
                    content: 'Amazing portfolio! Love the design 💙',
                    date: new Date(Date.now() - 86400000).toISOString()
                },
                {
                    id: Date.now() - 7200000,
                    author: 'Taylor',
                    content: 'Great work! The UI is stunning ✨',
                    date: new Date(Date.now() - 7200000).toISOString()
                }
            ];
            localStorage.setItem('portfolioComments', JSON.stringify(comments));
        }
        renderComments();
    }
    
    function renderComments() {
        if (!commentsList) return;
        
        if (comments.length === 0) {
            commentsList.innerHTML = '<li style="text-align:center; color:#7c85a6; padding:20px;">✨ No comments yet. Be the first! ✨</li>';
            return;
        }
        
        // Show newest comments first (reverse order)
        const sortedComments = [...comments].reverse();
        
        commentsList.innerHTML = sortedComments.map(comment => `
            <li class="comment-item" style="animation: fadeInUp 0.3s ease">
                <div class="comment-header">
                    <span class="comment-author">👤 ${escapeHtml(comment.author)}</span>
                    <span class="comment-date">📅 ${formatDate(comment.date)}</span>
                </div>
                <div class="comment-text">💬 ${escapeHtml(comment.content)}</div>
            </li>
        `).join('');
    }
    
    function addComment(author, content) {
        if (!author.trim() || !content.trim()) {
            if (statusSpan) {
                statusSpan.textContent = '⚠️ Please enter both name and message.';
                statusSpan.style.color = '#ff6b6b';
                setTimeout(() => { if(statusSpan) statusSpan.textContent = ''; }, 3000);
            }
            return false;
        }
        
        const newComment = {
            id: Date.now(),
            author: author.trim().substring(0, 50),
            content: content.trim().substring(0, 500),
            date: new Date().toISOString()
        };
        
        comments.push(newComment);
        localStorage.setItem('portfolioComments', JSON.stringify(comments));
        renderComments();
        
        if (statusSpan) {
            statusSpan.textContent = '✅ Comment added successfully!';
            statusSpan.style.color = '#4caf50';
            setTimeout(() => { if(statusSpan) statusSpan.textContent = ''; }, 3000);
        }
        
        return true;
    }
    
    // Handle submit button click
    if (submitBtn) {
        // Remove any existing event listeners to prevent duplicates
        const newSubmitBtn = submitBtn.cloneNode(true);
        submitBtn.parentNode.replaceChild(newSubmitBtn, submitBtn);
        
        newSubmitBtn.addEventListener('click', () => {
            const author = authorInput ? authorInput.value : '';
            const content = contentInput ? contentInput.value : '';
            
            if (addComment(author, content)) {
                if (authorInput) authorInput.value = '';
                if (contentInput) contentInput.value = '';
            }
        });
    }
    
    // Allow Enter key in textarea to submit (Ctrl+Enter or Cmd+Enter)
    if (contentInput) {
        contentInput.addEventListener('keydown', (e) => {
            if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
                e.preventDefault();
                const submit = document.getElementById('submitCommentBtn');
                if (submit) submit.click();
            }
        });
    }
    
    // Load existing comments on init
    loadComments();
}

function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
}

function formatDate(isoString) {
    const date = new Date(isoString);
    const now = new Date();
    const diff = now - date;
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    
    if (days === 0) return 'Today';
    if (days === 1) return 'Yesterday';
    if (days < 7) return `${days} days ago`;
    if (days < 30) return `${Math.floor(days / 7)} weeks ago`;
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

function initSkillCardsAnimation() {
    const cards = document.querySelectorAll('.skill-card');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                entry.target.style.transition = 'all 0.5s ease';
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 });
    
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        observer.observe(card);
    });
}

function initServiceCardsTooltip() {
    const cards = document.querySelectorAll('.service-card');
    cards.forEach((card, index) => {
        const titles = ['Web Development', 'SEO & Performance', 'Cloud Solutions'];
        const title = titles[index] || 'Service';
        card.setAttribute('data-title', title);
        card.addEventListener('click', () => {
            // Ripple effect
            const ripple = document.createElement('span');
            ripple.classList.add('ripple');
            ripple.style.position = 'absolute';
            ripple.style.borderRadius = '50%';
            ripple.style.background = 'rgba(59, 130, 246, 0.4)';
            ripple.style.transform = 'scale(0)';
            ripple.style.animation = 'ripple 0.6s linear';
            ripple.style.pointerEvents = 'none';
            card.style.position = 'relative';
            card.style.overflow = 'hidden';
            card.appendChild(ripple);
            
            const rect = card.getBoundingClientRect();
            const x = rect.width / 2;
            const y = rect.height / 2;
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.style.width = '100px';
            ripple.style.height = '100px';
            ripple.style.marginLeft = '-50px';
            ripple.style.marginTop = '-50px';
            
            setTimeout(() => ripple.remove(), 600);
            
            alert(`🔧 ${title}\n\nContact me for professional services!\n📧 Email: nexus@devstudio.com\n💬 Discord: nexus.dev`);
        });
    });
}

// Add ripple animation to styles dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

function initScrollReveal() {
    const elements = document.querySelectorAll('.content-card, .skill-card, .service-card, .project-card, .stats');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
    
    elements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s cubic-bezier(0.2, 0.9, 0.4, 1.1), transform 0.6s ease';
        observer.observe(el);
    });
}

function initParticles() {
    const particlesDiv = document.querySelector('.particles');
    if (!particlesDiv) return;
    
    // Clear existing particles (keep the pseudo-elements)
    const existingParticles = particlesDiv.querySelectorAll('.dynamic-particle');
    existingParticles.forEach(p => p.remove());
    
    for (let i = 0; i < 60; i++) {
        const particle = document.createElement('div');
        particle.classList.add('dynamic-particle');
        particle.style.position = 'absolute';
        particle.style.width = Math.random() * 3 + 1 + 'px';
        particle.style.height = particle.style.width;
        particle.style.background = `rgba(59, 130, 246, ${Math.random() * 0.3 + 0.1})`;
        particle.style.borderRadius = '50%';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animation = `floatParticle ${Math.random() * 20 + 10}s linear infinite`;
        particle.style.animationDelay = Math.random() * 15 + 's';
        particle.style.pointerEvents = 'none';
        particlesDiv.appendChild(particle);
    }
}

function initTypingEffect() {
    const subtitle = document.querySelector('.profile-subtitle');
    if (!subtitle) return;
    
    const originalText = subtitle.textContent;
    const texts = ['🚀 Full Stack Architect', '✨ UI/UX Enthusiast', '💻 Discord Bot Creator', '⚡ Open Source Contributor', '🎨 Creative Developer'];
    let index = 0;
    
    setInterval(() => {
        index = (index + 1) % texts.length;
        subtitle.style.opacity = '0';
        subtitle.style.transition = 'opacity 0.3s ease';
        setTimeout(() => {
            subtitle.textContent = texts[index];
            subtitle.style.opacity = '1';
        }, 300);
    }, 3500);
}

function initHoverGlowEffect() {
    const cards = document.querySelectorAll('.skill-card, .service-card, .project-card');
    
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = ((e.clientX - rect.left) / rect.width) * 100;
            const y = ((e.clientY - rect.top) / rect.height) * 100;
            card.style.setProperty('--mouse-x', `${x}%`);
            card.style.setProperty('--mouse-y', `${y}%`);
        });
    });
}

function initCopyEmailButton() {
    const copyBtn = document.getElementById('copyEmailBtn');
    if (!copyBtn) return;
    
    copyBtn.addEventListener('click', async () => {
        const email = 'nexus@devstudio.com';
        try {
            await navigator.clipboard.writeText(email);
            const originalText = copyBtn.innerHTML;
            copyBtn.innerHTML = '<i class="fas fa-check"></i> Copied!';
            setTimeout(() => {
                copyBtn.innerHTML = originalText;
            }, 2000);
        } catch (err) {
            alert('Could not copy email. You can manually copy: ' + email);
        }
    });
}

function initInspireButton() {
    const inspireBtn = document.getElementById('visitBtn');
    if (!inspireBtn) return;
    
    const messages = [
        '✨ You are amazing! Keep coding! ✨',
        '🚀 Every great developer was once a beginner! 🚀',
        '💡 Innovation distinguishes between a leader and a follower. 💡',
        '🎯 Stay focused and keep pushing boundaries! 🎯',
        '🌟 Your potential is endless! 🌟'
    ];
    
    inspireBtn.addEventListener('click', () => {
        const randomMessage = messages[Math.floor(Math.random() * messages.length)];
        const statusSpan = document.getElementById('commentsStatus');
        if (statusSpan) {
            statusSpan.textContent = randomMessage;
            statusSpan.style.color = '#3b82f6';
            statusSpan.style.background = 'rgba(59, 130, 246, 0.1)';
            statusSpan.style.padding = '8px 16px';
            statusSpan.style.borderRadius = '40px';
            statusSpan.style.display = 'inline-block';
            setTimeout(() => {
                statusSpan.textContent = '';
                statusSpan.style.background = '';
                statusSpan.style.padding = '';
            }, 3000);
        } else {
            alert(randomMessage);
        }
    });
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href === '#') return;
        
        const target = document.querySelector(href);
        if (target) {
            e.preventDefault();
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Page load animation
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});
