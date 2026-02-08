document.addEventListener('DOMContentLoaded', () => {
    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                window.scrollTo({
                    top: target.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Navbar scroll effect
    const nav = document.querySelector('nav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.style.padding = '1rem 5%';
            nav.style.background = 'rgba(15, 23, 42, 0.95)';
        } else {
            nav.style.padding = '1.5rem 5%';
            nav.style.background = 'rgba(15, 23, 42, 0.8)';
        }
    });

    // Intersection Observer for fade-in animations
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.glass-card, .section-title').forEach(el => {
        el.style.opacity = '0';
        observer.observe(el);
    });

    // Add some dynamic content generation for Jobs (Simulation)
    const jobList = document.querySelector('#jobs .grid');
    if (jobList) {
        const additionalJobs = [
            { company: 'Netflix', title: 'Fullstack Engineer', tags: ['Remote', 'L5', '$250k+'] },
            { company: 'Uber', title: 'Backend Developer', tags: ['On-site', 'High Performance', '$170k+'] }
        ];

        additionalJobs.forEach(job => {
            const jobCard = document.createElement('div');
            jobCard.className = 'glass-card job-card';
            jobCard.innerHTML = `
                <div class="company">${job.company}</div>
                <h3>${job.title}</h3>
                <div class="job-tags">
                    ${job.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
                </div>
                <button class="btn btn-secondary" style="width: 100%;">View Details</button>
            `;
            jobList.appendChild(jobCard);
            observer.observe(jobCard);
        });
    }

    // Theme Toggle Logic
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        const body = document.body;
        const icon = themeToggle.querySelector('i');

        // Check for saved theme
        if (localStorage.getItem('theme') === 'light') {
            body.classList.add('light-mode');
            if (icon) icon.classList.replace('fa-moon', 'fa-sun');
        }

        themeToggle.addEventListener('click', () => {
            body.classList.toggle('light-mode');

            if (body.classList.contains('light-mode')) {
                localStorage.setItem('theme', 'light');
                if (icon) icon.classList.replace('fa-moon', 'fa-sun');
            } else {
                localStorage.setItem('theme', 'dark');
                if (icon) icon.classList.replace('fa-sun', 'fa-moon');
            }
        });
    }
});
