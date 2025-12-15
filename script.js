document.addEventListener('DOMContentLoaded', function() {
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    const dots = document.querySelectorAll('.dot');
    const hotelTabs = document.querySelectorAll('.hotel-tab');
    const hotelDataBlocks = document.querySelectorAll('.hotel-data');
    const hotelPhotos = document.querySelectorAll('.hotel-photo');
    
    const hotels = ['alpha', 'omega', 'delta'];
    let currentIndex = 0;
    
    function switchHotel(index) {
        if (index >= hotels.length) {
            currentIndex = 0;
        } else if (index < 0) {
            currentIndex = hotels.length - 1;
        } else {
            currentIndex = index;
        }
        
        const currentHotel = hotels[currentIndex];
        
        hotelDataBlocks.forEach(block => {
            block.classList.remove('active');
            if (block.dataset.hotel === currentHotel) {
                block.classList.add('active');
            }
        });
        
        hotelPhotos.forEach(photo => {
            photo.classList.remove('active');
            if (photo.dataset.hotel === currentHotel) {
                photo.classList.add('active');
            }
        });
        
        hotelTabs.forEach(tab => {
            tab.classList.remove('active');
            if (tab.dataset.hotel === currentHotel) {
                tab.classList.add('active');
            }
        });
        
        dots.forEach((dot, idx) => {
            dot.classList.remove('active');
            if (idx === currentIndex) {
                dot.classList.add('active');
            }
        });
    }
    
    function nextHotel() {
        switchHotel(currentIndex + 1);
    }
    
    function prevHotel() {
        switchHotel(currentIndex - 1);
    }
    
    prevBtn.addEventListener('click', prevHotel);
    nextBtn.addEventListener('click', nextHotel);
    
    dots.forEach(dot => {
        dot.addEventListener('click', function() {
            const index = parseInt(this.dataset.index);
            switchHotel(index);
        });
    });
    
    hotelTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const hotel = this.dataset.hotel;
            const index = hotels.indexOf(hotel);
            switchHotel(index);
        });
    });
    
    document.addEventListener('keydown', function(e) {
        if (e.key === 'ArrowRight') nextHotel();
        if (e.key === 'ArrowLeft') prevHotel();
    });
    
    switchHotel(0);
});