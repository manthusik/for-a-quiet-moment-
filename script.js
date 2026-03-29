function checkPassword() {
    const password = document.getElementById("passwordInput").value;

    if (password === "1993-10-08") {
        document.getElementById("lockScreen").style.display = "none";
        document.getElementById("mainContent").style.display = "block";
    } else {
        alert("Wrong password 💔");
    }
}

function showMessage(type) {
    const container = document.getElementById("storyContainer");
    container.innerHTML = "";

    let messages = [];

    if (type === "lonely") {
        messages = [
            "Hey… you're not really alone 🤍",
            "Even if I’m far… I’m still here",
            "Just one text away from you 💙"
        ];
    }

    if (type === "tired") {
        messages = [
            "It’s okay to feel tired…",
            "You don’t have to prove anything to anyone",
            "Rest a bit… you deserve it 🤍"
        ];
    }

    if (type === "overwhelmed") {
        messages = [
            "I know everything feels too much right now…",
            "New place… new life… new pressure",
            "But you don’t have to carry it alone 💙"
        ];
    }

    let msgIndex = 0;

    function typeLine() {
        if (msgIndex >= messages.length) return;

        const line = document.createElement("p");
        line.classList.add("line");
        container.appendChild(line);

        let charIndex = 0;

        function typeChar() {
            if (charIndex < messages[msgIndex].length) {
                line.innerHTML += messages[msgIndex][charIndex];
                charIndex++;
                setTimeout(typeChar, 40);
            } else {
                msgIndex++;
                setTimeout(typeLine, 1000);
            }
        }

        typeChar();
    }

    typeLine();
}
