
        const cardsPerPage = 6;
        let currentPage = {
            images: 1,
            videos: 1,
            trending: 1
        };
        let currentCategory = {
            images: 'all',
            videos: 'all',
            trending: 'all'
        };

        const mainSections = {
            images: document.getElementById('images-section'),
            videos: document.getElementById('videos-section'),
            trending: document.getElementById('trending-section')
        };
        const paginations = {
            images: document.getElementById('image-pagination'),
            videos: document.getElementById('video-pagination'),
            trending: document.getElementById('trending-pagination')
        };
        const mainTabs = {
            images: document.getElementById('main-images-tab'),
            videos: document.getElementById('main-videos-tab'),
            trending: document.getElementById('main-trending-tab')
        };
        const subTabs = {
            images: {
                all: document.getElementById('all-images-tab'),
                boys: document.getElementById('boys-images-tab'),
                girls: document.getElementById('girls-images-tab')
            },
            videos: {
                all: document.getElementById('all-videos-tab'),
                boys: document.getElementById('boys-videos-tab'),
                girls: document.getElementById('girls-videos-tab')
            },
            trending: {} // Trending section now has no sub-tabs
        };

        const helpSection = document.getElementById('help-section');
        const videosCategoryTabs = document.getElementById('videos-tabs-container');
        const imagesCategoryTabs = document.getElementById('images-tabs-container');
        const contactModal = document.getElementById('contact-modal');
        const themeToggle = document.getElementById('theme-toggle');
        
        function setActiveTab(button) {
            document.querySelectorAll('#main-tabs-container .tab-button').forEach(btn => {
                btn.classList.remove('active');
            });
            if (button) {
                button.classList.add('active');
            }
        }
        
        function setActiveSubTab(section, category) {
            const subTabContainer = document.getElementById(`${section}-tabs-container`);
            if (subTabContainer) {
                subTabContainer.querySelectorAll('.tab-button').forEach(btn => {
                    btn.classList.remove('active');
                });
                const activeSubTab = subTabContainer.querySelector(`#${category}-${section}-tab`);
                if (activeSubTab) {
                    activeSubTab.classList.add('active');
                }
            }
        }
        
        function showSection(sectionId) {
            // Hide all main content sections and their containers
            if (mainSections.trending) mainSections.trending.classList.add('hidden');
            if (mainSections.videos) mainSections.videos.classList.add('hidden');
            if (mainSections.images) mainSections.images.classList.add('hidden');
            if (helpSection) helpSection.classList.add('hidden');
            if (contactModal) contactModal.style.display = 'none';

            // Hide all sub-tabs and paginations
            if (paginations.trending) paginations.trending.classList.add('hidden');
            if (paginations.videos) paginations.videos.classList.add('hidden');
            if (paginations.images) paginations.images.classList.add('hidden');
            if (imagesCategoryTabs) imagesCategoryTabs.classList.add('hidden');
            if (videosCategoryTabs) videosCategoryTabs.classList.add('hidden');

            // Show the requested section
            if (mainSections[sectionId]) {
                mainSections[sectionId].classList.remove('hidden');
                if (paginations[sectionId]) paginations[sectionId].classList.remove('hidden');
                
                if (sectionId === 'trending') {} // No sub-tabs for trending
                if (sectionId === 'videos' && videosCategoryTabs) videosCategoryTabs.classList.remove('hidden');
                if (sectionId === 'images' && imagesCategoryTabs) imagesCategoryTabs.classList.remove('hidden');
                
                setActiveTab(mainTabs[sectionId]);
                filterCards(sectionId, currentCategory[sectionId], currentPage[sectionId]);
                if (sectionId === 'images' || sectionId === 'videos') {
                     setActiveSubTab(sectionId, currentCategory[sectionId]);
                }
            } else if (sectionId === 'help') {
                if (helpSection) helpSection.classList.remove('hidden');
                setActiveTab(null);
            } else if (sectionId === 'contact') {
                openContactForm();
                setActiveTab(null);
            } else if (sectionId === 'home') {
                // Default to trending for 'home'
                showSection('trending');
            }
        }

        function openContactForm() {
            if (contactModal) contactModal.style.display = 'flex';
            if (document.body.classList.contains('dark')) {
                contactModal.querySelector('.modal-content').classList.add('dark');
            } else {
                contactModal.querySelector('.modal-content').classList.remove('dark');
            }
        }

        function closeContactForm() {
            if (contactModal) contactModal.style.display = 'none';
        }

        function filterCards(section, category, page) {
            const container = mainSections[section];
            if (!container) return;
            const cards = Array.from(container.querySelectorAll('.card'));
            
            let filteredCards = cards;
            if (category !== 'all') {
                filteredCards = cards.filter(card => {
                    const categories = card.dataset.category.split(' ');
                    return categories.includes(category);
                });
            }
            
            const totalPages = Math.ceil(filteredCards.length / cardsPerPage);
            
            cards.forEach(card => {
                card.classList.add('hidden');
            });

            const start = (page - 1) * cardsPerPage;
            const end = start + cardsPerPage;

            for (let i = start; i < end && i < filteredCards.length; i++) {
                filteredCards[i].classList.remove('hidden');
            }
            
            updatePaginationButtons(section, page, totalPages);
        }

        function updatePaginationButtons(section, activePage, totalPages) {
            const paginationContainer = paginations[section];
            if (!paginationContainer) return;

            paginationContainer.innerHTML = '';
            
            if (totalPages > 1) {
                for (let i = 1; i <= totalPages; i++) {
                    const button = document.createElement('button');
                    button.dataset.page = i;
                    button.textContent = i;
                    button.className = `px-5 py-2 rounded-lg transition-colors ${i === activePage ? 'bg-gray-700 text-white dark:bg-gray-700 dark:text-gray-100' : 'bg-gray-300 text-gray-700 hover:bg-gray-400 dark:bg-gray-700 dark:text-gray-400 dark:hover:bg-gray-600'}`;
                    paginationContainer.appendChild(button);
                }
            }
        }
        
        function copyPrompt(buttonElement) {
            const promptDiv = buttonElement.closest('.card').querySelector('[data-full-prompt]');
            const textToCopy = promptDiv.dataset.fullPrompt;

            const tempTextarea = document.createElement('textarea');
            tempTextarea.value = textToCopy;
            document.body.appendChild(tempTextarea);
            tempTextarea.select();
            document.execCommand('copy');
            document.body.removeChild(tempTextarea);

            const toast = document.getElementById('toast');
            if (toast) {
                toast.classList.remove('opacity-0');
                toast.classList.add('opacity-100');

                setTimeout(() => {
                    toast.classList.remove('opacity-100');
                    toast.classList.add('opacity-0');
                }, 2000);
            }
        }
        window.copyPrompt = copyPrompt;

        function openInAiPlatform(buttonElement, platform) {
            const promptDiv = buttonElement.closest('.card').querySelector('[data-full-prompt]');
            const prompt = promptDiv.dataset.fullPrompt;
            const encodedPrompt = encodeURIComponent(prompt);
            let url = '';

            switch (platform) {
                case 'gemini':
                    url = `https://gemini.google.com/app?prompt=${encodedPrompt}`;
                    break;
                case 'chatgpt':
                    url = `https://chat.openai.com/?prompt=${encodedPrompt}`;
                    break;
                case 'perplexity':
                    url = `https://www.perplexity.ai/search?q=${encodedPrompt}`;
                    break;
            }
            
            if (url) {
                window.open(url, '_blank');
            }
        }
        window.openInAiPlatform = openInAiPlatform;
        window.openContactForm = openContactForm;
        window.closeContactForm = closeContactForm;
        
        // Slider functionality
        function nextSlide(button) {
            const card = button.closest('.card');
            const sliderImage = card.querySelector('.slider-image');
            const images = JSON.parse(card.dataset.images);
            let currentSlide = parseInt(card.dataset.currentSlide || 0);

            currentSlide = (currentSlide + 1) % images.length;
            sliderImage.src = images[currentSlide];
            card.dataset.currentSlide = currentSlide;
        }

        function prevSlide(button) {
            const card = button.closest('.card');
            const sliderImage = card.querySelector('.slider-image');
            const images = JSON.parse(card.dataset.images);
            let currentSlide = parseInt(card.dataset.currentSlide || 0);

            currentSlide = (currentSlide - 1 + images.length) % images.length;
            sliderImage.src = images[currentSlide];
            card.dataset.currentSlide = currentSlide;
        }
        window.nextSlide = nextSlide;
        window.prevSlide = prevSlide;


        document.addEventListener('DOMContentLoaded', () => {
            
            // Event listeners for main tabs
            if (mainTabs.trending) mainTabs.trending.addEventListener('click', () => showSection('trending'));
            if (mainTabs.videos) mainTabs.videos.addEventListener('click', () => showSection('videos'));
            if (mainTabs.images) mainTabs.images.addEventListener('click', () => showSection('images'));

            // Event listeners for sub-tabs
            for (const section in subTabs) {
                if (subTabs[section]) {
                    for (const category in subTabs[section]) {
                        if (subTabs[section][category]) {
                            subTabs[section][category].addEventListener('click', () => {
                                currentCategory[section] = category;
                                currentPage[section] = 1;
                                setActiveSubTab(section, category);
                                filterCards(section, category, currentPage[section]);
                            });
                        }
                    }
                }
            }

            // Event listeners for pagination
            for (const section in paginations) {
                if (paginations[section]) {
                    paginations[section].addEventListener('click', (e) => {
                        if (e.target.tagName === 'BUTTON') {
                            const page = parseInt(e.target.dataset.page);
                            currentPage[section] = page;
                            filterCards(section, currentCategory[section], currentPage[section]);
                        }
                    });
                }
            }
            
            // Initial view: Load Trending section by default
            showSection('trending');
            
            // Theme toggle functionality
            const themeToggle = document.getElementById('theme-toggle');
            if (themeToggle) {
                themeToggle.addEventListener('click', () => {
                    document.body.classList.toggle('dark');
                    themeToggle.classList.toggle('dark-active');
                    const contactModalContent = document.getElementById('contact-modal').querySelector('.modal-content');
                    if (contactModalContent) contactModalContent.classList.toggle('dark');
                });
            }
        });