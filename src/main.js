const languageFunction = (button, icon, dropdown) => {
    const langBtn = document.querySelector(button);
    const btnArrow = document.querySelector(icon);
    const langDropdown = document.querySelector(dropdown);

    langBtn.addEventListener('click', (event) => {
        event.stopPropagation();
        langDropdown.classList.toggle('active-dropdown');
        btnArrow.classList.toggle('active-icon');
    });

    document.addEventListener('click', (event) => {
        if (!langBtn.contains(event.target) && !langDropdown.contains(event.target)) {
            langDropdown.classList.remove('active-dropdown');
            btnArrow.classList.remove('active-icon');
        }
    });
};

languageFunction(
    ".header-btn",
    '.header-btn i',
    '.language-dropdown'
);
languageFunction(
    ".header-mobile-lang button",
    '.header-mobile-lang button i',
    '.language-mobile-dropdown'
);


const burgerMenuFunction = () => {
    const burgerBtn = document.querySelector(".header-mobile-burger");
    const burgerContent = document.querySelector(".header-mobile-inner");
    const body = document.body;
    burgerBtn.addEventListener('click', () => {
        burgerBtn.classList.toggle('active-burger');
        burgerContent.classList.toggle('active-mobile-inner');
        if (burgerContent.classList.contains('active-mobile-inner')) {
            body.style.overflow = 'hidden';
        } else {
            body.style.overflow = 'inherit';
        }
    });
};

burgerMenuFunction();

const formValidation = () => {
    const form = document.querySelector('.contacts-form form');
    const nameInput = document.querySelector('#name');
    const nameErrorText = document.querySelector('.name-error');
    const mailInput = document.querySelector('#email');
    const mailErrorText = document.querySelector('.mail-error');
    const phoneInput = document.querySelector('#phone');
    const phoneErrorText = document.querySelector('.phone-error');
    const selectInput = document.querySelector('#interest');
    const selectErrorText = document.querySelector('.interest-error');
    const message = document.querySelector('#message');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^\+\d{1,3}[0-9]{7,}$/;
    if (form) {
        phoneInput.addEventListener('input', (event) => {
            let value = event.target.value.replace(/[^0-9+]/g, '');

            if (value.includes('+')) {
                value = '+' + value.replace(/\+/g, '');
            }

            event.target.value = value;
        });


        form.addEventListener('submit', async (event) => {
            event.preventDefault();
            let isValid = true;

            if (nameInput.value.trim().length < 3) {
                nameInput.classList.add('input-error');
                nameErrorText.style.display = 'block';
                isValid = false;
            } else {
                nameInput.classList.remove('input-error');
                nameErrorText.style.display = 'none';
            }

            if (!emailRegex.test(mailInput.value.trim())) {
                mailInput.classList.add('input-error');
                mailErrorText.style.display = 'block';
                isValid = false;
            } else {
                mailInput.classList.remove('input-error');
                mailErrorText.style.display = 'none';
            }

            if (!phoneRegex.test(phoneInput.value.trim())) {
                phoneInput.classList.add('input-error');
                phoneErrorText.style.display = 'block';
                isValid = false;
            } else {
                phoneInput.classList.remove('input-error');
                phoneErrorText.style.display = 'none';
            }

            if (selectInput.value === "") {
                selectInput.classList.add('input-error');
                selectErrorText.style.display = 'block';
                isValid = false;
            } else {
                selectInput.classList.remove('input-error');
                selectErrorText.style.display = 'none';
            }
            if (message.value === "") {
                message.value = "No text message!";
            }

            if (!isValid) return;

            const formData = {
                name: nameInput.value,
                email: mailInput.value,
                phone: phoneInput.value,
                interest: selectInput.value,
                message: message.value,
            };

            console.log(formData);

            try {
                const res = await fetch("http://localhost:3000/api/contact", {
                    method: "POST",
                    headers: {"Content-Type": "application/json"},
                    body: JSON.stringify(formData),
                });

                if (!res.ok) {
                    throw new Error("Form sending error");
                }

                const result = await res.json();

                console.log("Ответ сервера:", result);
                alert("Форма успешно отправлена!");

                nameInput.value = "";
                mailInput.value = "";
                phoneInput.value = "";
                selectInput.value = "";
                message.value = "";

            } catch (error) {
                console.error(error.message);
            }
        });
    }
};

formValidation()

const imageBlur = () => {
    document.querySelectorAll('img[loading="lazy"]').forEach(img => {
        if (img.complete) {
            img.setAttribute('data-loaded', 'true');
        } else {
            img.addEventListener('load', () => {
                img.setAttribute('data-loaded', 'true');
            });
        }
    });
}

imageBlur()
