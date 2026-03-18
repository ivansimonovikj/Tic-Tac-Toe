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
  var nickname2 = "CPU";

  var score1 = 0;
  var score2 = 0;

  var current;
  var currentSession;
  var CurrentSessionCpu;

  $("#btnX").on("click", function () {
    current = $(this).text();
    currentSession = $(this).text();
    CurrentSessionCpu = getCpuSymbol();
    $("#playerChoice").animate({ opacity: "0" }, 500);
    $("#choiceText").animate({ opacity: "0" }, 500);
  });

  $("#btnO").on("click", function () {
    current = $(this).text();
    currentSession = $(this).text();
    CurrentSessionCpu = getCpuSymbol();
    $("#playerChoice").animate({ opacity: "0" }, 500);
    $("#choiceText").animate({ opacity: "0" }, 500);
  });

  $("#btnX").on("mouseover", function () {
    $(this).animate({ bottom: "5px" }, 500);
  });

  $("#btnX").on("mouseleave", function () {
    $(this).animate({ bottom: "0px" }, 250);
  });

  $("#btnO").on("mouseover", function () {
    $(this).animate({ bottom: "5px" }, 500);
  });

  $("#btnO").on("mouseleave", function () {
    $(this).animate({ bottom: "0px" }, 250);
  });

  function getCpuSymbol() {
    if (currentSession === "X") {
      return "O";
    } else {
      return "X";
    }
  }

  $("#scoreboard").html(`${nickname1}  ${score1} : ${score2}  ${nickname2}`);
  $("#currentPlayer").html(`P1's Turn`);

  $("#btn1").on("click", function () {
    $(this).animate({ top: "-5px" }, 100).animate({ top: "0px" }, 100);
    nickname1 = $("#first").val();
    $("#scoreboard").html(`${nickname1}  ${score1} : ${score2}  ${nickname2}`);
    $("#currentPlayer").html(`${nickname1}'s Turn`);
  });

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
    $("#currentPlayer").html(`${nickname1}'s Turn`);
    $("#scoreboard").css("fontSize", "2rem");
    $("#scoreboard").fadeOut(1000, function () {
      $("#scoreboard")
        .html(`${nickname1}  ${score1} : ${score2}  ${nickname2}`)
        .fadeIn(500);
    });
    current = currentSession;
    counter = "1";
    gameOver = false;
  }

  function declareWinner(value) {
    gameOver = true;
    if (value === currentSession) {
      $("#scoreboard").html(`THE WINNER IS ${nickname1}`);
      $("#scoreboard").css("fontSize", "3rem");
      $("#scoreboard")
        .animate({ top: "-20px" }, 500)
        .animate({ top: "0px" }, 200);
    } else if (value === CurrentSessionCpu) {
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

  var counter = "1";
  var gameOver = false;

  if (counter === "1") {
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
        }
        if (winner === currentSession) {
          score1++;
          declareWinner(currentSession);
          $("#first").text(`${nickname1} IS THE WINNER!`);
        } else if (winner === CurrentSessionCpu) {
          score2++;
          declareWinner(CurrentSessionCpu);
        }
        counter = "2";
        if (gameOver) {
          reset();
        }

        if (counter === "2") {
          setTimeout(function () {
            CPUplacing();
            setTimeout(function () {
              var winner = checkWinner();
              var full = isFull();
              if (full && winner === "-1") {
                declareWinner("DRAW");
              }
              if (winner === currentSession) {
                score1++;
                declareWinner(currentSession);
                $("#first").text(`${nickname1} IS THE WINNER!`);
              } else if (winner === CurrentSessionCpu) {
                score2++;
                declareWinner(CurrentSessionCpu);
                $("#first").text(`${nickname2} IS THE WINNER!`);
              }
              counter = "1";
              if (gameOver) {
                reset();
              }
            }, 500);
          }, 700);
        }
      }
    });
  }

  var lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];

  function CPUplacing() {
    var fields = $(".fields");
    var contents = fields
      .map(function () {
        return $(this).text().trim();
      })
      .get();

    for (let line of lines) {
      let [a, b, c] = line;
      let marks = [contents[a], contents[b], contents[c]];
      if (
        marks.filter((x) => x === CurrentSessionCpu).length === 2 &&
        marks.includes("")
      ) {
        let emptyIndex = line[marks.indexOf("")];
        $(fields[emptyIndex]).text(CurrentSessionCpu);
        return;
      }
    }

    for (let line of lines) {
      let [a, b, c] = line;
      let marks = [contents[a], contents[b], contents[c]];
      if (
        marks.filter((x) => x === currentSession).length === 2 &&
        marks.includes("")
      ) {
        let emptyIndex = line[marks.indexOf("")];
        $(fields[emptyIndex]).text(CurrentSessionCpu);
        return;
      }
    }

    if (contents[4] === "") {
      $(fields[4]).text(CurrentSessionCpu);
      return;
    }

    let emptyFields = fields.filter(function () {
      return $(this).text().trim() === "";
    });
    let randomIndex = Math.floor(Math.random() * emptyFields.length);
    $(emptyFields[randomIndex]).text(CurrentSessionCpu);
  }
});
