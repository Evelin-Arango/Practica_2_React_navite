
type Props = {
  onBack?: () => void
}

export default function Otra({ onBack }: Props) {
  return (
    <div style={{ padding: 40, fontFamily: 'Segoe UI, Arial, sans-serif', background: '#f6f5fc', minHeight: '100vh' }}>
      <div style={{ maxWidth: 960, margin: '0 auto', background: 'white', padding: 28, borderRadius: 12, boxShadow: '0 6px 18px rgba(0,0,0,0.08)' }}>
        <button onClick={() => onBack && onBack()} style={{ float: 'right', background: 'transparent', border: 'none', fontWeight: 700, cursor: 'pointer' }}>Volver</button>
  <h1 style={{ color: '#2b2b2b' }}>Página Otra</h1>
        <p style={{ fontSize: 18, color: '#555' }}>Esta es la tercera página: aquí mostramos un texto y una imagen.</p>
        <img src="https://picsum.photos/800/300" alt="Ejemplo" style={{ width: '100%', borderRadius: 10, marginTop: 14 }} />
        <p style={{ marginTop: 12, color: '#444' }}>Imagen generada de ejemplo (picsum.photos).</p>
      </div>
    </div>
  )
}
