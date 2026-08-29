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

  $('.journal-tag-btn').on('click', function () {
    $('.journal-tag-btn').removeClass('active');
    $(this).addClass('active');

    const cat = $(this).data('category');

    if (cat === 'all') {
      $('.story-item').fadeIn(300);
    } else {
      $('.story-item').hide();
      $(`.story-item[data-category="${cat}"]`).fadeIn(300);
    }
  });

  $('.btn-read-story').on('click', function (e) {
    e.preventDefault();
    const title = $(this).data('story-title') || 'Journal Story';
    const author = $(this).data('story-author') || 'LUNARA Editorial';
    const date = $(this).data('story-date') || 'Autumn 2026';
    const content = $(this).data('story-content') || 'In our atelier, garments are not simply cut and sewn; they are sculpted into existence through deep respect for fiber structure, human form, and unhurried craftsmanship.';
    const img = $(this).data('story-img') || '';

    $('#storyModalTitle').text(title);
    $('#storyModalMeta').text(`${date} • ${author}`);
    $('#storyModalImg').attr('src', img).attr('alt', title);
    $('#storyModalBody').text(content);

    const modalEl = document.getElementById('storyModal');
    if (modalEl) {
      const modal = new bootstrap.Modal(modalEl);
      modal.show();
    }
  });
});
