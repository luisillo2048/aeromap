import aircraft from '../data/aircraft'
import airports from '../data/airports'
import { formatKm } from '../utils/format'
import { distanceKm } from '../utils/geo'
import MapView from './MapView'

function AirportsSection({ selectedId, onSelect, rangePlane, onRangeChange }) {
    const origin = airports.find((airport) => airport.id === selectedId)
    const showRange = origin && rangePlane

    const getDetail = (airport) => {
        if (!showRange) return airport.city
        if (airport.id === origin.id) return `${airport.city} · origen`
        const distance = distanceKm(origin.coordinates, airport.coordinates)
        const suffix = distance > rangePlane.rangeKm ? ' · fuera de alcance' : ''
        return `${airport.city} · ${formatKm(distance)}${suffix}`
    }

    return (
        <section className="map-section" id="aeropuertos">
            <div className="section-heading">
                <div>
                    <p className="eyebrow">MAPA / MÉXICO</p>
                    <h2>Explora aeropuertos</h2>
                </div>
                <p className="section-intro">
                    Elige un aeropuerto y el mapa volará hacia él. Agrega un
                    avión para descubrir hasta dónde podría llegar.
                </p>
            </div>

            <div className="map-layout">
                <div className="map-panel">
                    <label className="field">
                        <span>Alcance de un avión</span>
                        <select
                            id="avion-alcance"
                            value={rangePlane?.id ?? ''}
                            onChange={(event) => onRangeChange(event.target.value)}
                        >
                            <option value="">Sin avión</option>
                            {aircraft.map((plane) => (
                                <option key={plane.id} value={plane.id}>
                                    {plane.model}
                                </option>
                            ))}
                        </select>
                    </label>

                    <h3 className="panel-title" id="airport-list-title">
                        {showRange ? 'Aeropuerto de origen' : 'Aeropuertos'}
                    </h3>
                    <ul className="airport-list" aria-labelledby="airport-list-title">
                        {airports.map((airport) => (
                            <li key={airport.id}>
                                <button
                                    type="button"
                                    aria-pressed={airport.id === selectedId}
                                    onClick={() => onSelect(airport.id)}
                                >
                                    <b>{airport.iata}</b>
                                    <span>{getDetail(airport)}</span>
                                </button>
                            </li>
                        ))}
                    </ul>
                    <button
                        className="clear-button"
                        type="button"
                        disabled={!selectedId}
                        onClick={() => {
                            onRangeChange('')
                            onSelect(null)
                        }}
                    >
                        Ver todo México
                    </button>
                </div>

                <div className="map-container">
                    <MapView
                        selectedId={selectedId}
                        onSelect={onSelect}
                        rangePlane={rangePlane}
                    />
                </div>
            </div>

            <p className="range-note" role="status">
                {showRange &&
                    `Desde ${origin.city}, el ${rangePlane.model} podría llegar a unos ${formatKm(rangePlane.rangeKm)}. Es una aproximación en línea recta: no considera viento, reservas de combustible ni las condiciones del aeropuerto.`}
            </p>
        </section>
    )
}

export default AirportsSection
