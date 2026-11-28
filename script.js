
const display = document.getElementById("display");
const songPlayer = document.getElementById("song-player");

let currentInput = "";
let firstNumber = null;
let operator = null;
let shouldReset = false;

// Song database
const songDatabase = {
    1: { file: "songs/song1.mp3" },
    2: { file: "songs/song2.mp3" },
    3: { file: "songs/song3.mp3" },
    4: { file: "songs/song4.mp3" },
    5: { file: "songs/song5.mp3" },
    6: { file: "songs/song6.mp3" },
    7: { file: "songs/song7.mp3" },
    8: { file: "songs/song8.mp3" },
    9: { file: "songs/song9.mp3" },
    10: { file: "songs/song10.mp3" }
};

// Play the song assigned to the result
function findSong(result) {
    const song = songDatabase[result];

    songPlayer.pause();
    songPlayer.currentTime = 0;

    if (!song) {
        songPlayer.removeAttribute("src");
        songPlayer.load();
        return;
    }

    songPlayer.src = song.file;
    songPlayer.load();

    songPlayer.play().catch(() => {
        // Playback may require another user interaction.
    });
}

// Calculator buttons
document.querySelectorAll(".buttons button").forEach(button => {
    button.addEventListener("click", () => {
        const value = button.dataset.value;

        // Clear
        if (value === "C") {
            currentInput = "";
            firstNumber = null;
            operator = null;
            shouldReset = false;

            display.textContent = "0";

            songPlayer.pause();
            songPlayer.currentTime = 0;
            songPlayer.removeAttribute("src");
            songPlayer.load();

            return;
        }

        // Number input
        if ("0123456789".includes(value)) {
            if (shouldReset) {
                currentInput = "";
                shouldReset = false;
            }

            currentInput += value;
            display.textContent = currentInput;
            return;
        }

        // Operators
        if (["+", "−", "×", "÷"].includes(value)) {
            if (currentInput === "") return;

            firstNumber = Number(currentInput);
            operator = value;
            currentInput = "";
            shouldReset = false;

            return;
        }

        // Calculate
        if (value === "=") {
            if (
                firstNumber === null ||
                operator === null ||
                currentInput === ""
            ) return;

            const secondNumber = Number(currentInput);
            let result;

            switch (operator) {
                case "+":
                    result = firstNumber + secondNumber;
                    break;

                case "−":
                    result = firstNumber - secondNumber;
                    break;

                case "×":
                    result = firstNumber * secondNumber;
                    break;

                case "÷":
                    result = secondNumber !== 0
                        ? firstNumber / secondNumber
                        : "Error";
                    break;
            }

            display.textContent = result;

            if (
                Number.isInteger(result) &&
                result >= 1 &&
                result <= 100
            ) {
                findSong(result);
            } else {
                songPlayer.pause();
                songPlayer.removeAttribute("src");
                songPlayer.load();
            }

            currentInput = String(result);
            firstNumber = null;
            operator = null;
            shouldReset = true;
        }
    });
});
