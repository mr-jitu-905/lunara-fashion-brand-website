$(document).ready(function () {
  const $header = $('.site-header');

  $(window).on('scroll', function () {
    const scrollPos = $(this).scrollTop();
    if (scrollPos > 50) {
      $header.addClass('scrolled');
    } else {
      $header.removeClass('scrolled');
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
});
