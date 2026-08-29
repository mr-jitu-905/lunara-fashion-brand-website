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

  $('#sitemapSearchInput').on('keyup', function () {
    const query = $(this).val().toLowerCase().trim();

    if (query === '') {
      $('.sitemap-tree-list li, .sitemap-category-card').show();
      $('.sitemap-link, .sitemap-sub-list a').css('color', '');
      return;
    }

    $('.sitemap-tree-list > li').each(function () {
      const itemText = $(this).text().toLowerCase();
      if (itemText.indexOf(query) !== -1) {
        $(this).show();
      } else {
        $(this).hide();
      }
    });

    $('.sitemap-category-card').each(function () {
      const visibleItems = $(this).find('.sitemap-tree-list > li:visible').length;
      if (visibleItems > 0) {
        $(this).parent().show();
      } else {
        $(this).parent().hide();
      }
    });
  });
});
