const messages = [
    "Welcome to Seychelles, Mr. Independent 😏",
    "Missing me yet? 😌",
    "I know this is not easy for you...",
    "But I also know you’ll figure it out 💪",
    "And hey… don’t act strong all the time",
    "If it gets too much… just text me ❤️"
];

let index = 0;

function nextMessage() {
    index = (index + 1) % messages.length;
    document.getElementById("message").innerText = messages[index];
}

function showSecret() {
    document.getElementById("secret").style.display = "block";
}