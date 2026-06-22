const logo = document.querySelector(".navbar-logo");

logo?.addEventListener("mouseenter", () => {
    logo.style.transform = "scale(1.15) rotate(10deg)";
});

logo?.addEventListener("mouseleave", () => {
    logo.style.transform = "scale(1) rotate(0deg)";
});

const offerTab = document.getElementById("offerTab");
const offerDrawer = document.getElementById("offerDrawer");
const offerArrow = document.getElementById("offerArrow");
const closeOffer = document.getElementById("closeCouponDrawer");

offerTab?.addEventListener("click", () => {

    offerDrawer.classList.toggle("active");

    if(offerDrawer.classList.contains("active")){
        offerArrow.style.transform = "rotate(180deg)";
    }
    else{
        offerArrow.style.transform = "rotate(0deg)";
    }
});

closeOffer?.addEventListener("click", () => {
    offerDrawer.classList.remove("active");
    offerArrow.style.transform = "rotate(0deg)";
});

$(document).ready(function(){

    $("#offerTrigger").click(function(){

        $("#offerPanel").toggleClass("show");

        $(".offer-count").fadeOut();

    });

    $("#closeNotificationPanel").click(function(){

        $("#offerPanel").removeClass("show");

    });

    $("#offerTab").click(function(){

        $("#offerDrawer").toggleClass("active");

        $(this).toggleClass("active");

    });

    $("#closeCouponDrawer").click(function(){

        $("#offerDrawer").removeClass("active");

        $("#offerTab").removeClass("active");

    });

});

