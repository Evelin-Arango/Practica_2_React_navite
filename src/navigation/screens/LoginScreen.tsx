import React, { useState } from 'react'
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
} from 'react-native'
import axios from 'axios'

type Props = {
  setView: (view: string) => void
}

export default function LoginScreen({ setView }: Props) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async () => {
    setLoading(true)
    try {
      const res = await axios.post('http://localhost:5000/api/login', {
        correo: email,
        contrasena: password,
      })

      const rolRaw = res.data?.rol || ''
      const rol = String(rolRaw).trim().toLowerCase()

      if (rol.includes('admin')) setView('admin')
      else if (rol.includes('emple')) setView('empleado')
      else if (rol.includes('client')) setView('cliente')
      else Alert.alert('Rol desconocido', String(rolRaw))
    } catch (err: any) {
      const message = err.response?.data?.error || 'Error al iniciar sesión'
      Alert.alert('Error', message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <ScrollView contentContainerStyle={styles.pageContainer}>
      <View style={styles.loginContainer}>
        <Text style={styles.title}>Iniciar Sesión</Text>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Correo electrónico</Text>
          <TextInput
            style={styles.input}
            value={email}
            onChangeText={setEmail}
            placeholder="Ej: usuario@email.com"
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
            placeholderTextColor="#9ca3af"
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Contraseña</Text>
          <TextInput
            style={styles.input}
            value={password}
            onChangeText={setPassword}
            placeholder="Tu contraseña"
            secureTextEntry
            placeholderTextColor="#9ca3af"
          />
        </View>

        <TouchableOpacity
          style={styles.btnLogin}
          onPress={handleSubmit}
          disabled={loading}
        >
          <Text style={styles.btnText}>{loading ? 'Ingresando...' : 'Ingresar'}</Text>
        </TouchableOpacity>

        <Text style={styles.extra}>
          ¿Olvidaste tu contraseña? {' '}
          <Text style={styles.link} onPress={() => setView('recuperar')}>
            Recupérala aquí
          </Text>
        </Text>

        <Text style={styles.extra}>
          ¿No tienes cuenta? {' '}
          <Text style={styles.link} onPress={() => setView('registro')}>
            Regístrate aquí
          </Text>
        </Text>
      </View>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  pageContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f6f5fc',
    padding: 20,
  },
  loginContainer: {
    backgroundColor: '#fff',
    paddingVertical: 35,
    paddingHorizontal: 24,
    borderRadius: 16,
    width: '100%',
    maxWidth: 420,
    alignItems: 'stretch',
    borderTopWidth: 6,
    borderTopColor: '#e76bb2',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 3,
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    color: '#e76bb2',
    marginBottom: 20,
    textAlign: 'center',
  },
  inputGroup: {
    marginBottom: 18,
  },
  label: {
    fontSize: 14,
    marginBottom: 6,
    color: '#444',
  },
  input: {
    width: '100%',
    padding: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#ccc',
    fontSize: 14,
    color: '#111',
  },
  btnLogin: {
    width: '100%',
    paddingVertical: 12,
    backgroundColor: '#b57bd6',
    borderRadius: 10,
    marginTop: 10,
    alignItems: 'center',
  },
  btnText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 15,
  },
  extra: {
    marginTop: 15,
    fontSize: 14,
    color: '#555',
    textAlign: 'center',
  },
  link: {
    color: '#e76bb2',
    fontWeight: '700',
  },
})
