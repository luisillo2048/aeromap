const EARTH_RADIUS_KM = 6371
const QUARTER = Math.PI / 2
const MAX_LAT = 85 // Límite práctico de los mapas web.
const toRad = (degrees) => (degrees * Math.PI) / 180
const toDeg = (radians) => (radians * 180) / Math.PI

export function distanceKm([lat1, lng1], [lat2, lng2]) {
    const a =
        Math.sin(toRad(lat2 - lat1) / 2) ** 2 +
        Math.cos(toRad(lat1)) *
            Math.cos(toRad(lat2)) *
            Math.sin(toRad(lng2 - lng1) / 2) ** 2
    return 2 * EARTH_RADIUS_KM * Math.asin(Math.min(1, Math.sqrt(a)))
}

// Puntos a una misma distancia del centro, en todas las direcciones.
function ring([lat, lng], angle) {
    const phi = toRad(lat)
    return Array.from({ length: 180 }, (_, index) => {
        const bearing = toRad(index * 2)
        const sinLat =
            Math.sin(phi) * Math.cos(angle) +
            Math.cos(phi) * Math.sin(angle) * Math.cos(bearing)
        const deltaLng = Math.atan2(
            Math.sin(bearing) * Math.sin(angle) * Math.cos(phi),
            Math.cos(angle) - Math.sin(phi) * sinLat
        )
        return [toDeg(Math.asin(sinLat)), lng + toDeg(deltaLng)]
    })
}

// Devuelve los anillos de un polígono de Leaflet (el primero es el borde y los
// demás son huecos). Sobre un mapa plano, un círculo terrestre cambia de forma
// cuando incluye un polo, por eso hay tres casos.
// `isLocal` indica si el alcance cabe en una zona del mapa.
export function getRangeShape([lat, lng], rangeKm) {
    const angle = rangeKm / EARTH_RADIUS_KM
    const phi = Math.abs(toRad(lat))

    // 1. No llega a ningún polo: es una figura cerrada.
    if (angle < QUARTER - phi) {
        return { rings: [ring([lat, lng], angle)], isLocal: true }
    }

    // 2. Incluye el polo más cercano: cubre todas las longitudes.
    if (angle < QUARTER + phi) {
        const hemisphere = lat < 0 ? -1 : 1
        const edge = []
        for (let delta = -540; delta <= 540; delta += 2) {
            const y = Math.sin(phi)
            const x = Math.cos(phi) * Math.cos(toRad(delta))
            const limit =
                Math.atan2(y, x) - Math.acos(Math.cos(angle) / Math.hypot(x, y))
            const edgeLat = Math.min(MAX_LAT, toDeg(limit))
            edge.push([hemisphere * edgeLat, lng + delta])
        }
        const pole = hemisphere * MAX_LAT
        return {
            rings: [[...edge, [pole, lng + 540], [pole, lng - 540]]],
            isLocal: false,
        }
    }

    // 3. Incluye ambos polos: todo el mundo menos un hueco al otro lado.
    const world = [
        [MAX_LAT, lng - 540],
        [MAX_LAT, lng + 540],
        [-MAX_LAT, lng + 540],
        [-MAX_LAT, lng - 540],
    ]
    const gap = Math.PI - angle
    const holes =
        gap > 0 ? [-180, 180].map((offset) => ring([-lat, lng + offset], gap)) : []
    return { rings: [world, ...holes], isLocal: false }
}
