/**
 * Navbars aparecem ao rolar para cima e escondem ao rolar para baixo
 */
(function () {
  const mainNavbar = document.getElementById('mainNavbar');
  const subNavbar = document.getElementById('subNavbar');
  const CLASS_HIDDEN = 'navbar-hidden';

  let lastScrollY = window.scrollY;
  let ticking = false;

  function updateNavbars() {
    const scrollY = window.scrollY;

    if (scrollY <= 10) {
      // No topo: sempre mostrar
      mainNavbar.classList.remove(CLASS_HIDDEN);
      subNavbar.classList.remove(CLASS_HIDDEN);
    } else if (scrollY > lastScrollY) {
      // Rolando para baixo: esconder
      mainNavbar.classList.add(CLASS_HIDDEN);
      subNavbar.classList.add(CLASS_HIDDEN);
    } else {
      // Rolando para cima: mostrar
      mainNavbar.classList.remove(CLASS_HIDDEN);
      subNavbar.classList.remove(CLASS_HIDDEN);
    }

    lastScrollY = scrollY;
    ticking = false;
  }

  function onScroll() {
    if (!ticking) {
      window.requestAnimationFrame(updateNavbars);
      ticking = true;
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
})();
