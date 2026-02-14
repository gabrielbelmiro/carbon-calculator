/**
 * calculator.js - Core calculation logic for CO2 emissions
 */

/**
 * Calculate CO2 emissions for a trip
 * 
 * @param {number} distance - Distance in kilometers
 * @param {string} transportMode - Transport mode (bicycle, car, bus, truck)
 * @returns {object} Calculation result with CO2 data
 */
function calculateEmissions(distance, transportMode) {
    // Validate inputs
    if (!distance || distance < Config.validation.minDistance) {
        return {
            success: false,
            error: Config.messages.noDistance
        };
    }

    if (!transportMode || !Config.transport[transportMode]) {
        return {
            success: false,
            error: Config.messages.noTransport
        };
    }

    // Get transport configuration
    const transport = Config.transport[transportMode];
    const emissionFactor = transport.emissionFactor;

    // Calculate emissions in grams
    const emissionsGrams = distance * emissionFactor;

    // Convert to kilograms
    const emissionsKg = emissionsGrams / Config.units.gramsToKilograms;

    // Calculate carbon credits needed
    const treesNeeded = emissionsKg * Config.carbonCredit.treesPerKilogram;
    const creditCost = emissionsKg * Config.carbonCredit.costPerKilogram;

    return {
        success: true,
        distance: distance,
        transportMode: transportMode,
        transportLabel: transport.label,
        emissionsGrams: Math.round(emissionsGrams),
        emissionsKg: parseFloat(emissionsKg.toFixed(2)),
        treesNeeded: Math.ceil(treesNeeded),
        creditCost: parseFloat(creditCost.toFixed(2)),
        color: transport.color
    };
}

/**
 * Format emissions for display
 * 
 * @param {number} emissions - Emissions in kilograms
 * @returns {string} Formatted emissions string
 */
function formatEmissions(emissions) {
    if (emissions < 1) {
        return `${Math.round(emissions * 1000)}g`;
    }
    return `${emissions.toFixed(2)}kg`;
}

/**
 * Get emission comparison text
 * 
 * @param {number} emissionsKg - Emissions in kilograms
 * @returns {string} Comparison description
 */
function getEmissionComparison(emissionsKg) {
    if (emissionsKg < 10) {
        return "Muito baixo! Parabéns 🎉";
    } else if (emissionsKg < 50) {
        return "Baixo - Bom trabalho 👍";
    } else if (emissionsKg < 100) {
        return "Moderado - Considere alternativas 🤔";
    } else {
        return "Alto - Pense em soluções verdes 🌱";
    }
}
