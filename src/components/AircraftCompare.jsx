import { useState } from 'react'
import aircraft from '../data/aircraft'
import { formatKm, getSpecs } from '../utils/format'
import AircraftSilhouette from './AircraftSilhouette'

function PlaneSelect({ label, value, otherId, onChange }) {
    return (
        <label className="field">
            <span>{label}</span>
            <select value={value} onChange={(event) => onChange(event.target.value)}>
                {aircraft.map((plane) => (
                    <option key={plane.id} value={plane.id} disabled={plane.id === otherId}>
                        {plane.model}
                    </option>
                ))}
            </select>
        </label>
    )
}

function getSummary(first, second) {
    const [far, near] =
        first.rangeKm >= second.rangeKm ? [first, second] : [second, first]
    const [long, short] =
        first.length >= second.length ? [first, second] : [second, first]
    return [
        `El ${far.model} llega ${formatKm(far.rangeKm - near.rangeKm)} más lejos que el ${near.model}.`,
        `El ${long.model} es ${(long.length - short.length).toFixed(1)} m más largo que el ${short.model}.`,
    ]
}

function AircraftCompare() {
    const [firstId, setFirstId] = useState('a320neo')
    const [secondId, setSecondId] = useState('a380-800')

    const planes = [firstId, secondId].map((id) =>
        aircraft.find((plane) => plane.id === id)
    )
    const [first, second] = planes
    const secondSpecs = getSpecs(second)
    // La misma medida para ambos dibujos permite comparar su tamaño real.
    const scale = Math.max(
        ...planes.flatMap((plane) => [plane.length, plane.wingspan])
    )

    return (
        <section className="compare-section" id="comparar">
            <p className="eyebrow">AVIONES / LADO A LADO</p>
            <h2>Compara dos aviones</h2>
            <p className="section-intro aircraft-intro">
                Las siluetas están a la misma escala, así que puedes ver cuál es
                más grande.
            </p>

            <div className="compare-selects">
                <PlaneSelect
                    label="Primer avión"
                    value={firstId}
                    otherId={secondId}
                    onChange={setFirstId}
                />
                <PlaneSelect
                    label="Segundo avión"
                    value={secondId}
                    otherId={firstId}
                    onChange={setSecondId}
                />
            </div>

            <div className="compare-silhouettes">
                {planes.map((plane) => (
                    <AircraftSilhouette key={plane.id} plane={plane} scale={scale} />
                ))}
            </div>

            <div className="compare-summary" role="status">
                {getSummary(first, second).map((sentence) => (
                    <p key={sentence}>{sentence}</p>
                ))}
            </div>

            <table className="compare-table">
                <thead>
                    <tr>
                        <th scope="col">Dato</th>
                        <th scope="col">{first.model}</th>
                        <th scope="col">{second.model}</th>
                    </tr>
                </thead>
                <tbody>
                    {getSpecs(first).map(([label, value], index) => (
                        <tr key={label}>
                            <th scope="row">{label}</th>
                            <td>{value}</td>
                            <td>{secondSpecs[index][1]}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </section>
    )
}

export default AircraftCompare
