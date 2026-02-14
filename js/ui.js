/**
 * ui.js - UI interaction and DOM manipulation
 */

/**
 * Populate destination datalist with cities from RoutesDB
 */
function populateDestinationList() {
    const datalist = document.getElementById("destinations");
    const uniqueCities = new Set();

    // Extract all unique cities from routes
    RoutesDB.routes.forEach(route => {
        uniqueCities.add(route.origin);
        uniqueCities.add(route.destination);
    });

    // Create and append option elements
    uniqueCities.forEach(city => {
        const option = document.createElement("option");
        option.value = city;
        datalist.appendChild(option);
    });
}

/**
 * Handle destination input and auto-fill distance
 */
function setupDestinationBindings() {
    const destinationInputs = document.querySelectorAll('input[id="destination"]');
    const distanceInput = document.getElementById("distance");
    const manualCheckbox = document.getElementById("manual-distance");

    // Listen for changes on both destination inputs
    destinationInputs.forEach(input => {
        input.addEventListener("change", () => {
            if (!manualCheckbox.checked) {
                // Auto-calculate distance if manual mode is off
                const inputs = Array.from(destinationInputs);
                const origin = inputs[0].value;
                const destination = inputs[1].value;

                if (origin && destination) {
                    const distance = findDistance(origin, destination);
                    if (distance) {
                        distanceInput.value = distance;
                    }
                }
            }
        });
    });

    // Toggle distance input readonly state
    manualCheckbox.addEventListener("change", () => {
        distanceInput.readOnly = !manualCheckbox.checked;
        if (!manualCheckbox.checked) {
            distanceInput.value = "";
        }
    });
}

/**
 * Display calculation results
 * 
 * @param {object} result - Result object from calculateEmissions()
 */
function displayResults(result) {
    const resultsSection = document.getElementById("results");
    const resultsContent = document.getElementById("results-content");

    if (!result.success) {
        alert(result.error);
        return;
    }

    const comparison = getEmissionComparison(result.emissionsKg);

    const html = `
        <div class="results__card">
            <h2 class="results__title">📊 Resultado da Emissão</h2>
            <div class="results__item">
                <span class="results__label">Origem:</span>
                <span class="results__value">${result.origin || "Não especificada"}</span>
            </div>
            <div class="results__item">
                <span class="results__label">Destino:</span>
                <span class="results__value">${result.destination || "Não especificada"}</span>
            </div>
            <div class="results__item">
                <span class="results__label">Distância:</span>
                <span class="results__value">${result.distance} km</span>
            </div>
            <div class="results__item">
                <span class="results__label">Modo de Transporte:</span>
                <span class="results__value">${result.transportLabel}</span>
            </div>
            <div class="results__item results__item--highlight">
                <span class="results__label">Emissão de CO2:</span>
                <span class="results__value results__value--large" style="color: ${result.color}">
                    ${formatEmissions(result.emissionsKg)}
                </span>
            </div>
            <div class="results__comparison">
                <p>${comparison}</p>
            </div>
        </div>
    `;

    resultsContent.innerHTML = html;
    resultsSection.classList.remove("hidden");

    // Display carbon credits
    displayCarbonCredits(result);
}

/**
 * Display carbon credit information
 * 
 * @param {object} result - Result object from calculateEmissions()
 */
function displayCarbonCredits(result) {
    const creditsSection = document.getElementById("carbon-credits");
    const creditsContent = document.getElementById("carbon-credits-content");

    const html = `
        <div class="carbon-credits__card">
            <h2 class="carbon-credits__title">🌍 Créditos de Carbono</h2>
            <div class="carbon-credits__item">
                <span class="carbon-credits__label">Árvores para Compensar:</span>
                <span class="carbon-credits__value">${result.treesNeeded} árvores</span>
            </div>
            <div class="carbon-credits__item">
                <span class="carbon-credits__label">Custo Estimado do Crédito:</span>
                <span class="carbon-credits__value">R$ ${result.creditCost.toFixed(2)}</span>
            </div>
            <p class="carbon-credits__description">
                💡 Dica: Cada árvore absorve aproximadamente 20kg de CO2 por ano. 
                Plante árvores ou use transporte mais ecológico para reduzir seu impacto ambiental.
            </p>
        </div>
    `;

    creditsContent.innerHTML = html;
    creditsSection.classList.remove("hidden");
}

/**
 * Reset form and hide results
 */
function resetResults() {
    document.getElementById("results").classList.add("hidden");
    document.getElementById("carbon-credits").classList.add("hidden");
}

/**
 * Initialize all UI elements
 */
function initializeUI() {
    populateDestinationList();
    setupDestinationBindings();
}
