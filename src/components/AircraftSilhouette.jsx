// Dibuja el avión visto desde arriba, con la nariz en y = 0 y en metros.
// Así, el largo y la envergadura conservan sus proporciones reales.
// `scale` (en metros) permite dibujar varios aviones a la misma escala.
function AircraftSilhouette({ plane, scale }) {
    const { length, wingspan, shape } = plane
    const half = shape.body / 2
    const wingHalf = wingspan / 2
    const wingY = length * shape.wingStart
    const slope = Math.tan((shape.sweep * Math.PI) / 180)
    const tipY = wingY + wingHalf * slope
    const wingEnd = wingY + shape.rootChord
    const kinkX = wingHalf * 0.36

    const tailHalf = shape.tailSpan / 2
    const tailChord = shape.tailSpan * 0.27
    const tailY = length - tailHalf * slope - tailChord * 0.75

    const engineLength = shape.engineSize * (shape.propeller ? 3.6 : 1.6)
    const size = (scale ?? Math.max(length, wingspan)) * 1.06

    const side = (
        <>
            <path
                d={`M0 ${wingY} L${wingHalf} ${tipY} V${tipY + shape.tipChord} L${kinkX} ${Math.max(wingEnd, wingY + kinkX * slope + shape.tipChord)} L0 ${wingEnd}Z`}
            />
            <path
                d={`M0 ${tailY} L${tailHalf} ${tailY + tailHalf * slope} v${tailChord * 0.4} L0 ${tailY + tailChord}Z`}
            />
            {shape.engines.map((position) => {
                const x = wingHalf * position
                const y = wingY + x * slope - engineLength * 0.7
                return (
                    <g key={position}>
                        <rect
                            x={x - shape.engineSize / 2}
                            y={y}
                            width={shape.engineSize}
                            height={engineLength}
                            rx={shape.engineSize * 0.35}
                        />
                        {shape.propeller && (
                            <rect
                                x={x - shape.propeller / 2}
                                y={y - 0.1}
                                width={shape.propeller}
                                height="0.3"
                                rx="0.15"
                            />
                        )}
                    </g>
                )
            })}
        </>
    )

    return (
        <svg
            className="silhouette"
            viewBox={`${-size / 2} ${(length - size) / 2} ${size} ${size}`}
            fill="currentColor"
            aria-hidden="true"
        >
            <g>{side}</g>
            <g transform="scale(-1 1)">{side}</g>
            <path
                d={`M0 0 C${half * 0.7} 0 ${half} ${half * 1.4} ${half} ${half * 3}
                    V${length * 0.7} C${half} ${length * 0.85} ${half * 0.3} ${length * 0.95} ${half * 0.15} ${length}
                    H${-half * 0.15} C${-half * 0.3} ${length * 0.95} ${-half} ${length * 0.85} ${-half} ${length * 0.7}
                    V${half * 3} C${-half} ${half * 1.4} ${-half * 0.7} 0 0 0Z`}
            />
        </svg>
    )
}

export default AircraftSilhouette
