import { formatKm } from '../utils/format'
import AircraftSilhouette from './AircraftSilhouette'

function AircraftCard({ plane, onOpen }) {
    return (
        <article className="aircraft-card">
            <p className="card-type">{plane.type}</p>
            <AircraftSilhouette plane={plane} />
            <h3>{plane.model}</h3>
            <p className="aircraft-maker">{plane.manufacturer}</p>
            <dl className="card-stats">
                <div>
                    <dt>Alcance</dt>
                    <dd>{formatKm(plane.rangeKm)}</dd>
                </div>
                <div>
                    <dt>Pasajeros</dt>
                    <dd>{plane.seats}</dd>
                </div>
            </dl>
            <button
                className="card-button"
                type="button"
                aria-label={`Ver ficha del ${plane.model}`}
                aria-haspopup="dialog"
                onClick={() => onOpen(plane)}
            >
                Ver ficha <span aria-hidden="true">→</span>
            </button>
        </article>
    )
}

export default AircraftCard
