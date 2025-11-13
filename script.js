        // Initialize
        let darkMode = false;
        let currentTestimonial = 0;
        let bugVisible = false;


        const projects = {
            1: {
                title: "E-commerce App Testing",
                description: "Comprehensive testing of a full-stack e-commerce application including functional, performance, and security testing.",
                approach: "Implemented a hybrid testing approach combining manual exploratory testing with automated regression tests using Selenium WebDriver. Created detailed test cases covering user journeys from product discovery to checkout.",
                tools: ["Selenium", "JIRA", "Postman", "JMeter"]
            },
            2: {
                title: "Bug Tracking Demo",
                description: "Developed a custom bug tracking system with automated issue detection and reporting capabilities.",
                approach: "Designed and implemented a bug tracking system that integrates with CI/CD pipelines to automatically detect and report issues. Created custom dashboards for visualization of bug metrics.",
                tools: ["React", "Node.js", "MongoDB", "Docker"]
            },
            3: {
                title: "API Testing Framework",
                description: "Built a robust API testing framework for RESTful services with automated test execution and reporting.",
                approach: "Developed a modular API testing framework using REST Assured with data-driven testing capabilities. Implemented test data management and detailed HTML reporting.",
                tools: ["REST Assured", "TestNG", "Maven", "Jenkins"]
            }
        };

        // Hide loading screen after page load
        window.addEventListener('load', () => {
            setTimeout(() => {
                document.getElementById('loadingScreen').style.display = 'none';
                initializeAnimations();
            }, 2000);
        });

        // Theme toggle
        document.getElementById('themeToggle').addEventListener('click', () => {
            darkMode = !darkMode;
            document.documentElement.classList.toggle('dark');
        });

        // Typewriter effect
        function typeWriter() {
            const texts = ["I'm Deepak S — Software Test Engineer", "Automation Enthusiast"];
            let textIndex = 0;
            let charIndex = 0;
            let isDeleting = false;

            function type() {
                const currentText = texts[textIndex];
                const typewriterElement = document.getElementById('typewriterText');

                if (isDeleting) {
                    typewriterElement.textContent = currentText.substring(0, charIndex - 1);
                    charIndex--;
                } else {
                    typewriterElement.textContent = currentText.substring(0, charIndex + 1);
                    charIndex++;
                }

                if (!isDeleting && charIndex === currentText.length) {
                    isDeleting = true;
                    setTimeout(type, 2000);
                } else if (isDeleting && charIndex === 0) {
                    isDeleting = false;
                    textIndex = (textIndex + 1) % texts.length;
                    setTimeout(type, 500);
                } else {
                    setTimeout(type, isDeleting ? 50 : 100);
                }
            }

            type();
        }

        // Particle background
        function createParticles() {
            const container = document.getElementById('particleContainer');
            for (let i = 0; i < 20; i++) {
                const particle = document.createElement('div');
                particle.className = 'particle';
                particle.style.left = Math.random() * 100 + '%';
                particle.style.animationDelay = Math.random() * 10 + 's';
                particle.innerHTML = ['🐛', '🔍', '✅', '📊', '⚙️'][Math.floor(Math.random() * 5)];
                container.appendChild(particle);
            }
        }

        // Skill bars animation
        function animateSkillBars() {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const skillBar = entry.target;
                        const width = skillBar.getAttribute('data-width');
                        skillBar.style.width = width + '%';
                    }
                });
            });

            document.querySelectorAll('.skill-bar').forEach(bar => {
                observer.observe(bar);
            });
        }


        // Auto-rotate testimonials
        function rotateTestimonials() {
            setInterval(() => {
                currentTestimonial = (currentTestimonial + 1) % testimonials.length;
                showTestimonial(currentTestimonial);
            }, 5000);
        }

        // Contact form
        function handleContactForm(event) {
            event.preventDefault();

            // Simulate form submission
            const form = document.getElementById('contactForm');
            const successMessage = document.getElementById('formSuccess');

            // Show success message
            successMessage.classList.remove('hidden');
            form.reset();

            // Hide success message after 5 seconds
            setTimeout(() => {
                successMessage.classList.add('hidden');
            }, 5000);
        }

        // Project modal
        function openProjectModal(projectId) {
            const modal = document.getElementById('projectModal');
            const project = projects[projectId];

            document.getElementById('modalTitle').textContent = project.title;
            document.getElementById('modalDescription').textContent = project.description;
            document.getElementById('modalApproach').textContent = project.approach;

            const toolsContainer = document.getElementById('modalTools');
            toolsContainer.innerHTML = '';
            project.tools.forEach(tool => {
                const span = document.createElement('span');
                span.className = 'px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-300 rounded-full text-sm';
                span.textContent = tool;
                toolsContainer.appendChild(span);
            });

            modal.classList.remove('hidden');
        }

        function closeProjectModal() {
            document.getElementById('projectModal').classList.add('hidden');
        }

        // Download resume
        function downloadResume() {
            const link = document.createElement('a');
            link.href = 'https://drive.google.com/uc?export=download&id=1ipxhFNeErxwkyGJiUntUu363ysQqb4ay';
            link.download = 'Deepak_S_Resume.pdf'; // name for saving
            link.click();
        }


        // Scroll to top
        function scrollToTop() {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        // Show/hide scroll to top button
        window.addEventListener('scroll', () => {
            const scrollButton = document.getElementById('scrollTop');
            if (window.scrollY > 300) {
                scrollButton.classList.remove('hidden');
            } else {
                scrollButton.classList.add('hidden');
            }
        });

        // Easter egg bug
        document.addEventListener('keydown', (e) => {
            if (e.key === 'b' && e.ctrlKey) {
                bugVisible = !bugVisible;
                const bug = document.getElementById('bugEasterEgg');
                if (bugVisible) {
                    bug.classList.remove('hidden');
                    moveBug();
                } else {
                    bug.classList.add('hidden');
                }
            }
        });

        function moveBug() {
            if (!bugVisible) return;

            const bug = document.getElementById('bugEasterEgg');
            bug.style.left = Math.random() * (window.innerWidth - 50) + 'px';
            bug.style.top = Math.random() * (window.innerHeight - 50) + 'px';

            setTimeout(moveBug, 2000);
        }

        // Initialize all animations
        function initializeAnimations() {
            typeWriter();
            createParticles();
            animateSkillBars();
            rotateTestimonials();

            // Add fade-in animation to elements
            const observerOptions = {
                threshold: 0.1,
                rootMargin: '0px 0px -50px 0px'
            };

            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                    }
                });
            }, observerOptions);

            document.querySelectorAll('.fade-in').forEach(el => {
                el.style.opacity = '0';
                el.style.transform = 'translateY(20px)';
                el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
                observer.observe(el);
            });
        }

        // Close modal on escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                closeProjectModal();
            }
        });

        // Close modal on background click
        document.getElementById('projectModal').addEventListener('click', (e) => {
            if (e.target.id === 'projectModal') {
                closeProjectModal();
            }
        });