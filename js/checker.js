
const checkerButton = document.getElementById("checkerButton");

checkerButton.addEventListener("click", function () {
    document.body.classList.toggle("checker-active");

    const checkerActive = document.body.classList.contains("checker-active");

    checkerButton.textContent = checkerActive
        ? "Checker: ON"
        : "Checker: OFF";
});
