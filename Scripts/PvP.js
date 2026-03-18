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
  var nickname1 = "P1";
  var nickname2 = "P2";

  var score1 = 0;
  var score2 = 0;

  $("#scoreboard").html(`${nickname1}  ${score1} : ${score2}  ${nickname2}`);
  $("#currentPlayer").html(`P1's Turn`);

  $("#btn1").on("click", function () {
    $(this).animate({ top: "-5px" }, 100).animate({ top: "0px" }, 100);
    nickname1 = $("#first").val();
    $("#scoreboard").html(`${nickname1}  ${score1} : ${score2}  ${nickname2}`);
    $("#currentPlayer").html(`${nickname1}'s Turn`);
  });

  $("#btn2").on("click", function () {
    $(this).animate({ top: "-5px" }, 100).animate({ top: "0px" }, 100);
    nickname2 = $("#second").val();
    $("#scoreboard").html(`${nickname1}  ${score1} : ${score2}  ${nickname2}`);
  });

  var current = "X";

  function changeUserInput() {
    if (current === "X") {
      current = "O";
    } else {
      current = "X";
    }
  }

  function checkWinner() {
    var fields = document.querySelectorAll(".fields");
    var contents = Array.from(fields).map((el) => el.textContent);
    if (
      contents[0] != "" &&
      contents[0] === contents[1] &&
      contents[0] === contents[2]
    ) {
      return contents[0];
    } else if (
      contents[3] != "" &&
      contents[3] === contents[4] &&
      contents[3] === contents[5]
    ) {
      return contents[3];
    } else if (
      contents[6] != "" &&
      contents[6] === contents[7] &&
      contents[6] === contents[8]
    ) {
      return contents[6];
    } else if (
      contents[0] != "" &&
      contents[0] === contents[3] &&
      contents[0] === contents[6]
    ) {
      return contents[0];
    } else if (
      contents[1] != "" &&
      contents[1] === contents[4] &&
      contents[1] === contents[7]
    ) {
      return contents[1];
    } else if (
      contents[2] != "" &&
      contents[2] === contents[5] &&
      contents[2] === contents[8]
    ) {
      return contents[2];
    } else if (
      contents[0] != "" &&
      contents[0] === contents[4] &&
      contents[0] === contents[8]
    ) {
      return contents[0];
    } else if (
      contents[2] != "" &&
      contents[2] === contents[4] &&
      contents[2] === contents[6]
    ) {
      return contents[2];
    } else {
      return "-1";
    }
  }

  function isFull() {
    var empty = $(".fields").filter(function () {
      return $(this).text() === "";
    });
    return empty.length === 0;
  }

  function reset() {
    $(".fields").filter(function () {
      $(this).text("");
    });
    $("#currentPlayer").removeClass("btnNickname");
    $("#currentPlayer").html(`${nickname1}'s Turn`);
    $("#scoreboard").css("fontSize", "2rem");
    $("#scoreboard").fadeOut(1000, function () {
      $("#scoreboard")
        .html(`${nickname1}  ${score1} : ${score2}  ${nickname2}`)
        .fadeIn(500);
    });
    current = "X";
  }

  function declareWinner(value) {
    if (value === "X") {
      $("#scoreboard").html(`THE WINNER IS ${nickname1}`);
      $("#scoreboard").css("fontSize", "3rem");
      $("#scoreboard")
        .animate({ top: "-20px" }, 500)
        .animate({ top: "0px" }, 200);
    } else if (value === "O") {
      $("#scoreboard").html(`THE WINNER IS ${nickname2}`);
      $("#scoreboard").css("fontSize", "3rem");
      $("#scoreboard")
        .animate({ top: "-20px" }, 500)
        .animate({ top: "0px" }, 200);
    } else if (value === "DRAW") {
      $("#scoreboard").html(`DRAW`);
      $("#scoreboard").css("fontSize", "3rem");
      $("#scoreboard")
        .animate({ top: "-20px" }, 500)
        .animate({ top: "0px" }, 200);
    }
  }

  $(".fields").on("click", function () {
    var data = $(this).text();
    if (data === "X" || data === "O") {
      alert("THIS FIELD IS ALREADY TAKEN!");
    } else {
      $(this).text(current);
      var winner = checkWinner();
      var full = isFull();
      if (full && winner === "-1") {
        declareWinner("DRAW");
        $("#currentPlayer").text("Play Again!");
        $("#currentPlayer").css("cursor", "pointer");
        $("#currentPlayer").addClass("btnNickname");
        $("#currentPlayer").on("click", reset);
      }
      if (winner === "X") {
        score1++;
        declareWinner("X");
        $("#first").text(`${nickname1} IS THE WINNER!`);
        $("#currentPlayer").text(`PLAY AGAIN!`);
        $("#currentPlayer").css("cursor", "pointer");
        $("#currentPlayer").addClass("btnNickname");
        $("#currentPlayer").on("click", reset);
      } else if (winner === "O") {
        score2++;
        declareWinner("O");
        $("#first").text(`${nickname2} IS THE WINNER!`);
        $("#currentPlayer").text(`PLAY AGAIN!`);
        $("#currentPlayer").css("cursor", "pointer");
        $("#currentPlayer").addClass("btnNickname");
        $("#currentPlayer").on("click", reset);
      }
      changeUserInput();
    }
  });
});
