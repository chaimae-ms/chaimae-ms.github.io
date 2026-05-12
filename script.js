$(document).ready(function() {

  // Animation des barres de compétences au scroll
  function animerBarres() {
    $('.progression').each(function() {
      let position = $(this).offset().top;
      let scroll = $(window).scrollTop() + $(window).height();
      if (scroll > position) {
        let largeur = $(this).data('width');
        $(this).css('width', largeur);
      }
    });
  }

  $(window).on('scroll', animerBarres);
  animerBarres();

  // Effet survol sur les items de la timeline
  $('.timeline-item').hover(
    function() {
      $(this).find('.timeline-content').css('background', '#e8eaf6');
    },
    function() {
      $(this).find('.timeline-content').css('background', '#f5f5f5');
    }
  );

  // Navigation smooth scroll
  $('nav a').on('click', function(e) {
    e.preventDefault();
    let cible = $(this).attr('href');
    $('html, body').animate({
      scrollTop: $(cible).offset().top - 70
    }, 800);
  });

  // Validation du formulaire contact
  $(document).on('submit', '#formulaire-contact', function(e) {
    e.preventDefault();

    let nom = $('#nom-contact').val()
    let email = $('#email-contact').val()
    let message = $('#message-contact').val()
    let valide = true

    $('#nom-contact, #email-contact, #message-contact').removeClass('erreur')

    if (nom === '') {
      $('#nom-contact').addClass('erreur')
      valide = false
    }

    if (email === '' || !email.includes('@')) {
      $('#email-contact').addClass('erreur')
      valide = false
    }

    if (message === '') {
      $('#message-contact').addClass('erreur')
      valide = false
    }

    if (valide) {
      $('#formulaire-contact').after('<p class="message-succes">Message envoyé avec succès !</p>')
      $('#formulaire-contact')[0].reset()
    }
  })

})