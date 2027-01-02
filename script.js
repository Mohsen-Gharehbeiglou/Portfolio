
/* ==============================
   COPY CONTACT INFORMATION
================================ */

const contactLinks = document.querySelectorAll(".contact-link");
const copyToast = document.getElementById("copyToast");

let toastTimer;

contactLinks.forEach(link => {

    link.addEventListener("click", async () => {

        const textToCopy = link.dataset.copy;

        try {

            await navigator.clipboard.writeText(textToCopy);

            copyToast.classList.add("show");

            clearTimeout(toastTimer);

            toastTimer = setTimeout(() => {
                copyToast.classList.remove("show");
            }, 2500);

        } catch (error) {

            console.error("Clipboard error:", error);

        }

    });

});


/* ==============================
   WEB3FORMS CONTACT FORM
================================ */

const contactForm = document.getElementById("contactForm");
const sendButton = document.getElementById("sendButton");
const formResult = document.getElementById("formResult");

contactForm.addEventListener("submit", async function (event) {

    event.preventDefault();

    sendButton.disabled = true;
    sendButton.querySelector("span").textContent = "Sending...";

    formResult.textContent = "";

    const formData = new FormData(contactForm);

    try {

        const response = await fetch(
            "https://api.web3forms.com/submit",
            {
                method: "POST",
                body: formData
            }
        );

        const result = await response.json();

        if (response.ok && result.success) {

            formResult.textContent =
                "Your message has been sent successfully!";

            formResult.style.color = "#249b62";

            contactForm.reset();

        } else {

            formResult.textContent =
                result.message || "Something went wrong. Please try again.";

            formResult.style.color = "#d9534f";

        }

    } catch (error) {

        formResult.textContent =
            "Unable to send your message. Please try again.";

        formResult.style.color = "#d9534f";

        console.error("Form error:", error);

    } finally {

        sendButton.disabled = false;

        sendButton.querySelector("span").textContent =
            "Send Message";

    }

});
