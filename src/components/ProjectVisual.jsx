function Box({ children, accent = false }) {
  return <span className={`visual-box ${accent ? 'accent' : ''}`}>{children}</span>
}

export default function ProjectVisual({ type }) {
  if (type === 'rate-limiter') {
    return (
      <div className="project-visual" role="img" aria-label="Three gateway nodes sharing Redis state and exporting metrics">
        <div className="visual-row"><Box>CLIENT</Box><span className="visual-arrow">→</span><Box accent>NGINX</Box></div>
        <div className="visual-row three"><Box>GW-1</Box><Box>GW-2</Box><Box>GW-3</Box></div>
        <div className="visual-line" />
        <div className="visual-row"><Box accent>REDIS</Box><span className="visual-arrow">→</span><Box>METRICS</Box></div>
      </div>
    )
  }

  if (type === 'crdt') {
    return (
      <div className="project-visual" role="img" aria-label="Collaborative clients exchanging CRDT operations through WebSockets">
        <div className="visual-row three"><Box>USER-A</Box><Box>USER-B</Box><Box>USER-C</Box></div>
        <div className="visual-line" />
        <div className="visual-row"><Box accent>WEBSOCKET</Box><span className="visual-arrow">↔</span><Box accent>RGA CRDT</Box></div>
        <div className="visual-line" />
        <div className="visual-row"><Box>OP LOG</Box><span className="visual-arrow">→</span><Box>MONGODB</Box></div>
      </div>
    )
  }

  return (
    <div className="project-visual tracker" role="img" aria-label="Multiple users sending location updates to a live map">
      <div className="map-grid" aria-hidden="true">
        <span className="map-point one" /><span className="map-point two" /><span className="map-point three" />
        <span className="map-route" />
      </div>
      <div className="visual-row"><Box>GEOLOCATION</Box><span className="visual-arrow">→</span><Box accent>SOCKET.IO</Box><span className="visual-arrow">→</span><Box>LIVE MAP</Box></div>
    </div>
  )
}
