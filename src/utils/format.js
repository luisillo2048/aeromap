export const formatKm = (km) => `${Math.round(km).toLocaleString('es-MX')} km`

export const getSpecs = (plane) => [
    ['Alcance', formatKm(plane.rangeKm)],
    ['Pasajeros', plane.seats],
    ['Longitud', `${plane.length} m`],
    ['Envergadura', `${plane.wingspan} m`],
    ['Velocidad de crucero', plane.cruise],
    ['Primer vuelo', plane.firstFlight],
    ['Motores', plane.engines],
]
