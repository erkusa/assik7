$(document).ready(function () {
  console.log("jQuery is ready!");

  $("#styleChange").click(function () {
    $("#byId").text("changed by id");
    $(".byClass").html("<b>changed by class</b>");
    $("p").css("color", "purple");
  });

  $("#hideBtn").click(() => $("#hideShowText").hide());
  $("#showBtn").click(() => $("#hideShowText").show());
  $("#toggleBtn").click(() => $("#hideShowText").toggle());

  $("#fadeInBtn").click(() => $("#fadeImage").fadeIn());
  $("#fadeOutBtn").click(() => $("#fadeImage").fadeOut());
  $("#fadeToggleBtn").click(() => $("#fadeImage").fadeToggle());

  $("#slideUpBtn").click(() => $("#panel").slideUp());
  $("#slideDownBtn").click(() => $("#panel").slideDown());
  $("#slideToggleBtn").click(() => $("#panel").slideToggle());

  $("#addItem").click(() => $("#list").append("<li>new item</li>"));
  $("#removeItem").click(() => $("#list li:last").remove());

  $("#changeImgBtn").click(() => $("#changeImg").attr("src", "https://media.istockphoto.com/id/1333589684/ru/%D1%84%D0%BE%D1%82%D0%BE/%D0%B2%D0%B8%D0%B4-%D1%81-%D0%B2%D0%BE%D0%B7%D0%B4%D1%83%D1%85%D0%B0-%D0%BD%D0%B0-%D1%86%D0%B5%D0%BD%D1%82%D1%80%D0%B0%D0%BB%D1%8C%D0%BD%D1%83%D1%8E-%D1%87%D0%B0%D1%81%D1%82%D1%8C-%D0%B3%D0%BE%D1%80%D0%BE%D0%B4%D0%B0-%D0%B0%D0%BB%D0%BC%D0%B0%D1%82%D1%8B.jpg?s=612x612&w=0&k=20&c=_IJXwCYANB7R2sZjJ061WjDoyJX53cMDL4LyQ9MkFfc="));
  $("#changeLinkBtn").click(() => $("#myLink").attr("href", "https://www.youtube.com/").text("visit youtube"));

  $("#nameInput").on("keyup", function () {
    $("#showName").text($(this).val());
  });
  $("#emailInput").on("keyup", function () {
    $("#showEmail").text($(this).val());
  });

  $("#animateBasic").click(function () {
    $("#animateBox").animate(
      { left: "200px", height: "150px", width: "150px" },
      1000
    );
  });

  $("#animateSteps").click(function () {
    $("#animateBox")
      .animate({ left: "200px" }, 600)
      .animate({ top: "100px" }, 600)
      .animate({ width: "50px", height: "50px" }, 600)
      .animate(
        { left: "0px", top: "0px", width: "100px", height: "100px" },
        600
      );
  });

  $("#animateCombo").click(function () {
    $("#animateBox").animate(
      { left: "150px", opacity: 0.5, height: "120px", width: "120px" },
      1000
    );
  });

  $(".thumb").click(function () {
    const src = $(this).attr("src");

    if ($("#largeImage").is(":visible")) {
      $("#largeImage").fadeOut(200, function () {
        $(this).attr("src", src).fadeIn(400);
      });
    } else {
      $("#largeImage").attr("src", src).fadeIn(400);
    }
  });

  $("#largeImage").click(function () {
    $(this).fadeOut(300);
  });
});

function showSection(id) {
  document
    .querySelectorAll(".content-section")
    .forEach((sec) => sec.classList.add("hidden"));
  document.getElementById(id).classList.remove("hidden");
}