function scrolltoroom(){
    document.getElementById('rooms').scrollIntoView({})
} function scrollToRooms() {
            document.getElementById('rooms').scrollIntoView({ behavior: 'smooth' });
        }

       
        document.querySelectorAll('.book-btn').forEach(button => {
            button.addEventListener('click', function() {
                const roomName = this.parentElement.querySelector('h3').innerText;
                alert(`تم اختيار ${roomName} بنجاح! سيتم تحويلك لصفحة الدفع.`);
            });
        });

        
        function reveal() {
            const cards = document.querySelectorAll('.room-card');
            cards.forEach(card => {
                const cardTop = card.getBoundingClientRect().top;
                const windowHeight = window.innerHeight;
                if (cardTop < windowHeight - 100) {
                    card.classList.add('visible');
                }
            });
        }

        window.addEventListener('scroll', reveal);
      
        window.onload = reveal;