$(document).ready(function () {
  const $header = $('.site-header');
  const $backToTop = $('.back-to-top-btn');

  $(window).on('scroll', function () {
    const scrollPos = $(this).scrollTop();
    if (scrollPos > 50) {
      $header.addClass('scrolled');
    } else {
      $header.removeClass('scrolled');
    }

    if (scrollPos > 400) {
      $backToTop.addClass('visible');
    } else {
      $backToTop.removeClass('visible');
    }
  });

  $('.mobile-nav-toggle').on('click', function () {
    $('.mobile-drawer').addClass('open');
    $('.mobile-drawer-overlay').addClass('active');
    $('body').css('overflow', 'hidden');
  });

  $('.close-drawer, .mobile-drawer-overlay').on('click', function () {
    $('.mobile-drawer').removeClass('open');
    $('.mobile-drawer-overlay').removeClass('active');
    $('body').css('overflow', '');
  });

  $('.back-to-top-btn').on('click', function () {
    $('html, body').animate({ scrollTop: 0 }, 600);
  });

  $('#lunaraContactForm').on('submit', function (e) {
    e.preventDefault();

    const name = $('#contactName').val().trim();
    const email = $('#contactEmail').val().trim();
    const message = $('#contactMessage').val().trim();
    const $submitBtn = $('#btnSubmitContact');

    if (!name || !email || !message) {
      alert('Please fill out all required fields.');
      return;
    }

    const originalText = $submitBtn.text();
    $submitBtn.prop('disabled', true).text('Transmitting...');

    setTimeout(function () {
      $submitBtn.prop('disabled', false).text(originalText);
      $('#lunaraContactForm')[0].reset();

      const modalEl = document.getElementById('contactSuccessModal');
      if (modalEl) {
        const modal = new bootstrap.Modal(modalEl);
        modal.show();
      }
    }, 1200);
  });
});
