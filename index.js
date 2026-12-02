const textInput = document.querySelector("#text-input");
const errorMessage = document.querySelector("#error-message");
const countBtn = document.querySelector("#count-btn");
const vowelCount = document.querySelector("#vowel-count");
const resetBtn = document.querySelector("#reset-btn");

countBtn.addEventListener("click", function() {
    const text = textInput.value.trim().toLowerCase();
    textInput.classList.remove("error");
    errorMessage.textContent = "";

    let isValid = true;

    if (text === "") {
        textInput.classList.add("error");
        errorMessage.textContent = "Please enter your text";
        isValid = false;
    }
    if (isValid === false) {
        return;
    }

    const vowels = "aeoui";
    let count = 0;
    for (let i=0; i<text.length; i++) {
        if (vowels.includes(text[i])) {
            count++;
        }
    }
    vowelCount.textContent = count;
});

resetBtn.addEventListener("click", function() {
    textInput.value = "";
    textInput.classList.remove("error");
    errorMessage.textContent = "";
    vowelCount.textContent = "0";
});

textInput.addEventListener("input", function() {
    textInput.classList.remove("error");
    errorMessage.textContent = "";
})