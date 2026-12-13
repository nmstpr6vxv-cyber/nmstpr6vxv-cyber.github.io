/*jslint browser, this*/
/*global jQuery*/

(function ($) {
    "use strict";

    $(function () {
        const slider = $(".slider");

        function showPage(slick, current) {
            const size = slick.options.slidesToShow;
            const total = Math.ceil(slick.slideCount / size);
            const page = Math.ceil(current / size) + 1;

            $(".pager-text").text("Страница " + page + " из " + total);
        }

        slider.on("init reInit breakpoint", function (ignore, slick) {
            showPage(slick, slick.currentSlide);
        });
        slider.on("afterChange", function (ignore, slick, current) {
            showPage(slick, current);
        });

        slider.slick({
            appendDots: $(".pager-dots"),
            dots: true,
            infinite: false,
            nextArrow: $(".arrow-next"),
            prevArrow: $(".arrow-prev"),
            responsive: [{
                breakpoint: 768,
                settings: {slidesToScroll: 1, slidesToShow: 1}
            }],
            slidesToScroll: 3,
            slidesToShow: 3
        });
    });
}(jQuery));
