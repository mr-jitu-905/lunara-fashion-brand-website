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

  $('.btn-shop-look').on('click', function (e) {
    e.preventDefault();
    const title = $(this).data('look-title') || 'Look Ensemble';
    const items = $(this).data('look-items') || 'Curated Ensemble Pieces';
    const img = $(this).data('look-img') || '';
    const note = $(this).data('look-note') || 'A harmonious balance of sculptural volume and fluid drape.';

    $('#lookModalTitle').text(title);
    $('#lookModalItems').text(items);
    $('#lookModalImg').attr('src', img).attr('alt', title);
    $('#lookModalNote').text(note);

    const modalEl = document.getElementById('lookDetailModal');
    if (modalEl) {
      const modal = new bootstrap.Modal(modalEl);
      modal.show();
    }
  });
});
