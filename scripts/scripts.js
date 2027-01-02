// JavaScript do zwiększania licznika zadowolonych klientów, gdy element jest widoczny
import {config} from "./cfg";

let satisfiedCustomers = 0;
const targetSatisfiedCustomers = 450;

function updateSatisfiedCounter() {
    document.getElementById('satisfiedCounter').innerText = satisfiedCustomers;
    satisfiedCustomers += 1;
    if (satisfiedCustomers <= targetSatisfiedCustomers) {
        requestAnimationFrame(updateSatisfiedCounter);
    } else {
        document.getElementById('satisfiedCounter').innerText = targetSatisfiedCustomers + "+";
    }
}

// Intersection Observer do uruchamiania licznika, gdy pojemnik staje się widoczny
const satisfiedContainer = document.getElementById('satisfiedContainer');
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            console.log('in viewport');
            updateSatisfiedCounter();
            satisfiedContainer.style.opacity = 1; // Spraw, aby pojemnik był widoczny
            observer.unobserve(entry.target); // Przestań obserwować, gdy licznik zacznie się
        }
    });
}, { threshold: 0.5 }); // Dostosuj próg według potrzeb

// Rozpocznij obserwowanie pojemnika
observer.observe(satisfiedContainer);

// on content laoded

function openTripModal (trip, lang) {
    //console.log({a:this, arguments})
    console.log('opening modal'+trip);
    document.getElementById(`modal_${trip}_${lang}`).getElementsByClassName('modal-checkbox')[0].checked = true;
}

console.log({config})
const formTexts = {
    en: {
        done: 'Almost done! We have sent you an email. Click the link in it to turn on the free alerts. Check the spam folder too.',
        missing: 'Please fill out all fields',
        wrongDates: 'The start date is after the end date',
        failed: 'An error occurred while submitting the form.',
    },
    pl: {
        done: 'Prawie gotowe! Wysłaliśmy Ci email. Kliknij w nim link, aby włączyć darmowe powiadomienia. Sprawdź też folder ze spamem.',
        missing: 'Wypełnij wszystkie pola',
        wrongDates: 'Data początkowa jest późniejsza niż końcowa',
        failed: 'Nie udało się wysłać formularza. Spróbuj ponownie.',
    },
    es: {
        done: '¡Casi listo! Te hemos enviado un email en inglés. Haz clic en el enlace para activar los avisos gratis. Mira también en la carpeta de spam.',
        missing: 'Rellena todos los campos',
        wrongDates: 'La fecha inicial es posterior a la final',
        failed: 'No se pudo enviar el formulario. Inténtalo de nuevo.',
    },
};

function showSignupDone(modal, submitBtn, text) {
    const info = document.createElement('p');
    info.className = 'free-note';
    info.setAttribute('role', 'status');
    info.innerText = text;
    modal.querySelector('section.content').replaceChildren(info);
    submitBtn.remove();
    modal.querySelector('footer .button').innerText = 'OK';
}

function initModalStuff(btnId, modalId, target, lang) {
    const texts = formTexts[lang];
    // Initialize Flatpickr for date fields
    document.getElementById(btnId).addEventListener('click', (e) => {
        e.preventDefault();
        openTripModal(target, lang);
    });
    const modal = document.getElementById(modalId);
    const startDate = modal.querySelector(`input[name="startDate"]`)
    const endDate = modal.querySelector(`input[name="endDate"]`)
    console.log({modalId, startDate, endDate})
    flatpickr(startDate, {dateFormat: "Y-m-d"});
    flatpickr(endDate, {dateFormat: "Y-m-d"});

    // Handle form submission
    console.log({modal})
    const submitBtn = modal.getElementsByClassName('modal-submit-btn')[0];
    let sending = false;
    submitBtn.addEventListener('click', async (e) => {
        e.preventDefault(); // Prevent default form submission
        if (sending) { // a second click would sign up twice
            return;
        }
        const form = modal.getElementsByClassName('modalForm')[0];
        const formData = new FormData(form);
        // check if form is valid
        // flatpickr makes the dates read-only, and the browser does not check such fields
        if (!form.checkValidity() || !startDate.value || !endDate.value) {
            alert(texts.missing);
            return;
        }
        if (startDate.value > endDate.value) {
            alert(texts.wrongDates);
            return;
        }

        // Convert FormData to an object
        const data = Object.fromEntries(formData.entries());
        //data.startDate = new Date(data.startDate);
        //data.endDate = new Date(data.endDate);
        const apiBase = config.API;
        sending = true;

        try {
            let targetUrl =  `${apiBase}/api/teide-add`;
            switch (target) {
                case 'teide':
                    targetUrl = lang==='pl' ? `${apiBase}/api/teide-add`: `${apiBase}/api/teide-eng-add`;
                    break;
                case 'camino':
                    targetUrl = `${apiBase}/api/camino-eng-add`;
                    break;
                default:
                    throw new Error('Invalid target');
            }
            const response = await fetch(targetUrl, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data),
            });

            if (response.ok) {
                showSignupDone(modal, submitBtn, texts.done);
            } else {
                // the limit of sign-ups answers with plain text, other errors with JSON
                const body = await response.text();
                console.error('Sign-up refused', response.status, body);
                alert(texts.failed);
            }
        } catch (error) {
            console.error('Error submitting form:', error);
            alert(texts.failed);
        } finally {
            sending = false;
        }
    });
}
window.initModalStuff = initModalStuff;
