import { useState } from 'react'

function BrandMark({ logoSequence }: { logoSequence: number }) {
  return (
    <svg key={logoSequence} width="50" height="50" viewBox="0 0 50 50" role="img" aria-label="SIM ERP orbital prism">
      <defs>
        <linearGradient id="sim-orbit-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff0ad" />
          <stop offset=".48" stopColor="#d9ad57" />
          <stop offset="1" stopColor="#805821" />
        </linearGradient>
        <radialGradient id="sim-prism" cx=".32" cy=".25">
          <stop offset="0" stopColor="#ffffff" stopOpacity=".95" />
          <stop offset=".18" stopColor="#bfe8ff" stopOpacity=".9" />
          <stop offset=".5" stopColor="#cfb6ff" stopOpacity=".88" />
          <stop offset="1" stopColor="#f2b86f" stopOpacity=".95" />
        </radialGradient>
      </defs>
      <polygon points="25,2 45.5,14 45.5,36 25,48 4.5,36 4.5,14" fill="url(#sim-orbit-gold)" stroke="#fff1bd" strokeWidth=".8" />
      <polygon points="25,5.5 42.5,15.5 42.5,34.5 25,44.5 7.5,34.5 7.5,15.5" fill="#17233f" stroke="#8e672c" strokeWidth=".8" />
      <g fill="none" stroke="#e4c878" strokeWidth=".65" opacity=".9">
        <ellipse cx="25" cy="25" rx="16.5" ry="6.5" transform="rotate(-20 25 25)">
          <animateTransform attributeName="transform" type="rotate" from="-20 25 25" to="340 25 25" dur="2.8s" repeatCount="indefinite" />
        </ellipse>
        <ellipse cx="25" cy="25" rx="15.5" ry="7.2" transform="rotate(48 25 25)" stroke="#8fc9dd" opacity=".8">
          <animateTransform attributeName="transform" type="rotate" from="48 25 25" to="408 25 25" dur="3.6s" repeatCount="indefinite" />
        </ellipse>
      </g>
      <g>
        <animateTransform attributeName="transform" type="rotate" from="0 25 25" to="360 25 25" dur="2.8s" repeatCount="indefinite" />
        <circle cx="25" cy="8.7" r="2" fill="#fff2a9" stroke="#fff" strokeWidth=".5" />
        <circle cx="41.5" cy="25" r="1.35" fill="#91d8ef" />
      </g>
      <g>
        <animateTransform attributeName="transform" type="rotate" from="360 25 25" to="0 25 25" dur="3.6s" repeatCount="indefinite" />
        <circle cx="25" cy="17.8" r="1.15" fill="#fff" />
      </g>
      <polygon points="25,16.5 34.2,21.7 34.2,32.3 25,37.5 15.8,32.3 15.8,21.7" fill="url(#sim-prism)" stroke="#fff" strokeWidth=".55">
        <animate attributeName="opacity" values=".82;1;.82" dur="1.8s" repeatCount="indefinite" />
      </polygon>
      <path d="M25 16.5 L25 37.5 M15.8 21.7 L34.2 32.3 M34.2 21.7 L15.8 32.3" fill="none" stroke="#ffffff" strokeOpacity=".55" strokeWidth=".45" />
      <text x="25" y="29" textAnchor="middle" fill="#17233f" fontFamily="Georgia, serif" fontSize="8.5" fontWeight="800">SIM</text>
    </svg>
  )
}

export default function PortalBrand({ portalLabel, interactive = true }: { portalLabel: string; interactive?: boolean }) {
  const [logoSequence, setLogoSequence] = useState(0)
  const mark = <BrandMark logoSequence={logoSequence} />

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
      {interactive ? (
        <button
          type="button"
          aria-label="Activate SIM ERP logo"
          title="Activate SIM ERP logo"
          onClick={() => setLogoSequence((sequence) => sequence + 1)}
          style={{ width: 50, height: 50, flex: '0 0 50px', border: 0, padding: 0, background: 'transparent', cursor: 'pointer', overflow: 'visible' }}
        >
          {mark}
        </button>
      ) : (
        <span aria-hidden="true" style={{ width: 50, height: 50, flex: '0 0 50px' }}>
          {mark}
        </span>
      )}
      <div>
        <strong style={{ display: 'block', color: '#fff', fontFamily: 'Georgia, serif', fontSize: 18, fontWeight: 600, letterSpacing: '.3px' }}>SIM ERP</strong>
        <small style={{ display: 'block', color: '#abb5ca', fontSize: 7.5, letterSpacing: 1.5, marginTop: 3 }}>{portalLabel}</small>
      </div>
    </div>
  )
}
