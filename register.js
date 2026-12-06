// Paste your function's URL here
const FUNCTION_URL = "https://txtohfkyttiugwqgkdsw.supabase.co/functions/v1/register";

const form = document.getElementById("register-form");
const statusText = document.getElementById("status");
const button = form.querySelector("button");

form.addEventListener("submit", async (event) => {
    event.preventDefault();
    button.disabled = true;
    statusText.textContent = "Registering...";

    const data = Object.fromEntries(new FormData(form));
    data.full_name = `${data.first_name.trim()} ${data.last_name.trim()}`;

    try {
        const response = await fetch(FUNCTION_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data)
        });
        const result = await response.json();
        statusText.textContent = result.message;
        if (response.ok) form.reset();
    } catch {
        statusText.textContent = "Something went wrong. Check your connection and try again.";
    }
    button.disabled = false;
});
