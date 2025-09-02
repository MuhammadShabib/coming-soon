        // Theme toggle functionality
        function toggleTheme() {
            const body = document.body;
            const themeToggle = document.querySelector('.theme-toggle');
            
            if (body.classList.contains('dark')) {
                body.classList.remove('dark');
                body.classList.add('light');
                themeToggle.innerHTML = '<i class="fas fa-sun"></i> حالت روشن';
            } else {
                body.classList.remove('light');
                body.classList.add('dark');
                themeToggle.innerHTML = '<i class="fas fa-moon"></i> حالت تاریک';
            }
        }

        // Set launch date (30 days from now) - calculate once when page loads
        const launchDate = new Date();
        launchDate.setDate(launchDate.getDate() + 30);
        
        // Countdown timer functionality
        function updateCountdown() {
            const now = new Date().getTime();
            const distance = launchDate.getTime() - now;
            
            const days = Math.floor(distance / (1000 * 60 * 60 * 24));
            const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((distance % (1000 * 60)) / 1000);
            
            document.getElementById('days').textContent = days.toString().padStart(2, '0');
            document.getElementById('hours').textContent = hours.toString().padStart(2, '0');
            document.getElementById('minutes').textContent = minutes.toString().padStart(2, '0');
            document.getElementById('seconds').textContent = seconds.toString().padStart(2, '0');
            
            if (distance < 0) {
                document.querySelector('.countdown').innerHTML = '<h2>🎉 ما آماده‌ایم! 🎉</h2>';
            }
        }

        // Email notification handler
        function handleNotify(event) {
            event.preventDefault();
            const email = event.target.querySelector('.email-input').value;
            
            // Simulate successful subscription
            alert(`متشکرم! ما در آدرس ${email} به شما اطلاع خواهیم داد! 🚀`);
            event.target.reset();
        }

        // Animate particles
        function animateParticles() {
            const particles = document.querySelectorAll('.particle');
            particles.forEach(particle => {
                const randomX = Math.random() * window.innerWidth;
                const randomY = Math.random() * window.innerHeight;
                particle.style.left = randomX + 'px';
                particle.style.top = randomY + 'px';
            });
        }

        // Initialize
        updateCountdown();
        setInterval(updateCountdown, 1000);
        
        // Rearrange particles every 10 seconds
        setInterval(animateParticles, 10000);
        
        // Add some interactive sparkle effect on mouse move
        document.addEventListener('mousemove', (e) => {
            if (Math.random() > 0.95) {
                const sparkle = document.createElement('div');
                sparkle.className = 'particle';
                sparkle.style.left = e.clientX + 'px';
                sparkle.style.top = e.clientY + 'px';
                sparkle.style.animation = 'float 2s ease-out forwards';
                document.body.appendChild(sparkle);
                
                setTimeout(() => {
                    sparkle.remove();
                }, 2000);
            }
        });