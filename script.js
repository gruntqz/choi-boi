let time = 10;
let playerBet = null;
let dice = document.querySelectorAll(".dice");
let road = document.getElementById("road");

function bet(choice) {
    playerBet = choice;
    document.getElementById("status").innerText =
        "Bạn chọn: " + choice.toUpperCase();
}

function startRound() {
    time = 10;
    playerBet = null;
    document.getElementById("status").innerText = "Đang đặt cược...";
    dice.forEach(d => d.innerText = "?");

    let countdown = setInterval(() => {
        document.getElementById("timer").innerText = time;
        time--;

        if (time < 0) {
            clearInterval(countdown);
            rollDice();
        }
    }, 1000);
}

function rollDice() {
    dice.forEach(d => d.classList.add("shake"));
    document.getElementById("status").innerText = "Đang lắc xúc xắc...";

    setTimeout(() => {
        dice.forEach(d => d.classList.remove("shake"));

        let d1 = rand();
        let d2 = rand();
        let d3 = rand();

        dice[0].innerText = d1;
        dice[1].innerText = d2;
        dice[2].innerText = d3;

        let total = d1 + d2 + d3;
        let result = total >= 11 ? "tai" : "xiu";

        addRoad(result);

        document.getElementById("status").innerText =
            "Kết quả: " + result.toUpperCase() +
            " (Tổng " + total + ")";

        // tự chạy ván mới
        setTimeout(startRound, 2000);

    }, 3000);
}

function addRoad(result) {
    let dot = document.createElement("div");
    dot.classList.add("road-item", result);
    road.appendChild(dot);
}

function rand() {
    return Math.floor(Math.random() * 6) + 1;
}

// khởi động
startRound();
