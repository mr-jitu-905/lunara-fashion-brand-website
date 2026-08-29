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

  $('.scroll-down-btn').on('click', function () {
    const $target = $('#signature-series');
    if ($target.length) {
      $('html, body').animate({
        scrollTop: $target.offset().top - 80
      }, 700);
    }
  });

  $('.btn-quick-view').on('click', function (e) {
    e.preventDefault();
    const title = $(this).data('title') || 'LUNARA Garment';
    const fabric = $(this).data('fabric') || 'Refined Fiber';
    const price = $(this).data('price') || 'Inquire with Atelier';
    const img = $(this).data('img') || '';
    const desc = $(this).data('desc') || 'A bespoke expression of minimalist tailoring, cut from pure ethical textiles with unhurried precision.';

    $('#quickViewTitle').text(title);
    $('#quickViewFabric').text(fabric);
    $('#quickViewPrice').text(price);
    $('#quickViewImg').attr('src', img).attr('alt', title);
    $('#quickViewDesc').text(desc);

    const modalEl = document.getElementById('quickViewModal');
    if (modalEl) {
      const modal = new bootstrap.Modal(modalEl);
      modal.show();
    }
  });
});
