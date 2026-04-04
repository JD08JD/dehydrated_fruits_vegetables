const navSlide = () => {
    const burger = document.querySelector('.burger');
    const nav = document.querySelector('.nav-links');
    const navLinks = document.querySelectorAll('.nav-links li');

    if (burger) {
        burger.addEventListener('click', () => {
            // Toggle Nav
            nav.classList.toggle('nav-active');

            // Animate Links
            navLinks.forEach((link, index) => {
                if (link.style.animation) {
                    link.style.animation = '';
                } else {
                    link.style.animation = `navLinkFade 0.5s ease forwards ${index / 7 + 0.5}s`;
                }
            });

            // Burger Animation
            burger.classList.toggle('toggle');
        });
    }
}

// Burger animation styles (for the 'toggle' class)
// These styles should ideally be in style.css, but for quick iteration,
// we'll add them here as a reference for where they should go.
/*
.burger.toggle .line1 {
    transform: rotate(-45deg) translate(-5px, 6px);
}

.burger.toggle .line2 {
    opacity: 0;
}

.burger.toggle .line3 {
    transform: rotate(45deg) translate(-5px, -6px);
}
*/

navSlide();

// Fade-in on Scroll Animation
const faders = document.querySelectorAll('.fade-in');

const appearOptions = {
    threshold: 0,
    rootMargin: "0px 0px -100px 0px"
};

const appearOnScroll = new IntersectionObserver(function(entries, appearOnScroll) {
    entries.forEach(entry => {
        if (!entry.isIntersecting) {
            return;
        } else {
            entry.target.classList.add('fade-in-active');
            appearOnScroll.unobserve(entry.target);
        }
    });
}, appearOptions);

faders.forEach(fader => {
    appearOnScroll.observe(fader);
});

// Logic for "Other" packing size option and "As per customer requirement" input
document.addEventListener('DOMContentLoaded', () => {
    const packingCheckboxes = document.querySelectorAll('input[name="packing-size"]');
    const packingOtherCheckbox = document.getElementById('packing-other');
    const packingCustomInput = document.getElementById('packing-custom');
    const packingOtherDetails = document.getElementById('packing-other-details');

    // Function to update the visibility of the "As per customer requirement" input and "Other" details textarea
    const updatePackingVisibility = () => {
        if (packingOtherCheckbox && packingOtherDetails && packingCustomInput) {
            if (packingOtherCheckbox.checked) {
                packingOtherDetails.classList.remove('hidden');
                packingCustomInput.classList.add('hidden'); // Hide the "As per customer requirement" input
                packingCustomInput.value = ''; // Clear its value
            } else {
                packingOtherDetails.classList.add('hidden');
                packingOtherDetails.value = ''; // Clear the textarea when hidden
                packingCustomInput.classList.remove('hidden'); // Show the "As per customer requirement" input
            }
        }
    };

    // Attach event listeners to all packing size checkboxes
    if (packingCheckboxes.length > 0) {
        packingCheckboxes.forEach(checkbox => {
            checkbox.addEventListener('change', updatePackingVisibility);
        });
    }

    // Set initial visibility state when the page loads
    updatePackingVisibility();
});