/**
 * config.js - Configuration and Constants for CO2 Calculator
 * 
 * CO2 emission factors per transport mode (in grams of CO2 per kilometer)
 * Based on average Brazilian vehicle data and transport statistics
 */

const Config = {
    // CO2 Emission Factors (g CO2/km per passenger)
    transport: {
        bicycle: {
            label: "🚴 Bicicleta",
            emissionFactor: 0, // Zero emissions
            color: "#159e0b"
        },
        car: {
            label: "🚗 Carro",
            emissionFactor: 192, // Average car: ~192g CO2/km
            color: "#ef4444"
        },
        bus: {
            label: "🚌 Ônibus",
            emissionFactor: 89, // Recent bus: ~89g CO2/km per passenger
            color: "#f59e0b"
        },
        truck: {
            label: "🚛 Caminhão",
            emissionFactor: 250, // Heavy truck: ~250g CO2/km
            color: "#7c2d12"
        }
    },

    // Unit conversions
    units: {
        gramsToKilograms: 1000,
        kilogramsToMetricTons: 1000
    },

    // Carbon credit calculations
    carbonCredit: {
        // Trees needed to offset 1 kg of CO2 (assumes ~20kg CO2/tree/year, averaged over 40 years)
        treesPerKilogram: 0.00125, // ~1 tree per 800kg CO2
        costPerKilogram: 0.05 // Example: $0.05 per kg CO2
    },

    // Messages and labels
    messages: {
        calculation: "Emissão de CO2 Calculada",
        noDistance: "Por favor, insira uma distância válida",
        noTransport: "Por favor, selecione um modo de transporte",
        results: "Resultados da Emissão de CO2",
        carbonCredit: "Créditos de Carbono Necessários"
    },

    // Validation
    validation: {
        minDistance: 1,
        maxDistance: 10000
    }
};
