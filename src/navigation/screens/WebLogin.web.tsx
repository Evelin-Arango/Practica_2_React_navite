import axios from 'axios'
import { useState } from 'react'

type Props = {
  setView?: (v: string) => void
  onBack?: () => void
}

export default function WebLogin({ setView, onBack }: Props) {
  const [form, setForm] = useState({ email: '', password: '' })

  const handleChange = (e: any) => {
    const t = e.target as any
    setForm({ ...form, [t.name]: t.value })
  }

  const handleSubmit = async (e: any) => {
    e.preventDefault()
    try {
      const res = await axios.post('http://localhost:5000/api/login', {
        correo: form.email,
        contrasena: form.password,
      })

      const rolRaw = res.data.rol || ''
      const rol = rolRaw.toString().trim().toLowerCase()

      if (rol.includes('admin')) setView?.('admin')
      else if (rol.includes('emple')) setView?.('empleado')
      else if (rol.includes('client')) setView?.('cliente')
  else (globalThis as any).alert('❌ Rol desconocido: ' + rolRaw)
    } catch (err: any) {
  (globalThis as any).alert('❌ ' + (err.response?.data?.error || 'Error al iniciar sesión'))
    }
  }

  return (
    <>
      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        .page-container {
          display: flex;
          justify-content: center;
          align-items: center;
          min-height: 100vh;
          background-color: #f6f5fc;
          font-family: "Segoe UI", Arial, sans-serif;
        }

        .login-container {
          background: white;
          padding: 35px 40px;
          border-radius: 16px;
          box-shadow: 0 6px 12px rgba(0,0,0,0.1);
          width: 380px;
          text-align: center;
          border-top: 6px solid #e76bb2;
        }

        .login-container h2 {
          margin-bottom: 20px;
          color: #e76bb2;
          font-size: 26px;
          font-weight: bold;
        }

        .input-group {
          margin-bottom: 18px;
          text-align: left;
        }

        .input-group label {
          display: block;
          font-size: 14px;
          margin-bottom: 6px;
          color: #444;
        }

        .input-group input {
          width: 100%;
          padding: 10px;
          border-radius: 10px;
          border: 1px solid #ccc;
          font-size: 14px;
          transition: border 0.3s;
        }

        .input-group input:focus {
          border-color: #a18cd1;
          outline: none;
        }

        .btn-login {
          width: 100%;
          padding: 12px;
          background: linear-gradient(90deg, #fbc2eb, #a18cd1);
          color: white;
          border: none;
          border-radius: 10px;
          font-size: 15px;
          font-weight: bold;
          cursor: pointer;
          transition: opacity 0.3s;
          margin-top: 10px;
        }

        .btn-login:hover {
          opacity: 0.9;
        }

        .btn-secondary {
          width: 100%;
          padding: 10px;
          margin-top: 8px;
          background: #6c757d;
          color: white;
          border: none;
          border-radius: 10px;
          font-weight: 600;
          cursor: pointer;
        }
        .btn-secondary:hover { opacity: 0.95; }

        .btn-back {
          background: transparent;
          border: none;
          color: #666;
          padding: 6px 10px;
          border-radius: 8px;
          cursor: pointer;
          font-weight: 600;
        }
        .btn-back:hover { opacity: 0.9; }

        .extra {
          margin-top: 15px;
          font-size: 14px;
          color: #555;
        }

        .extra a {
          color: #e76bb2;
          text-decoration: none;
          font-weight: bold;
        }

        .extra a:hover {
          text-decoration: underline;
        }
      `}</style>

      <div className="page-container">
        <div className="login-container">
            <div style={{ textAlign: 'right', marginBottom: 8 }}>
              <button className="btn-back" onClick={() => onBack ? onBack() : undefined}>Volver</button>
            </div>
          <h2>Iniciar Sesión</h2>
          <form onSubmit={handleSubmit}>
            <div className="input-group">
              <label htmlFor="email">Correo electrónico</label>
              <input
                type="email"
                id="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Ej: usuario@email.com"
                required
              />
            </div>

            <div className="input-group">
              <label htmlFor="password">Contraseña</label>
              <input
                type="password"
                id="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="Tu contraseña"
                required
              />
            </div>

            <button type="submit" className="btn-login">Ingresar</button>

            <div style={{ marginTop: 12 }}>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => {
                  if (setView) return setView('otra')
                  try {
                    ;(globalThis as any).location.href = '/otra'
                  } catch {
                    ;(globalThis as any).open && (globalThis as any).open('/otra')
                  }
                }}
              >
                Ir a otra página
              </button>
            </div>
          </form>

          <p className="extra">
            ¿Olvidaste tu contraseña?{' '}
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault()
                setView?.('recuperar')
              }}
            >
              Recupérala aquí
            </a>
          </p>

          <p className="extra">
            ¿No tienes cuenta?{' '}
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault()
                setView?.('registro')
              }}
            >
              Regístrate aquí
            </a>
          </p>
        </div>
      </div>
    </>
  )
}
