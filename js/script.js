$(function () {
    // Tabs
    $(".tab-panel").hide();
    $(".tab-panel").first().show();
    $(".tab-button").removeClass("tab-active");
    $(".tab-button").first().addClass("tab-active");

    $(".tab-button").on("click", function () {
        $(".tab-button").removeClass("tab-active");
        $(this).addClass("tab-active");

        $(".tab-panel").hide();
        $("#" + $(this).data("tab")).show();
    });

    // FAQ
    $(".faq-question").on("click", function () {
        $(this).toggleClass("faq-open");
        $(this).next(".faq-answer").slideToggle();
    });
});