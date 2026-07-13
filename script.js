// javascript
// =============================
// Fashion Store JavaScript
// =============================


// =============================
// Live Date & Time
// =============================

function updateDateTime() {

    const now = new Date();

    const options = {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
    };

    const date = now.toLocaleDateString("en-US", options);
    const time = now.toLocaleTimeString();

    const datetime = document.getElementById("datetime");

    if (datetime) {
        datetime.innerHTML = `${ date } <br> ${time}`;
    }

}

    updateDateTime();

    setInterval(updateDateTime, 1000);


    // =============================
    // Add to Cart Button
    // =============================

    const cartButtons = document.querySelectorAll(".add-cart");

cartButtons.forEach(button => {

        button.addEventListener("click", function () {

            alert("✅ Product added to cart successfully!");

        });

});


    // =============================
    // Contact Form Validation
    // =============================

    const contactForm = document.getElementById("contactForm");

    if (contactForm) {

        contactForm.addEventListener("submit", function (e) {

            e.preventDefault();

            const name = document.getElementById("name").value.trim();

            const email = document.getElementById("email").value.trim();

            const phone = document.getElementById("phone").value.trim();

            const message = document.getElementById("message").value.trim();

            if (
                name === "" ||
                email === "" ||
                phone === "" ||
                message === ""
            ) {

                alert("Please fill in all fields.");

                return;

            }

            const emailPattern =
                /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!emailPattern.test(email)) {

                alert("Please enter a valid email.");

                return;

            }

            alert("🎉 Thank you! Your message has been sent.");

            contactForm.reset();

        });

}


    // =============================
    // Scroll to Top Button
    // =============================

    const topBtn = document.createElement("button");

    topBtn.innerHTML = "↑";

    topBtn.id = "topBtn";

    document.body.appendChild(topBtn);

    topBtn.style.position = "fixed";
    topBtn.style.bottom = "20px";
    topBtn.style.right = "20px";
    topBtn.style.padding = "10px 15px";
    topBtn.style.fontSize = "22px";
    topBtn.style.border = "none";
    topBtn.style.borderRadius = "50%";
    topBtn.style.background = "#212529";
    topBtn.style.color = "white";
    topBtn.style.cursor = "pointer";
    topBtn.style.display = "none";
    topBtn.style.zIndex = "999";

    window.addEventListener("scroll", function () {

    if (window.scrollY > 300) {

        topBtn.style.display = "block";

    } else {

        topBtn.style.display = "none";

    }

});

    topBtn.addEventListener("click", function () {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

});

