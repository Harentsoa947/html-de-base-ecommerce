(function($){
    "use strict";

    var mainWindow = $(window),
        productCarousel = $('.product-carousel'),
        bootstrapTouchSlider = $('#bootstrap-touch-slider');

    mainWindow.on('load', function(){
        $('#status').fadeOut();
        $('#preloader').delay(350).fadeOut('slow');
        $('body').delay(350).css({
            'overflow': 'visible'
        });
        

        // Défilement d'image
        productCarousel.owlCarousel({
            loop: true,
            autoplay: true,
            margin: 15,
            dots: false,
            animateIn: true,
            responsiveClass: true,
            navText: [
                '<i class="fa fa-angle-left"></i>',
                '<i class="fa fa-angle-right"></i>'
            ],
            responsive: {
                0: {        // de 0 à 599 pixels de large (Smartphone)
                    items: 1, //  affiche une seul produit
                    nav: true // barre de navigation
                },
                600: {
                    items: 3,
                    nav: true
                },
                1000: {
                    items: 4,
                    nav: true,
                    loop: true
                }
            }
        });


        bootstrapTouchSlider.bsTouchSlider();

    })

})(jQuery);