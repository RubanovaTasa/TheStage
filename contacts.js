document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contactForm');
  const modalEl = document.getElementById('sentModal');
  const ticketNumberEl = document.getElementById('ticketNumber');

  if (form && modalEl && typeof bootstrap !== 'undefined') {
    const modal = new bootstrap.Modal(modalEl);

    form.addEventListener('submit', (e) => {
      e.preventDefault();

      // Генерируем случайный 5-значный номер заявки
      const randomTicket = Math.floor(10000 + Math.random() * 90000);
      if (ticketNumberEl) {
        ticketNumberEl.textContent = `№${randomTicket}`;
      }

      modal.show();
      form.reset();
    });
  }
});