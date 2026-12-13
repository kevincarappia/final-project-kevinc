$(function () {


        / / Tabs: show the first panel, hide the rest 
        $(".tab-panel").hide();
        $(".tab-panel").first().show();


        $(".tab-button").click(function() {
            $(".tab-button"). removeClass ("tab-active");
            $(this).addClass("tab-active");


            $(".tab-panel").hide();
            $("#" + $(this).data("tab")).show();
        });
    });