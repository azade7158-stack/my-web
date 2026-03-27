// script.js - Professional Interactive Features (Local Only - No External APIs)
// All data is stored locally, no external API calls

document.addEventListener('DOMContentLoaded', () => {
    initCustomCursor();
    initActiveNavLinks();
    initDiscordProfileLocal();
    initVisitorCounter();
    initCommentsSystem();
    initSkillCardsAnimation();
    initServiceCardsTooltip();
    initScrollReveal();
    initParticles();
    initTypingEffect();
    initHoverGlowEffect();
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
            cursor.style.background = '#a259ff';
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

function initVisitorCounter() {
    const counterSpan = document.getElementById('visitorCount');
    if (!counterSpan) return;
    
    localStorage.removeItem('visitorCount');
    sessionStorage.removeItem('hasVisited');
    
    let count = 0;
    localStorage.setItem('visitorCount', count);
    
    animateNumber(counterSpan, 0, count, 1000);
}

function animateNumber(element, start, end, duration) {
    const range = end - start;
    const increment = range / (duration / 16);
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= end) {
            element.textContent = Math.floor(end);
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 16);
}

function initCommentsSystem() {
    const commentsList = document.getElementById('commentsList');
    const commentForm = document.getElementById('commentForm');
    const statusSpan = document.getElementById('commentsStatus');
    
    if (!commentsList) return;
    
    let comments = [];
    
    function loadComments() {
        localStorage.setItem('portfolioComments', JSON.stringify([]));
        comments = [];
        renderComments();
    }
    
    function renderComments() {
        if (!commentsList) return;
        
        if (comments.length === 0) {
            commentsList.innerHTML = '<li style="text-align:center; color:#6e6e86;">✨ No comments yet. Be the first! ✨</li>';
            return;
        }
        
        commentsList.innerHTML = comments.slice().reverse().map(comment => `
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
        const newComment = {
            id: Date.now(),
            author: author.trim(),
            content: content.trim(),
            date: new Date().toISOString()
        };
        comments.push(newComment);
        localStorage.setItem('portfolioComments', JSON.stringify(comments));
        renderComments();
        
        if (statusSpan) {
            statusSpan.textContent = '✅ Comment added successfully!';
            statusSpan.style.color = '#4caf50';
            setTimeout(() => { 
                if(statusSpan) statusSpan.textContent = ''; 
            }, 3000);
        }
    }
    
    if (commentForm) {
        commentForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const authorInput = document.getElementById('commentAuthor');
            const contentInput = document.getElementById('commentContent');
            
            if (!authorInput.value.trim() || !contentInput.value.trim()) {
                if (statusSpan) {
                    statusSpan.textContent = '⚠️ Please fill in both fields.';
                    statusSpan.style.color = '#ff6b6b';
                }
                return;
            }
            
            addComment(authorInput.value, contentInput.value);
            authorInput.value = '';
            contentInput.value = '';
        });
    }
    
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
    cards.forEach(card => {
        const title = card.getAttribute('data-title');
        if (title) {
            card.setAttribute('title', `✨ Click to learn more about ${title} ✨`);
            card.addEventListener('click', () => {
                const ripple = document.createElement('span');
                ripple.classList.add('ripple');
                card.appendChild(ripple);
                setTimeout(() => ripple.remove(), 500);
                
                alert(`🔧 ${title}\n\nContact me for professional services!\n📧 Email: your-email@example.com\n💬 Discord: .only999`);
            });
        }
    });
}

function initScrollReveal() {
    const elements = document.querySelectorAll('.content-card, .skill-card, .service-card, .project-card, .stats');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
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
    const particlesDiv = document.getElementById('particles');
    if (!particlesDiv) return;
    
    particlesDiv.innerHTML = '';
    
    for (let i = 0; i < 80; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        particle.style.position = 'absolute';
        particle.style.width = Math.random() * 4 + 1 + 'px';
        particle.style.height = particle.style.width;
        particle.style.background = `rgba(162, 89, 255, ${Math.random() * 0.4 + 0.1})`;
        particle.style.borderRadius = '50%';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animation = `floatParticle ${Math.random() * 25 + 15}s linear infinite`;
        particle.style.animationDelay = Math.random() * 20 + 's';
        particle.style.pointerEvents = 'none';
        particlesDiv.appendChild(particle);
    }
}

function initTypingEffect() {
    const subtitle = document.querySelector('.profile-subtitle');
    if (!subtitle) return;
    
    const texts = ['Bots & Web Developer', 'UI/UX Designer', 'Discord Bot Creator', 'Full Stack Developer'];
    let index = 0;
    
    setInterval(() => {
        index = (index + 1) % texts.length;
        subtitle.style.opacity = '0';
        setTimeout(() => {
            subtitle.textContent = texts[index];
            subtitle.style.opacity = '1';
        }, 300);
    }, 3000);
}

function initHoverGlowEffect() {
    const cards = document.querySelectorAll('.skill-card, .service-card, .project-card');
    
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
        });
    });
}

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

window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});