$(document).ready(function () {

    // emoji pairs for the cards
    var symbols = ["🍎", "🍌", "🍇", "🍒", "🌟", "🎈", "🎵", "🐶"];

    var cards = []; // will hold shuffled cards
    var flippedCards = []; // cards currently flipped (max 2)
    var matchedPairs = 0;
    var totalPairs = symbols.length;
    var moves = 0;
    var timerStarted = false;
    var seconds = 0;
    var timerInterval;
    var lockBoard = false; // prevent clicking while checking

    // shuffle function (Fisher-Yates)
    function shuffle(array) {
        for (var i = array.length - 1; i > 0; i--) {
            var j = Math.floor(Math.random() * (i + 1));
            var temp = array[i];
            array[i] = array[j];
            array[j] = temp;
        }
        return array;
    }

    // create the game board
    function createBoard() {
        // double the symbols to make pairs
        cards = symbols.concat(symbols);
        cards = shuffle(cards);

        $("#gameBoard").empty();

        for (var i = 0; i < cards.length; i++) {
            var cardDiv = $("<div></div>");
            cardDiv.addClass("card");
            cardDiv.attr("data-symbol", cards[i]);
            cardDiv.text("?");
            $("#gameBoard").append(cardDiv);
        }
    }

    // start timer
    function startTimer() {
        timerInterval = setInterval(function () {
            seconds++;
            $("#timer").text(seconds);
        }, 1000);
    }

    // stop timer
    function stopTimer() {
        clearInterval(timerInterval);
    }

    // reset game
    function resetGame() {
        flippedCards = [];
        matchedPairs = 0;
        moves = 0;
        seconds = 0;
        timerStarted = false;
        lockBoard = false;
        $("#moves").text("0");
        $("#timer").text("0");
        $("#winMessage").fadeOut();
        stopTimer();
        createBoard();
    }

    // handle card click
    $(document).on("click", ".card", function () {

        // dont do anything if board is locked or card already flipped/matched
        if (lockBoard) return;
        if ($(this).hasClass("flipped") || $(this).hasClass("matched")) return;

        // start timer on first click
        if (!timerStarted) {
            startTimer();
            timerStarted = true;
        }

        // flip the card
        $(this).addClass("flipped");
        $(this).text($(this).attr("data-symbol"));

        flippedCards.push($(this));

        // if 2 cards are flipped, check for match
        if (flippedCards.length === 2) {
            moves++;
            $("#moves").text(moves);
            lockBoard = true;

            var card1 = flippedCards[0];
            var card2 = flippedCards[1];

            if (card1.attr("data-symbol") === card2.attr("data-symbol")) {
                // its a match!
                card1.addClass("matched");
                card2.addClass("matched");
                matchedPairs++;

                // play match sound
                var matchSound = document.getElementById("matchSound");
                matchSound.currentTime = 0;
                matchSound.play().catch(function () {});

                flippedCards = [];
                lockBoard = false;

                // check win
                if (matchedPairs === totalPairs) {
                    stopTimer();
                    setTimeout(function () {
                        $("#winMessage").fadeIn();
                    }, 500);
                }

            } else {
                // not a match, flip back after 1 second
                var wrongSound = document.getElementById("wrongSound");
                wrongSound.currentTime = 0;
                wrongSound.play().catch(function () {});

                setTimeout(function () {
                    card1.removeClass("flipped");
                    card1.text("?");
                    card2.removeClass("flipped");
                    card2.text("?");
                    flippedCards = [];
                    lockBoard = false;
                }, 1000);
            }
        }
    });

    // restart button
    $("#restartBtn").on("click", function () {
        resetGame();
    });

    // start the game
    createBoard();

});
