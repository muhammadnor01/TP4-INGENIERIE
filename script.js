/* ========================================================
   MAISON DU FOLERE — script.js
   Gestion du menu hamburger en version mobile
   ======================================================== */

document.addEventListener('DOMContentLoaded', function () {

  // --- Menu hamburger ---
  const navToggle = document.getElementById('navToggle');
  const nav = document.getElementById('mainNav');

  if (navToggle && nav) {
    navToggle.addEventListener('click', function () {
      nav.classList.toggle('open');

      // Accessibilité : aria-expanded
      const isOpen = nav.classList.contains('open');
      navToggle.setAttribute('aria-expanded', isOpen);

      // Animation hamburger → croix
      const spans = navToggle.querySelectorAll('span');
      if (isOpen) {
        spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
      } else {
        spans[0].style.transform = '';
        spans[1].style.opacity = '';
        spans[2].style.transform = '';
      }
    });

    // Fermer le menu au clic sur un lien nav
    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        nav.classList.remove('open');
        navToggle.setAttribute('aria-expanded', false);
        const spans = navToggle.querySelectorAll('span');
        spans[0].style.transform = '';
        spans[1].style.opacity  = '';
        spans[2].style.transform = '';
      });
    });
  }

  // --- Panier simple (compteur) ---
  let cartCount = 0;
  const cartButtons = document.querySelectorAll('.btn-cart');

  cartButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      cartCount++;
      btn.textContent = 'Ajouté ✔';
      btn.style.background = '#27ae60';
      setTimeout(function () {
        btn.textContent = 'Ajouter';
        btn.style.background = '';
      }, 1500);
    });
  });

  // --- Formulaire de commande ---
  const form = document.querySelector('.contact-form');
  if (form) {
    const submitBtn = form.querySelector('.btn-submit');
    submitBtn.addEventListener('click', function () {
      const inputs = form.querySelectorAll('input, select, textarea');
      let valid = true;

      inputs.forEach(function (input) {
        if (!input.value.trim()) {
          input.style.borderColor = '#c0392b';
          valid = false;
        } else {
          input.style.borderColor = '#27ae60';
        }
      });

      if (valid) {
        submitBtn.textContent = '✔ Commande envoyée !';
        submitBtn.style.background = '#27ae60';
        setTimeout(function () {
          submitBtn.textContent = 'Envoyer la commande';
          submitBtn.style.background = '';
          inputs.forEach(function (input) {
            input.value = '';
            input.style.borderColor = '';
          });
        }, 3000);
      }
    });
  }

});
