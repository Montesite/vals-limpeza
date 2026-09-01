(function () {
  'use strict';

  var WHATSAPP_NUMBER = '5515997483423';

  function waLink(message) {
    return 'https://wa.me/' + WHATSAPP_NUMBER + (message ? '?text=' + encodeURIComponent(message) : '');
  }

  function openWhatsApp(message) {
    window.open(waLink(message), '_blank');
  }

  /* ===== Header scroll + mobile menu ===== */
  var header = document.getElementById('header');
  var menuToggle = document.getElementById('menu-toggle');
  var navMobile = document.getElementById('nav-mobile');
  var iconMenu = document.getElementById('icon-menu');
  var iconClose = document.getElementById('icon-close');

  window.addEventListener('scroll', function () {
    if (window.scrollY > 20) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  function closeMobileMenu() {
    navMobile.classList.remove('open');
    iconMenu.classList.remove('hidden');
    iconClose.classList.add('hidden');
  }

  menuToggle.addEventListener('click', function () {
    var isOpen = navMobile.classList.toggle('open');
    iconMenu.classList.toggle('hidden', isOpen);
    iconClose.classList.toggle('hidden', !isOpen);
  });

  document.querySelectorAll('[data-scroll]').forEach(function (el) {
    el.addEventListener('click', function (e) {
      var targetId = el.getAttribute('data-scroll');
      var target = document.getElementById(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
        closeMobileMenu();
      }
    });
  });

  /* ===== WhatsApp CTAs ===== */
  document.getElementById('btn-whatsapp-header').addEventListener('click', function () {
    openWhatsApp();
  });
  document.getElementById('btn-whatsapp-mobile').addEventListener('click', function () {
    openWhatsApp();
  });
  document.getElementById('btn-orcamento-hero').addEventListener('click', function () {
    openWhatsApp("Olá! Gostaria de solicitar um orçamento para os serviços da Val's.");
  });
  document.getElementById('btn-especialista').addEventListener('click', function () {
    openWhatsApp('Olá! Preciso de um orçamento personalizado para meus serviços.');
  });
  document.getElementById('btn-whatsapp-direto').addEventListener('click', function () {
    openWhatsApp("Olá! Gostaria de falar sobre os serviços da Val's.");
  });
  document.querySelectorAll('.service-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var service = btn.getAttribute('data-service');
      openWhatsApp('Olá! Gostaria de saber mais sobre os serviços de ' + service + '.');
    });
  });

  /* ===== Carousel ===== */
  var track = document.getElementById('carousel-track');
  var slides = track ? Array.prototype.slice.call(track.children) : [];
  var dotsWrap = document.getElementById('carousel-dots');
  var prevBtn = document.getElementById('carousel-prev');
  var nextBtn = document.getElementById('carousel-next');
  var current = 0;
  var autoplayId = null;

  if (slides.length) {
    slides.forEach(function (_, index) {
      var dot = document.createElement('button');
      dot.className = 'carousel-dot' + (index === 0 ? ' active' : '');
      dot.setAttribute('aria-label', 'Ir para slide ' + (index + 1));
      dot.addEventListener('click', function () {
        goToSlide(index);
      });
      dotsWrap.appendChild(dot);
    });

    function updateCarousel() {
      track.style.transform = 'translateX(-' + (current * 100) + '%)';
      Array.prototype.slice.call(dotsWrap.children).forEach(function (dot, index) {
        dot.classList.toggle('active', index === current);
      });
    }

    function goToSlide(index) {
      current = (index + slides.length) % slides.length;
      updateCarousel();
    }

    function nextSlide() { goToSlide(current + 1); }
    function prevSlide() { goToSlide(current - 1); }

    function startAutoplay() {
      autoplayId = setInterval(nextSlide, 3000);
    }
    function stopAutoplay() {
      if (autoplayId) clearInterval(autoplayId);
    }

    nextBtn.addEventListener('click', function () { stopAutoplay(); nextSlide(); startAutoplay(); });
    prevBtn.addEventListener('click', function () { stopAutoplay(); prevSlide(); startAutoplay(); });

    updateCarousel();
    startAutoplay();
  }

  /* ===== Contact form ===== */
  var form = document.getElementById('contact-form');
  var submitBtn = document.getElementById('submit-btn');
  var submitLabel = document.getElementById('submit-label');
  var toast = document.getElementById('toast');
  var toastTitle = document.getElementById('toast-title');
  var toastDesc = document.getElementById('toast-desc');
  var toastTimeoutId = null;

  function showToast(title, desc) {
    toastTitle.textContent = title;
    toastDesc.textContent = desc;
    toast.classList.remove('hidden');
    if (toastTimeoutId) clearTimeout(toastTimeoutId);
    toastTimeoutId = setTimeout(function () {
      toast.classList.add('hidden');
    }, 5000);
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    var name = form.name.value;
    var email = form.email.value;
    var phone = form.phone.value;
    var service = form.service.value;
    var message = form.message.value;

    submitBtn.disabled = true;
    submitLabel.innerHTML = '<span class="spinner"></span> Enviando...';

    setTimeout(function () {
      var whatsappMessage = 'Olá! Meu nome é ' + name + '.\n\n' +
        'Email: ' + email + '\n' +
        'Telefone: ' + phone + '\n' +
        'Serviço de interesse: ' + service + '\n\n' +
        'Mensagem: ' + message;

      openWhatsApp(whatsappMessage);

      showToast('Mensagem enviada!', 'Você será redirecionado para o WhatsApp para finalizar o contato.');

      form.reset();
      submitBtn.disabled = false;
      submitLabel.textContent = 'Enviar Mensagem';
    }, 1000);
  });

  /* ===== WhatsApp Float ===== */
  var whatsappFloat = document.getElementById('whatsapp-float');
  var whatsappBtn = document.getElementById('whatsapp-btn');
  var whatsappTooltip = document.getElementById('whatsapp-tooltip');
  var whatsappTooltipClose = document.getElementById('whatsapp-tooltip-close');

  setTimeout(function () {
    whatsappFloat.classList.remove('hidden');
    setTimeout(function () {
      whatsappTooltip.classList.remove('hidden');
    }, 500);
    setTimeout(function () {
      whatsappTooltip.classList.add('hidden');
    }, 5500);
  }, 3000);

  whatsappBtn.addEventListener('click', function () {
    openWhatsApp("Olá! Vim do site e gostaria de saber mais sobre os serviços da Val's Limpeza e Paisagismo.");
  });
  whatsappTooltipClose.addEventListener('click', function (e) {
    e.stopPropagation();
    whatsappTooltip.classList.add('hidden');
  });

  /* ===== Footer year ===== */
  document.getElementById('footer-year').textContent =
    '© ' + new Date().getFullYear() + " Val's Serviços de Limpeza e Paisagismo. Todos os direitos reservados.";
})();
