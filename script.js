const galleryItems = document.querySelectorAll('.gallery-item');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const closeBtn = document.querySelector('.close-btn');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');

    let currentIndex = 0;
    let visibleImages = [];

    // --- Filtering Logic ---
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active button
            document.querySelector('.filter-btn.active').classList.remove('active');
            btn.classList.add('active');

            const filter = btn.getAttribute('data-filter');

             galleryItems.forEach(item => {
                if (filter === 'all' || item.classList.contains(filter)) {
                    item.style.display = 'block';
                    } else {
                    item.style.display = 'none';
                }
            });
        });
    });

    // --- Lightbox Logic ---
    function updateLightbox() {
        // Get currently visible images based on filter
        visibleImages = Array.from(galleryItems).filter(item => item.style.display !== 'none');
        const imgSrc = visibleImages[currentIndex].querySelector('img').src;
        lightboxImg.src = imgSrc;
    }

    galleryItems.forEach((item, index) => {
        item.addEventListener('click', () => {
            visibleImages = Array.from(galleryItems).filter(i => i.style.display !== 'none');
            currentIndex = visibleImages.indexOf(item);
            updateLightbox();
            lightbox.style.display = 'flex';
        });
    });

    // Navigation
    nextBtn.addEventListener('click', (e) => {
        e.stopPropagation()
        currentIndex = (currentIndex + 1) % visibleImages.length;
        updateLightbox();
    });

    prevBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        currentIndex = (currentIndex - 1 + visibleImages.length) % visibleImages.length;
        updateLightbox();
    });