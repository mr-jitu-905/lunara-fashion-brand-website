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

  $('.filter-btn').on('click', function () {
    $('.filter-btn').removeClass('active');
    $(this).addClass('active');

    const filterVal = $(this).data('filter');

    if (filterVal === 'all') {
      $('.product-item').fadeIn(300);
    } else {
      $('.product-item').hide();
      $(`.product-item[data-category="${filterVal}"]`).fadeIn(300);
    }
  });

  $('.btn-quick-view').on('click', function (e) {
    e.preventDefault();
    const title = $(this).data('title') || 'Men\'s Tailored Piece';
    const fabric = $(this).data('fabric') || 'Merino Wool & Cashmere';
    const price = $(this).data('price') || 'Inquire with Atelier';
    const img = $(this).data('img') || '';
    const desc = $(this).data('desc') || 'Architectural shoulder lines, natural horn buttons, and breathable canvas construction.';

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
