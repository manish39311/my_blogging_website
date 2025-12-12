document.addEventListener('DOMContentLoaded', function() {

    const modal = document.getElementById('imageModal');
    const modalImage = document.getElementById('modalImage');
    const closeBtn = document.querySelector('.modal-close');
    const galleryItems = document.querySelectorAll('.gallery-item');

    if (!modal || !modalImage) return;

    galleryItems.forEach(function(item) {

        item.addEventListener('click', function() {
            openModal(this);
        });


        item.addEventListener('keydown', function(event) {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                openModal(this);
            }
        });
    });


    function openModal(item) {
        const img = item.querySelector('img');
        const overlay = item.querySelector('.gallery-overlay p');
        
        if (img) {
            modal.style.display = 'block';
            modalImage.src = img.src;
            modalImage.alt = img.alt;
            

            document.body.style.overflow = 'hidden';
            

            setTimeout(function() {
                closeBtn.focus();
            }, 100);
        }
    }


    if (closeBtn) {
        closeBtn.addEventListener('click', function() {
            closeModal();
        });
    }

    
    modal.addEventListener('click', function(event) {
        if (event.target === modal) {
            closeModal();
        }
    });

   
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape' && modal.style.display === 'block') {
            closeModal();
        }
    });


    function closeModal() {
        modal.style.display = 'none';
        modalImage.src = '';
        modalImage.alt = '';
        

        document.body.style.overflow = 'auto';
    }


    galleryItems.forEach(function(item) {
        item.addEventListener('mouseenter', function() {
            const overlay = this.querySelector('.gallery-overlay');
            if (overlay) {
                overlay.style.opacity = '1';
            }
        });

        item.addEventListener('mouseleave', function() {
            const overlay = this.querySelector('.gallery-overlay');
            if (overlay) {
                overlay.style.opacity = '0';
            }
        });
    });


    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver(function(entries, observer) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.classList.add('fade-in');
                    observer.unobserve(img);
                }
            });
        });

        const images = document.querySelectorAll('.gallery-item img');
        images.forEach(function(img) {
            imageObserver.observe(img);
        });
    }
});
