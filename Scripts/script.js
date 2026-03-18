let colorCount = 0;
let body = document.body;

function changeColor() {
  if (colorCount == 0) {
    body.style.backgroundPosition = "bottom";
    colorCount = 1;
  } else {
    body.style.backgroundPosition = "top";
    colorCount = 0;
  }
}

setInterval(changeColor, 6000);

$(document).ready(function () {
  $("#PvP").on("click", function () {
    window.location.href = $(this).data("href");
  });

  $("#PvC").on("click", function () {
    window.location.href = $(this).data("href");
  });
});
