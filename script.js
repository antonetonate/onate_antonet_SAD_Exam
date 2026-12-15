const form = document.getElementById('inquiry-form');
const feedback = document.getElementById('form-feedback');

if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('customer-name').value.trim();
    feedback.textContent = `Salamat, ${name}! We received your inquiry and will reply shortly.`;
    form.reset();
  });
}