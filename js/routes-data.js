/**
 * RoutesDB - Global Database of Brazilian Routes
 * 
 * Structure:
 * - routes: Array of route objects with origin, destination, and distanceKM
 * 
 * Each route object contains:
 *   - origin (string): City name with state code (e.g., "São Paulo, SP")
 *   - destination (string): City name with state code (e.g., "Rio de Janeiro, RJ")
 *   - distanceKM (number): Distance between cities in kilometers
 * 
 * Note: Routes are directional but findDistance() searches both directions
 */
const RoutesDB = {
    routes: [
        // Capital to Capital Connections
        { origin: "São Paulo, SP", destination: "Rio de Janeiro, RJ", distanceKM: 430 },
        { origin: "São Paulo, SP", destination: "Brasília, DF", distanceKM: 1016 },
        { origin: "Rio de Janeiro, RJ", destination: "Brasília, DF", distanceKM: 1148 },
        { origin: "São Paulo, SP", destination: "Belo Horizonte, MG", distanceKM: 586 },
        { origin: "Rio de Janeiro, RJ", destination: "Belo Horizonte, MG", distanceKM: 715 },
        { origin: "Brasília, DF", destination: "Goiânia, GO", distanceKM: 209 },
        { origin: "São Paulo, SP", destination: "Salvador, BA", distanceKM: 1956 },
        { origin: "Rio de Janeiro, RJ", destination: "Salvador, BA", distanceKM: 1856 },

        // Connections with South Region
        { origin: "São Paulo, SP", destination: "Curitiba, PR", distanceKM: 408 },
        { origin: "São Paulo, SP", destination: "Porto Alegre, RS", distanceKM: 1102 },
        { origin: "Curitiba, PR", destination: "Porto Alegre, RS", distanceKM: 694 },
        { origin: "Rio de Janeiro, RJ", destination: "Curitiba, PR", distanceKM: 820 },
        { origin: "Brasília, DF", destination: "Curitiba, PR", distanceKM: 1424 },

        // Northeast Region Connections
        { origin: "Salvador, BA", destination: "Recife, PE", distanceKM: 839 },
        { origin: "Salvador, BA", destination: "Fortaleza, CE", distanceKM: 1446 },
        { origin: "Recife, PE", destination: "Fortaleza, CE", distanceKM: 733 },
        { origin: "Brasília, DF", destination: "Salvador, BA", distanceKM: 2169 },
        { origin: "Rio de Janeiro, RJ", destination: "Recife, PE", distanceKM: 2299 },

        // Connections with Midwest
        { origin: "Brasília, DF", destination: "Cuiabá, MT", distanceKM: 874 },
        { origin: "São Paulo, SP", destination: "Goiânia, GO", distanceKM: 939 },
        { origin: "Goiânia, GO", destination: "Cuiabá, MT", distanceKM: 741 },

        // Internal State Connections
        { origin: "São Paulo, SP", destination: "Campinas, SP", distanceKM: 99 },
        { origin: "São Paulo, SP", destination: "Santos, SP", distanceKM: 72 },
        { origin: "São Paulo, SP", destination: "Sorocaba, SP", distanceKM: 108 },
        { origin: "Rio de Janeiro, RJ", destination: "Niterói, RJ", distanceKM: 13 },
        { origin: "Rio de Janeiro, RJ", destination: "Volta Redonda, RJ", distanceKM: 127 },

        // Northeast Corridor
        { origin: "Fortaleza, CE", destination: "Natal, RN", distanceKM: 537 },
        { origin: "Recife, PE", destination: "Maceió, AL", distanceKM: 198 },
        { origin: "Salvador, BA", destination: "Ilhéus, BA", distanceKM: 457 },

        // Additional major connections
        { origin: "Belo Horizonte, MG", destination: "Brasília, DF", distanceKM: 738 },
        { origin: "Belo Horizonte, MG", destination: "Salvador, BA", distanceKM: 1386 },
        { origin: "Belo Horizonte, MG", destination: "Curitiba, PR", distanceKM: 1268 },
        { origin: "Brasília, DF", destination: "Porto Alegre, RS", distanceKM: 1761 },
        { origin: "Manaus, AM", destination: "Brasília, DF", distanceKM: 3700 },
        { origin: "São Paulo, SP", destination: "Fortaleza, CE", distanceKM: 2704 },
        { origin: "Rio de Janeiro, RJ", destination: "Porto Alegre, RS", distanceKM: 1672 },
        { origin: "Curitiba, PR", destination: "Brasília, DF", distanceKM: 1424 },
        { origin: "Goiânia, GO", destination: "Salvador, BA", distanceKM: 2066 },
        { origin: "Recife, PE", destination: "Brasília, DF", distanceKM: 2556 }
    ]
};

/**
 * findDistance - Search for route distance between two cities
 * 
 * @param {string} origin - The origin city (e.g., "São Paulo, SP")
 * @param {string} destination - The destination city (e.g., "Rio de Janeiro, RJ")
 * @returns {number|null} Distance in kilometers if found, null if not found
 * 
 * Features:
 * - Normalizes input by trimming whitespace
 * - Case-insensitive comparison (converts to lowercase)
 * - Searches in both directions (origin->destination and destination->origin)
 * 
 * Example:
 * findDistance("São Paulo, SP", "Rio de Janeiro, RJ") // returns 430
 * findDistance("rio de janeiro, rj", "são paulo, sp") // returns 430
 */
function findDistance(origin, destination) {
    // Normalize inputs: trim whitespace and convert to lowercase
    const normalizedOrigin = origin.trim().toLowerCase();
    const normalizedDestination = destination.trim().toLowerCase();

    // Search for route in both directions
    const route = RoutesDB.routes.find(
        route =>
            (route.origin.toLowerCase() === normalizedOrigin &&
                route.destination.toLowerCase() === normalizedDestination) ||
            (route.origin.toLowerCase() === normalizedDestination &&
                route.destination.toLowerCase() === normalizedOrigin)
    );

    // Return distance if found, null otherwise
    return route ? route.distanceKM : null;
}

