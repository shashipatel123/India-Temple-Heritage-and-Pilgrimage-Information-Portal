document.addEventListener('DOMContentLoaded', () => {
    // --- State Management ---
    let temples = [];
    const API_URL = '/api/temples'; // Use local API endpoint
    const templeGrid = document.getElementById('temple-grid');
    const modal = document.getElementById('temple-modal');
    const modalDetails = document.getElementById('modal-details');
    const closeModal = document.querySelector('.close-modal');
    const themeToggle = document.getElementById('theme-toggle');
    const categoryFilter = document.getElementById('category-filter');
    const searchInput = document.querySelector('.search-input input');
    const searchBtn = document.querySelector('.search-box .btn');

    // --- Fetch Temple Data ---
    async function fetchTemples() {
        try {
            const response = await fetch(API_URL);
            if (!response.ok) throw new Error('API fetch failed');
            temples = await response.json();
            renderTemples(temples);
        } catch (error) {
            console.warn('API error, falling back to static data:', error);
            // Fallback to static JSON file if server is not running
            try {
                const staticResp = await fetch('assets/data/temples.json');
                temples = await staticResp.json();
                renderTemples(temples);
            } catch (staticError) {
                console.error('Static fetch also failed:', staticError);
                templeGrid.innerHTML = '<p class="text-center">Error loading temples. Please check your data source.</p>';
            }
        }
    }

    // --- Render Temples ---
    function renderTemples(data) {
        templeGrid.innerHTML = '';
        if (data.length === 0) {
            templeGrid.innerHTML = '<p class="text-center">No temples found matching your search.</p>';
            return;
        }

        data.forEach(temple => {
            const card = document.createElement('div');
            card.className = 'temple-card';
            card.innerHTML = `
                <div class="card-img">
                    <img src="${temple.image}" alt="${temple.name}" onerror="this.src='https://via.placeholder.com/400x300/fcf6f0/d16422?text=${encodeURIComponent(temple.name)}'">
                    <span class="card-badge">${temple.category}</span>
                </div>
                <div class="card-body">
                    <h3 class="card-title">${temple.name}</h3>
                    <div class="card-location">
                        <i class="fas fa-map-marker-alt"></i>
                        <span>${temple.location}</span>
                    </div>
                    <p class="card-desc">${temple.description}</p>
                    <button class="btn btn-primary btn-sm open-details" data-id="${temple.id}">Discover more</button>
                </div>
            `;
            
            // Add click listener for the whole card
            card.addEventListener('click', (e) => {
                if (!e.target.classList.contains('btn')) {
                    openTempleDetails(temple.id);
                }
            });

            // Add click listener for the button
            card.querySelector('.open-details').addEventListener('click', (e) => {
                e.stopPropagation();
                openTempleDetails(temple.id);
            });

            templeGrid.appendChild(card);
        });
    }

    // --- Temple Details Modal ---
    function openTempleDetails(id) {
        const temple = temples.find(t => t.id === id);
        if (!temple) return;

        modalDetails.innerHTML = `
            <div class="modal-header">
                <img src="${temple.image}" alt="${temple.name}" class="modal-img" onerror="this.src='https://via.placeholder.com/800x400/fcf6f0/d16422?text=${encodeURIComponent(temple.name)}'">
                <h2 class="modal-title">${temple.name}</h2>
                <div class="card-location"><i class="fas fa-map-marker-alt"></i> ${temple.city}, ${temple.state}</div>
                <div class="modal-deity"><i class="fas fa-sun"></i> Central Deity: <strong>${temple.deity}</strong></div>
            </div>
            <div class="modal-info-grid">
                <div class="modal-main-content">
                    <section class="modal-section">
                        <h3><i class="fas fa-history"></i> Historical Significance</h3>
                        <p>${temple.history}</p>
                    </section>
                    <section class="modal-section">
                        <h3><i class="fas fa-om"></i> Rituals & Poojas</h3>
                        <p>${temple.rituals}</p>
                    </section>
                    <section class="modal-section">
                        <h3><i class="fas fa-calendar-alt"></i> Festivals</h3>
                        <p>${temple.festivals}</p>
                    </section>
                </div>
                <div class="modal-side-content">
                    <div class="info-card">
                        <h4><i class="fas fa-clock"></i> Darshan Timings</h4>
                        <p>${temple.timings}</p>
                    </div>
                    <div class="info-card">
                        <h4><i class="fas fa-route"></i> How to Reach</h4>
                        <p>${temple.route}</p>
                    </div>
                    ${temple.facilities ? `
                    <div class="info-card facility-card">
                        <h4><i class="fas fa-bed"></i> Accommodation</h4>
                        <p>${temple.facilities.accommodation}</p>
                    </div>
                    <div class="info-card facility-card">
                        <h4><i class="fas fa-car"></i> Transport</h4>
                        <p>${temple.facilities.transport}</p>
                    </div>
                    <div class="info-card rules-card">
                        <h4><i class="fas fa-exclamation-triangle"></i> Rules & Guidelines</h4>
                        <p>${temple.facilities.rules}</p>
                    </div>
                    ` : ''}
                    <button class="btn btn-primary w-100 add-to-plan">Add to Pilgrimage Plan</button>
                </div>
            </div>
        `;

        // Handle Add to Plan
        modalDetails.querySelector('.add-to-plan').addEventListener('click', () => {
            alert(`OM! ${temple.name} has been added to your spiritual journey plan.`);
        });

        modal.style.display = 'block';
        document.body.style.overflow = 'hidden'; // Prevent scrolling
    }

    // --- Filter & Search ---
    function filterAndSearch() {
        const category = categoryFilter.value;
        const searchTerm = searchInput.value.toLowerCase();

        const filtered = temples.filter(temple => {
            const matchesCategory = category === 'all' || temple.category === category;
            const matchesSearch = 
                temple.name.toLowerCase().includes(searchTerm) || 
                temple.location.toLowerCase().includes(searchTerm) ||
                temple.deity.toLowerCase().includes(searchTerm) ||
                temple.city.toLowerCase().includes(searchTerm) ||
                temple.state.toLowerCase().includes(searchTerm);
            return matchesCategory && matchesSearch;
        });

        renderTemples(filtered);
    }

    // --- Handle Circuit Filtering ---
    // --- Circuit Detail Handlers ---
    const circuitData = {
        'char-dham': {
            name: 'Char Dham Yatra',
            title: 'Journey to the Four Abodes',
            description: 'Established by Adi Shankara in the 8th century, the Char Dham represents the four cardinal points of India and the four ages (Yugas). Completing this circuit is considered a path to Moksha (liberation).',
            shrineList: [
                { name: 'Badrinath (North)', deity: 'Lord Vishnu', state: 'Uttarakhand' },
                { name: 'Dwarka (West)', deity: 'Lord Krishna', state: 'Gujarat' },
                { name: 'Puri (East)', deity: 'Lord Jagannath', state: 'Odisha' },
                { name: 'Rameswaram (South)', deity: 'Lord Shiva', state: 'Tamil Nadu' }
            ],
            image: 'spiritual/Char%20dham%20yatra.jpg',
            significance: 'Spiritual purification and coverage of all corners of the Indian subcontinent.'
        },
        'jyotirlinga': {
            name: '12 Jyotirlingas',
            title: 'The Cosmic Light of Shiva',
            description: 'The Jyotirlingas are highly sacred shrines where Lord Shiva is worshipped as a pillar of light. These 12 locations are spread across India, from Kedarnath in the north to Rameswaram in the south.',
            shrineList: [
                { name: 'Somnath', state: 'Gujarat' },
                { name: 'Mallikarjuna', state: 'Andhra Pradesh' },
                { name: 'Mahakaleshwar', state: 'Madhya Pradesh' },
                { name: 'Omkareshwar', state: 'Madhya Pradesh' },
                { name: 'Kedarnath', state: 'Uttarakhand' },
                { name: 'Bhimashankar', state: 'Maharashtra' },
                { name: 'Kashi Vishwanath', state: 'Uttar Pradesh' },
                { name: 'Trimbakeshwar', state: 'Maharashtra' },
                { name: 'Vaidyanath', state: 'Jharkhand' },
                { name: 'Nageshwar', state: 'Gujarat' },
                { name: 'Ramanathaswamy', state: 'Tamil Nadu' },
                { name: 'Grishneshwar', state: 'Maharashtra' }
            ],
            image: 'spiritual/12%20Jyothi%20lingas.jpg',
            significance: 'Ultimate devotion to Shiva and architectural brilliance of diverse Indian eras.'
        },
        'shaktipeeth': {
            name: '51 Shakti Peethas',
            title: 'Shakti: The Eternal Feminine',
            description: 'Shakti Peethas are shrines where the body parts of Sati fell. They represent the primary centers of Goddess worship (Shaktism) and are spread across India, Nepal, Bangladesh, and Sri Lanka.',
            shrineList: [
                { name: 'Kamakhya Temple', state: 'Assam' },
                { name: 'Kalighat Shakti Peetha', state: 'West Bengal' },
                { name: 'Vaishno Devi', state: 'Jammu & Kashmir' },
                { name: 'Amarnath Temple', state: 'Jammu & Kashmir' },
                { name: 'Tara Tarini', state: 'Odisha' }
            ],
            image: 'temple-images/shakthi%20peethas.jpg',
            significance: 'Representation of the divine feminine energy and protection of the universe.'
        }
    };

    function showCircuitDetails(id) {
        const data = circuitData[id];
        if (!data) return;

        modalDetails.innerHTML = `
            <div class="modal-header">
                <img src="${data.image}" alt="${data.name}" class="modal-img">
                <h2 class="modal-title">${data.name}</h2>
                <div class="modal-deity">${data.title}</div>
            </div>
            <div class="modal-info-grid">
                <div class="modal-main-content">
                    <section class="modal-section">
                        <h3><i class="fas fa-info-circle"></i> About the Circuit</h3>
                        <p>${data.description}</p>
                    </section>
                    <section class="modal-section">
                        <h3><i class="fas fa-map-marked-alt"></i> Pilgrimage Path</h3>
                        <div class="shrine-table-container">
                            <table class="shrine-table">
                                <thead>
                                    <tr>
                                        <th>Shrine Name</th>
                                        <th>Location/State</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    ${data.shrineList.map(s => `<tr><td>${s.name}</td><td>${s.state}</td></tr>`).join('')}
                                </tbody>
                            </table>
                        </div>
                    </section>
                </div>
                <div class="modal-side-content">
                    <div class="info-card">
                        <h4><i class="fas fa-star"></i> Spiritual Significance</h4>
                        <p>${data.significance}</p>
                    </div>
                    <div class="info-card">
                        <h4><i class="fas fa-compass"></i> Best Time to Travel</h4>
                        <p>Seasonal (Varies by location). Often undertaken during auspicious lunar cycles.</p>
                    </div>
                    <button class="btn btn-primary w-100 filter-this-circuit">Explore Temples in Grid</button>
                    <button class="btn btn-outline w-100 add-to-plan mt-10" style="border-color: #ccc; color: #333;">Download Route Map</button>
                </div>
            </div>
        `;

        // Handle filtering from modal
        modalDetails.querySelector('.filter-this-circuit').addEventListener('click', () => {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
            categoryFilter.value = id;
            filterAndSearch();
            document.getElementById('discover').scrollIntoView({ behavior: 'smooth' });
        });

        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }

    function setupCircuitFilters() {
        const circuitButtons = document.querySelectorAll('.circuits-container .btn-outline');
        const circuitMapping = {
            'Char Dham Yatra': 'char-dham',
            '12 Jyotirlingas': 'jyotirlinga',
            '51 Shakti Peethas': 'shaktipeeth'
        };

        circuitButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const title = btn.parentElement.querySelector('h3').innerText;
                const category = circuitMapping[title];
                if (category) {
                    showCircuitDetails(category);
                }
            });
        });
    }

    // --- Stats Counter Animation ---
    function animateStats() {
        const stats = document.querySelectorAll('.stat-number');
        stats.forEach(stat => {
            const target = parseInt(stat.innerText.replace('+', '').replace('/7', '')); // Rough hack for demo
            if (isNaN(target)) return;
            
            let count = 0;
            const increment = target / 50;
            const updateCount = () => {
                if (count < target) {
                    count += increment;
                    stat.innerText = Math.ceil(count) + (stat.innerText.includes('+') ? '+' : (stat.innerText.includes('/7') ? '/7' : ''));
                    setTimeout(updateCount, 20);
                } else {
                    stat.innerText = target + (stat.innerText.includes('+') ? '+' : (stat.innerText.includes('/7') ? '/7' : ''));
                }
            };
            updateCount();
        });
    }

    // --- Event Listeners Update ---
    closeModal.addEventListener('click', () => {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    });

    // Close modal when clicking outside modal-content
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.style.display === 'block') {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });

    window.addEventListener('click', (event) => {
        if (event.target === modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });

    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        const isDark = document.body.classList.contains('dark-mode');
        themeToggle.innerHTML = isDark ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
    });

    categoryFilter.addEventListener('change', filterAndSearch);
    searchBtn.addEventListener('click', () => {
        filterAndSearch();
        document.getElementById('discover').scrollIntoView({ behavior: 'smooth' });
    });
    
    searchInput.addEventListener('keyup', (e) => {
        if (e.key === 'Enter') {
            filterAndSearch();
            document.getElementById('discover').scrollIntoView({ behavior: 'smooth' });
        }
    });

    // Handle Navbar "Plan Pilgrimage" button
    document.querySelector('.nav-actions .btn-primary').addEventListener('click', () => {
        document.getElementById('pilgrimage').scrollIntoView({ behavior: 'smooth' });
    });

    // --- Navigation Highlights & Scroll Effects ---
    window.addEventListener('scroll', () => {
        const sections = document.querySelectorAll('section, header');
        const navLinks = document.querySelectorAll('.nav-links a');
        
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.pageYOffset >= (sectionTop - 120)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });

        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.style.height = '65px';
            navbar.style.boxShadow = 'var(--shadow-md)';
        } else {
            navbar.style.height = '80px';
            navbar.style.boxShadow = 'none';
        }
    });

    // --- Mobile Menu Toggle ---
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinksContainer = document.querySelector('.nav-links');

    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            navLinksContainer.classList.toggle('active-mobile');
            const icon = menuToggle.querySelector('i');
            icon.classList.toggle('fa-bars');
            icon.classList.toggle('fa-times');
        });
    }

    // --- Newsletter Form Handle ---
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = newsletterForm.querySelector('input').value;
            if (email) {
                alert(`Thank you for subscribing, ${email}! You'll receive spiritual updates soon.`);
                newsletterForm.reset();
            }
        });
    }

    // --- Smooth Scrolling for Nav Links ---
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href !== '#') {
                e.preventDefault();
                const targetElement = document.querySelector(href);
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 80,
                        behavior: 'smooth'
                    });
                    
                    if (navLinksContainer.classList.contains('active-mobile')) {
                        navLinksContainer.classList.remove('active-mobile');
                        document.querySelector('.menu-toggle i').classList.replace('fa-times', 'fa-bars');
                    }
                }
            }
        });
    });

    // --- Initialization ---
    fetchTemples().then(() => {
        setupCircuitFilters();
        animateStats();
    });
});
