var level = 1;
var patternGame = [];
var userPlay = [];

$(document).on("keydown", function () {
    gameStart();
    patternGame = [];
});

function gameStart() {
    for (var i = 0; i < level; i++) {
        var randomNum = Math.floor(Math.random() * 4) + 1;
        patternGame.push(randomNum);

        switch (randomNum) {
            case 1:
                $("#green").addClass("pressed");
                setTimeout(function () {
                    $("#green").removeClass("pressed");
                }, 200);
                break;

            case 2:
                $("#red").addClass("pressed");
                setTimeout(function () {
                    $("#red").removeClass("pressed");
                }, 200);
                break;

            case 3:
                $("#yellow").addClass("pressed");
                setTimeout(function () {
                    $("#yellow").removeClass("pressed");
                }, 200);
                break;

            case 4:
                $("#blue").addClass("pressed");
                setTimeout(function () {
                    $("#blue").removeClass("pressed");
                }, 200);
                break;
        }
    }

    console.log("Game Pattern:", patternGame);
}

$(".btn").on("click", function (evnt) {
    console.log(evnt);
});