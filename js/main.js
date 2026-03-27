document.addEventListener("DOMContentLoaded", function() {
    
    // 1. Initialize Animations
    initAnimations();

    // 2. Load Members
    if (typeof membersData !== 'undefined') {
        renderMembersByTeam(membersData);
    } else {
        console.error("Error: membersData not found.");
    }

    // 3. Load Events
    if (typeof eventsData !== 'undefined') {
        renderEvents(eventsData);
    } else {
        console.error("Error: eventsData not found.");
    }

    // Re-trigger animations for new content
    initAnimations();

    // --- FUNCTIONS ---

    function createMemberCard(member) {
        // Timeline HTML Structure
        const experienceHtml = member.experiences.slice(0, 4).map(exp => 
            `<li class="experience-item">${exp}</li>`
        ).join('');

        return `
            <div class="member-card reveal">
                <div class="member-header">
                    <img src="images/${member.nickname}.png" alt="${member.nickname}" class="member-img">
                    <div class="member-info">
                        <div class="member-name">${member.nickname}</div>
                        <div class="member-role">${member.role}</div>
                        <div class="member-edu">
                            ${member.year}<br>
                            ${member.university}
                        </div>
                    </div>
                </div>
                <div class="member-body">
                    <span class="exp-header">Past Experience</span>
                    <ul class="experience-list">
                        ${experienceHtml}
                    </ul>
                    
                    <div class="member-connect">
                        <a href="${member.linkedin}" target="_blank">Connect: LinkedIn &rarr;</a>
                    </div>
                </div>
            </div>
        `;
    }

    function renderMembersByTeam(members) {
        const container = document.getElementById('team-sections-container');
        const teamOrder = [
            "Wealth Management Team",
            "Investment Solutions Team",
            "Macro & Market Research Team"
        ];
        let fullHtml = '';

        teamOrder.forEach(teamName => {
            const teamMembers = members.filter(m => m.team === teamName);
            if (teamMembers.length > 0) {
                const cardsHtml = teamMembers.map(member => createMemberCard(member)).join('');
                fullHtml += `
                    <div class="team-group">
                        <h3 class="team-title reveal">${teamName}</h3>
                        <div class="member-grid">
                            ${cardsHtml}
                        </div>
                    </div>
                `;
            }
        });
        container.innerHTML = fullHtml;
    }

    function renderEvents(events) {
        const container = document.getElementById('events-container');
        let html = '';

        events.forEach(event => {
            let speakerHtml = '';
            
            // Build Speaker Info
            if (event.speakersList) {
                const listItems = event.speakersList.map(s => `<li style="margin-bottom:3px;">• ${s}</li>`).join('');
                speakerHtml = `
                    <div style="padding-top:1rem; border-top:1px solid #eee;">
                        <strong style="color:var(--theme-navy); font-size:0.9rem;">Speakers:</strong>
                        <ul style="font-size:0.9rem; color:var(--text-dark); margin-top:5px; list-style:none;">
                            ${listItems}
                        </ul>
                    </div>
                `;
            } else if (event.speakerName) {
                speakerHtml = `
                    <div style="padding-top:1rem; border-top:1px solid #eee;">
                        <strong style="color:var(--theme-navy); font-size:0.9rem;">Speaker:</strong>
                        <div style="color:var(--text-dark);">${event.speakerName}</div>
                        <div style="font-size:0.85rem; color:var(--theme-slate);">${event.speakerRole}</div>
                    </div>
                `;
            }

            // Using clean text for the company name instead of a logo
            let visualHtml = `<h3 style="font-family: 'Playfair Display', serif; font-size: 2.2rem; margin-bottom: 5px;">${event.company}</h3>`;

            html += `
                <div class="event-feature reveal">
                    <div class="event-img">
                        ${visualHtml}
                        <p style="opacity:0.8; margin-top:5px; text-transform:uppercase; font-size:0.8rem; letter-spacing:1px; font-family: 'Inter', sans-serif;">${event.category}</p>
                    </div>
                    <div class="event-info">
                        <span class="event-date">${event.date}</span>
                        <h3 style="color:var(--theme-navy); margin-bottom:1rem; font-size: 1.5rem;">${event.title}</h3>
                        <p style="color:var(--theme-slate); margin-bottom:1.5rem;">${event.description}</p>
                        ${speakerHtml}
                        <a href="${event.link}" target="_blank" class="event-link-btn">View Event &rarr;</a>
                    </div>
                </div>
            `;
        });
        container.innerHTML = html;
    }

    function initAnimations() {
        const observerOptions = { root: null, rootMargin: '0px', threshold: 0.1 };
        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        const hiddenElements = document.querySelectorAll('.reveal');
        hiddenElements.forEach((el) => {
            if (!el.classList.contains('active')) observer.observe(el);
        });
    }
});

function toggleMenu() {
    const nav = document.querySelector('.nav-links');
    nav.classList.toggle('active');
}