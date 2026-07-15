// FAQ accordion — exact match of original site JS
const faqs = document.querySelectorAll('.faq-item');

faqs.forEach(item => {
  const btn = item.querySelector('.faq-question');
  const answer = item.querySelector('.faq-answer');

  btn.addEventListener('click', () => {
    document.querySelectorAll('.faq-answer').forEach(a => {
      if (a !== answer) {
        a.style.display = 'none';
      }
    });

    answer.style.display =
      answer.style.display === 'block' ? 'none' : 'block';
  });
});
