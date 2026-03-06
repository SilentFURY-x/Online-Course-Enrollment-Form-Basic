window.onload = function () {
    document.getElementById("studentName").focus();
};

function courseSelectionChange() {
    const course = document.getElementById("course").value;
    const feedback = document.getElementById("courseFeedback");

    if (course !== "") {
        feedback.innerText = "Excellent choice!";
    } else {
        feedback.innerText = "";
    }
}

function showGuidance() {
    document.getElementById("textareaGuidance").style.display = "block";
}

function hideGuidance() {
    document.getElementById("textareaGuidance").style.display = "none";
}

function resetForm() {
    document.getElementById("enrollmentForm").reset();
    document.getElementById("courseFeedback").innerText = "";
    document.getElementById("successSection").style.display = "none";

    const canvas = document.getElementById("successCanvas");
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    document.getElementById("studentName").focus();
}

function validateForm(event) {
    event.preventDefault();

    const fieldsToValidate = [
        document.getElementById("studentName"),
        document.getElementById("course")
    ];

    let isValid = true;
    let i = 0;

    while (i < fieldsToValidate.length) {
        if (fieldsToValidate[i].value.trim() === "") {
            alert("Please fill out all required fields (Name and Course).");
            fieldsToValidate[i].focus();
            isValid = false;
            break;
        }
        i++;
    }

    if (isValid) {
        document.getElementById("successSection").style.display = "block";
        drawCanvasShape();
    }

    return isValid;
}

function drawCanvasShape() {
    const canvas = document.getElementById("successCanvas");
    if (canvas.getContext) {
        const ctx = canvas.getContext("2d");

        ctx.fillStyle = "#4CAF50";
        ctx.fillRect(25, 25, 150, 50);

        ctx.fillStyle = "white";
        ctx.font = "20px Arial";
        ctx.fillText("Enrolled!", 60, 58);
    }
}