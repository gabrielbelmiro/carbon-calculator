/**
 * app.js - Main application logic and initialization
 */

// Initialize application when DOM is ready
document.addEventListener("DOMContentLoaded", function () {
    initializeUI();
    setupFormHandlers();
});

/**
 * Setup form submission and event handlers
 */
function setupFormHandlers() {
    const form = document.getElementById("emission-form");
    
    form.addEventListener("submit", function (e) {
        e.preventDefault();
        handleFormSubmission();
    });

    // Reset results when user modifies inputs
    const inputs = form.querySelectorAll("input, select");
    inputs.forEach(input => {
        input.addEventListener("change", () => {
            resetResults();
        });
    });
}

/**
 * Handle form submission and calculation
 */
function handleFormSubmission() {
    // Get form values
    const destinationInputs = document.querySelectorAll('input[id="destination"]');
    const origin = destinationInputs[0].value;
    const destination = destinationInputs[1].value;
    const distance = parseFloat(document.getElementById("distance").value);
    const transportMode = document.querySelector('input[name="transport"]:checked').value;

    // Validate inputs
    if (!origin || !destination || !distance || !transportMode) {
        alert("Por favor, preencha todos os campos obrigatórios");
        return;
    }

    // Calculate emissions
    const result = calculateEmissions(distance, transportMode);

    // Add origin and destination to result object for display
    result.origin = origin;
    result.destination = destination;

    // Display results if calculation was successful
    if (result.success) {
        displayResults(result);
    } else {
        alert(result.error);
    }
}

/**
 * Add smooth scroll behavior
 */
window.addEventListener("load", function () {
    const resultsSection = document.getElementById("results");
    const creditsSection = document.getElementById("carbon-credits");

    // Scroll to results when they appear
    const observer = new MutationObserver(function (mutations) {
        mutations.forEach(function (mutation) {
            if (
                (mutation.target === resultsSection || 
                 mutation.target === creditsSection) &&
                !mutation.target.classList.contains("hidden")
            ) {
                mutation.target.scrollIntoView({ behavior: "smooth", block: "start" });
            }
        });
    });

    observer.observe(resultsSection, { attributes: true, attributeFilter: ["class"] });
    observer.observe(creditsSection, { attributes: true, attributeFilter: ["class"] });
});
