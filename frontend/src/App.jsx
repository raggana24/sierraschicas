import React, { useEffect, useState } from 'react'
import L from 'leaflet'

const API = import.meta.env.VITE_API_URL || 'http://localhost:8080/api'
const colorFor = s => (s>=80? 'green' : s>=40? 'orange' : 'red')

export default function App(){
  const [health, setHealth] = useState(null)
  const [places, setPlaces] = useState([])
  const [minScore, setMinScore] = useState(0)

  useEffect(() => {
    fetch(`${API}/health`).then(r => r.json()).then(setHealth).catch(()=>setHealth({ok:false}))
  }, [])

  useEffect(() => {
    fetch(`${API}/places?minScore=${minScore}`).then(r=>r.json()).then(setPlaces)
  }, [minScore])

  useEffect(() => {
    const map = L.map('map').setView([-31.4167, -64.1833], 14)
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{ attribution:'© OpenStreetMap' }).addTo(map)
    const layer = L.layerGroup().addTo(map)
    const render = () => {
      layer.clearLayers()
      places.forEach(p => L.circleMarker([p.lat,p.lng],{radius:8,color:colorFor(p.score),weight:2})
        .bindPopup(`<b>${p.name}</b><br/>Score: ${p.score}`).addTo(layer))
    }
    render()
    return () => map.remove()
  }, [places])

  return (
    <>
      <header>
        <h3 style={{margin:0}}>AccesApp</h3>
        <span className="badge">{health ? (health.ok ? 'API OK' : 'API down') : 'Verificando API...'}</span>
        <label> Mínimo score:
          <select value={minScore} onChange={e=>setMinScore(Number(e.target.value))} style={{marginLeft:8}}>
            <option value={0}>Todos</option>
            <option value={40}>Naranja/Verde (≥40)</option>
            <option value={80}>Solo Verde (≥80)</option>
          </select>
        </label>
      </header>
      <div id="map"></div>
    </>
  )
}