import { useEffect, useRef } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import airports from '../data/airports'
import { getRangeShape } from '../utils/geo'

const LABEL_WIDTH = 56
const LABEL_HEIGHT = 40

// Un icono propio evita depender de las imágenes de Leaflet, cuyas rutas se
// rompen en la versión compilada con Vite.
function createAirportIcon(airport) {
    return L.divIcon({
        className: 'airport-marker',
        html: `<span>${airport.iata}</span>`,
        iconSize: [52, 36],
        iconAnchor: [26, 36],
        popupAnchor: [0, -34],
    })
}

// Si dos etiquetas se encimarían, la segunda se muestra como un punto.
function arrangeLabels(map, markers, selectedId) {
    const placed = []
    const ordered = [...markers].sort(
        ([a], [b]) => (b === selectedId) - (a === selectedId)
    )
    ordered.forEach(([id, marker]) => {
        const point = map.latLngToLayerPoint(marker.getLatLng())
        const overlaps = placed.some(
            (other) =>
                Math.abs(other.x - point.x) < LABEL_WIDTH &&
                Math.abs(other.y - point.y) < LABEL_HEIGHT
        )
        if (!overlaps) placed.push(point)

        const element = marker.getElement()
        element.classList.toggle('is-dot', overlaps)
        element.classList.toggle('is-selected', id === selectedId)
        marker.setZIndexOffset(id === selectedId ? 2000 : overlaps ? 0 : 1000)
    })
}

function MapView({ selectedId, onSelect, rangePlane }) {
    const containerRef = useRef(null)
    const mapRef = useRef(null)
    const markersRef = useRef(new Map())

    useEffect(() => {
        const map = L.map(containerRef.current, {
            minZoom: 2,
            maxBounds: [[-85, -400], [85, 220]],
        }).setView([23.6, -102.5], 5)

        L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution:
                '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
            maxZoom: 19,
        }).addTo(map)

        const markers = new Map()
        airports.forEach((airport) => {
            const marker = L.marker(airport.coordinates, {
                icon: createAirportIcon(airport),
                title: airport.name,
            })
                .addTo(map)
                .bindPopup(
                    `<strong>${airport.name}</strong><br />
                    Ciudad: ${airport.city}<br />
                    IATA: ${airport.iata}<br />
                    OACI: ${airport.icao}`,
                    { autoPan: false }
                )
                .on('click', () => onSelect(airport.id))
            markers.set(airport.id, marker)
        })

        mapRef.current = map
        markersRef.current = markers

        return () => {
            map.remove()
        }
    }, [onSelect])

    useEffect(() => {
        const map = mapRef.current
        const arrange = () => arrangeLabels(map, markersRef.current, selectedId)
        arrange()
        map.on('zoomend', arrange)
        return () => map.off('zoomend', arrange)
    }, [selectedId])

    useEffect(() => {
        const map = mapRef.current
        const marker = markersRef.current.get(selectedId)
        const animate = !window.matchMedia('(prefers-reduced-motion: reduce)').matches

        if (!marker) {
            map.closePopup()
            map.fitBounds(
                airports.map((airport) => airport.coordinates),
                { padding: [45, 45], animate }
            )
            return
        }

        if (!rangePlane) {
            map.flyTo(marker.getLatLng(), 10, { animate, duration: 1.2 })
            marker.openPopup()
            return
        }

        map.closePopup()
        const { lat, lng } = marker.getLatLng()
        const { rings, isLocal } = getRangeShape([lat, lng], rangePlane.rangeKm)
        const area = L.polygon(rings, {
            color: '#f6b942',
            weight: 2,
            smoothFactor: 0.3,
            fillOpacity: 0.16,
            interactive: false,
        }).addTo(map)

        if (isLocal) {
            map.fitBounds(area.getBounds(), { padding: [20, 20], animate })
        } else {
            map.setView([20, lng], 2, { animate })
        }

        return () => {
            area.remove()
        }
    }, [selectedId, rangePlane, onSelect])

    return <div className="map" ref={containerRef} />
}

export default MapView
