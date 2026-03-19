/** 
 * Cádiz Coast Rental App Logic
 * Navigation and Calendar Management
 */

function switchView(viewName, element) {
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => item.classList.remove('active'));
    element.classList.add('active');

    const views = document.querySelectorAll('.view');
    views.forEach(v => v.classList.remove('active'));

    const targetView = document.getElementById(`view-${viewName}`);
    if (targetView) {
        targetView.classList.add('active');
        const headerTitle = document.querySelector('header h1');
        if (viewName === 'houses') headerTitle.innerText = 'Costa de Cádiz Rentals';
        if (viewName === 'dining') headerTitle.innerText = 'Sitios de Comer';
        if (viewName === 'activities') headerTitle.innerText = 'Actividades';
    }
}

const modal = document.getElementById('calendar-modal');
const houseLabel = document.getElementById('modal-house-name');

function openCalendar(houseTitle) {
    houseLabel.innerText = houseTitle;
    modal.style.display = 'flex';
}

function closeCalendar() {
    modal.style.display = 'none';
}

window.onclick = function(event) {
    if (event.target == modal) {
        closeCalendar();
    }
}
