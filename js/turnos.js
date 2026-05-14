document.addEventListener('DOMContentLoaded', () => {
    initMenu();
    initDiasSelector();
    initHorariosSelector();
});

// Control del menú hamburguesa
function initMenu() {
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');
    
    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }
}

// Control del selector de días semanales
function initDiasSelector() {
    const diasBtns = document.querySelectorAll('.dia-btn');
    
    diasBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            diasBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            // Nota: Aquí se puede inyectar un fetch a una API en el futuro
        });
    });
}

// Control de selección de hora y link de WhatsApp
function initHorariosSelector() {
    const horasCards = document.querySelectorAll('.hora-card:not(.ocupado)');
    const confirmarBox = document.getElementById('confirmarBox');
    const horaSeleccionada = document.getElementById('horaSeleccionada');
    const whatsappLink = document.getElementById('whatsappLink');

    horasCards.forEach(card => {
        card.addEventListener('click', () => {
            horasCards.forEach(c => c.classList.remove('selected'));
            card.classList.add('selected');
            
            const hora = card.getAttribute('data-hora');
            const btnDiaActivo = document.querySelector('.dia-btn.active');
            
            if (btnDiaActivo && confirmarBox && horaSeleccionada && whatsappLink) {
                const diaActivo = btnDiaActivo.querySelector('span').innerText;
                const numeroDia = btnDiaActivo.querySelector('small').innerText;
                
                horaSeleccionada.innerText = `${hora} hs (${diaActivo} ${numeroDia})`;
                confirmarBox.classList.add('show');

                const mensajeBase = `¡Hola Roddrii! Me gustaría reservar un turno para el día ${diaActivo} ${numeroDia} a las ${hora} hs.`;
                whatsappLink.href = `wa.me{encodeURIComponent(mensajeBase)}`;
            }
        });
    });
}
