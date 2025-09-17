<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/js/bootstrap.bundle.min.js"></script>
  <script>
    const toggleBtn = document.getElementById('toggleBtn');
    const pointsList = document.getElementById('pointsList');
    const arrowIcon = document.getElementById('arrowIcon');

    toggleBtn.addEventListener('click', () => {
      // Toggle collapse باستخدام Bootstrap API
      const bsCollapse = new bootstrap.Collapse(pointsList, {
        toggle: true
      });

      // تغيير اتجاه السهم
      setTimeout(() => {
        if (pointsList.classList.contains('show')) {
          arrowIcon.classList.add('rotated');
        } else {
          arrowIcon.classList.remove('rotated');
        }
      }, 300); // بعد انتهاء الانتقال
    });
  </script>