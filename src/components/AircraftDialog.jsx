import { useEffect, useRef } from 'react'
import { getSpecs } from '../utils/format'
import AircraftSilhouette from './AircraftSilhouette'

function AircraftDialog({ plane, onClose, onShowRange }) {
    const dialogRef = useRef(null)

    // showModal() mantiene el foco dentro, cierra con Escape y al cerrar
    // devuelve el foco a la tarjeta.
    useEffect(() => {
        const dialog = dialogRef.current
        if (plane && !dialog.open) dialog.showModal()
    }, [plane])

    const close = () => dialogRef.current.close()

    const showRange = () => {
        close()
        onShowRange(plane.id)
    }

    return (
        <dialog
            ref={dialogRef}
            className="aircraft-dialog"
            aria-labelledby="aircraft-dialog-title"
            onClose={onClose}
            onClick={(event) => {
                // El contenido cubre todo el diálogo: solo el fondo llega aquí.
                if (event.target === event.currentTarget) close()
            }}
        >
            {plane && (
                <div className="dialog-content">
                    <div className="dialog-header">
                        <div>
                            <p className="card-type">{plane.type}</p>
                            <h2 id="aircraft-dialog-title">{plane.model}</h2>
                            <p className="aircraft-maker">{plane.manufacturer}</p>
                        </div>
                        <button className="close-button" type="button" onClick={close}>
                            Cerrar
                        </button>
                    </div>
                    <div className="dialog-body">
                        <AircraftSilhouette plane={plane} />
                        <dl className="spec-list">
                            {getSpecs(plane).map(([label, value]) => (
                                <div key={label}>
                                    <dt>{label}</dt>
                                    <dd>{value}</dd>
                                </div>
                            ))}
                        </dl>
                    </div>
                    <p className="fun-fact">
                        <strong>Dato curioso</strong>
                        {plane.funFact}
                    </p>
                    <button className="range-button" type="button" onClick={showRange}>
                        Ver alcance en el mapa
                    </button>
                    <p className="dialog-source">
                        Datos de referencia; cambian según la configuración de
                        cada aerolínea. Fuente principal:{' '}
                        <a href={plane.source.url} target="_blank" rel="noreferrer">
                            {plane.source.name}
                        </a>
                    </p>
                </div>
            )}
        </dialog>
    )
}

export default AircraftDialog
