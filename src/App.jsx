import { useState } from 'react'
import AircraftCompare from './components/AircraftCompare'
import AircraftSection from './components/AircraftSection'
import AirportsSection from './components/AirportsSection'
import aircraft from './data/aircraft'
import airports from './data/airports'
import './App.css'

const heroAirport = airports.find((airport) => airport.iata === 'MEX')
const [heroLat, heroLng] = heroAirport.coordinates

function App() {
    const [airportId, setAirportId] = useState(null)
    const [rangePlaneId, setRangePlaneId] = useState('')
    const rangePlane = aircraft.find((plane) => plane.id === rangePlaneId)

    const changeRange = (planeId) => {
        setRangePlaneId(planeId)
        // El alcance necesita un origen: si no hay uno, empezamos en MEX.
        if (planeId && !airportId) setAirportId(heroAirport.id)
    }

    const showRangeOnMap = (planeId) => {
        changeRange(planeId)
        document.getElementById('avion-alcance').focus({ preventScroll: true })
        document.getElementById('aeropuertos').scrollIntoView()
    }

    return (
        <main>
            <header className="topbar">
                <a className="brand" href="/">
                    <span className="brand-mark">✦</span>
                    <span>AEROMAP</span>
                </a>
                <nav aria-label="Navegación principal">
                    <a href="#aeropuertos">Aeropuertos</a>
                    <a href="#aviones">Aviones</a>
                    <a href="#comparar">Comparar</a>
                    <span className="status-pill"><i /> Edición México</span>
                </nav>
            </header>

            <section className="hero">
                <div className="hero-copy">
                    <p className="eyebrow">GUÍA AÉREA / 001</p>
                    <h1>El mundo visto<br /><em>desde arriba.</em></h1>
                    <p className="hero-text">
                        Una carta de navegación para quienes miran al cielo.
                        Explora aeropuertos y conoce las máquinas que hacen
                        posible volar.
                    </p>
                    <a className="hero-cta" href="#aeropuertos">
                        <span>Explorar el mapa</span>
                        <strong>↘</strong>
                    </a>
                </div>
                <div className="hero-orbit" aria-hidden="true">
                    <div className="orbit orbit-one" />
                    <div className="orbit orbit-two" />
                    <div className="radar-dot dot-one" />
                    <div className="radar-dot dot-two" />
                    <span className="hero-coordinate">{heroLat.toFixed(4)}° N<br />{Math.abs(heroLng).toFixed(4)}° O</span>
                    <span className="hero-label">MX / {heroAirport.iata}</span>
                    <div className="plane-silhouette">✈</div>
                </div>
                <div className="hero-stat">
                    <span className="stat-number">{String(airports.length).padStart(2, '0')}</span>
                    <span>aeropuertos<br />en el mapa</span>
                </div>
            </section>

            <AirportsSection
                selectedId={airportId}
                onSelect={setAirportId}
                rangePlane={rangePlane}
                onRangeChange={changeRange}
            />

            <AircraftSection onShowRange={showRangeOnMap} />

            <AircraftCompare />

            <footer>
                <span>AEROMAP <i>✦</i> DATOS DE VUELO PARA MENTES CURIOSAS</span>
                <span>HECHO PARA AVGEEKS</span>
            </footer>
        </main>
    )
}

export default App
