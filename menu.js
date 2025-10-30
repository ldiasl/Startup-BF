document.addEventListener('DOMContentLoaded', () => {
      const userMenu = document.querySelector('.user-menu');
      const userIcon = document.querySelector('.user-icon');

      if (!userMenu || !userIcon) return;

      userIcon.addEventListener('click', (e) => {
        e.stopPropagation();
        userMenu.classList.toggle('show');
      });

      document.addEventListener('click', (e) => {
        if (!userMenu.contains(e.target)) {
          userMenu.classList.remove('show');
        }
      });
    });
