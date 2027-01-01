import { useState } from 'react'
import aircraft from '../data/aircraft'
import AircraftCard from './AircraftCard'
import AircraftDialog from './AircraftDialog'

const ALL = 'Todos'
const manufacturers = [ALL, ...new Set(aircraft.map((plane) => plane.manufacturer))]
const types = [ALL, ...new Set(aircraft.map((plane) => plane.type))]

// Ignora mayúsculas, acentos, espacios y guiones: «a350 900» encuentra «A350-900».
const normalize = (text) =>
    text.normalize('NFD').toLowerCase().replace(/[^a-z0-9]/g, '')

function FilterGroup({ label, options, value, onChange }) {
    return (
        <fieldset className="filter-group">
            <legend>{label}</legend>
            <div className="filter-options">
                {options.map((option) => (
                    <button
                        key={option}
                        className="chip"
                        type="button"
                        aria-pressed={option === value}
                        onClick={() => onChange(option)}
                    >
                        {option}
                    </button>
                ))}
            </div>
        </fieldset>
    )
}

function AircraftSection({ onShowRange }) {
    const [search, setSearch] = useState('')
    const [manufacturer, setManufacturer] = useState(ALL)
    const [type, setType] = useState(ALL)
    const [selected, setSelected] = useState(null)

    const query = normalize(search)
    const results = aircraft.filter(
        (plane) =>
            normalize(`${plane.manufacturer} ${plane.model}`).includes(query) &&
            (manufacturer === ALL || plane.manufacturer === manufacturer) &&
            (type === ALL || plane.type === type)
    )

    const clearFilters = () => {
        setSearch('')
        setManufacturer(ALL)
        setType(ALL)
    }

    return (
        <section className="aircraft-section" id="aviones">
            <p className="eyebrow">AVIONES / COLECCIÓN</p>
            <h2>Explora aviones comerciales</h2>
            <p className="section-intro aircraft-intro">
                Aprende a reconocer cada silueta en el cielo. Elige una tarjeta
                para ver su ficha completa.
            </p>

            <div className="aircraft-filters">
                <label className="field">
                    <span>Buscar avión</span>
                    <input
                        type="search"
                        value={search}
                        placeholder="Por ejemplo, 787 o Airbus"
                        onChange={(event) => setSearch(event.target.value)}
                    />
                </label>
                <div className="filter-groups">
                    <FilterGroup
                        label="Fabricante"
                        options={manufacturers}
                        value={manufacturer}
                        onChange={setManufacturer}
                    />
                    <FilterGroup
                        label="Tipo"
                        options={types}
                        value={type}
                        onChange={setType}
                    />
                </div>
            </div>

            <p className="results-count" role="status">
                {results.length === 1 ? '1 avión' : `${results.length} aviones`}
            </p>

            {results.length > 0 ? (
                <ul className="aircraft-grid">
                    {results.map((plane) => (
                        <li key={plane.id}>
                            <AircraftCard plane={plane} onOpen={setSelected} />
                        </li>
                    ))}
                </ul>
            ) : (
                <div className="empty-state">
                    <p>No encontramos aviones con esa combinación.</p>
                    <button className="clear-button" type="button" onClick={clearFilters}>
                        Quitar filtros
                    </button>
                </div>
            )}

            <AircraftDialog
                plane={selected}
                onClose={() => setSelected(null)}
                onShowRange={onShowRange}
            />
        </section>
    )
}

export default AircraftSection
