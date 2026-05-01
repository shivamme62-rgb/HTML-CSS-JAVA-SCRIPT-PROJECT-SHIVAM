const form = document.getElementById("loginForm");

// When user clicks anywhere inside the form
form.addEventListener("focusin", () => {
    form.classList.add("glow");
});

// When user clicks outside the form
form.addEventListener("focusout", () => {
    // Small delay to check if focus moved inside form or outside
    setTimeout(() => {
        if (!form.contains(document.activeElement)) {
            form.classList.remove("glow");
        }
    }, 10);
});