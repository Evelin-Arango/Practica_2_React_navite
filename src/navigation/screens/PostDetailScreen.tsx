// Login screen convertido a React Native + TypeScript
// src/screens/PostDetailScreen.tsx
import React from 'react'
import { View, Text, ScrollView, TouchableOpacity } from 'react-native'
import type { NativeStackScreenProps } from '@react-navigation/native-stack'
import type { BlogStackParamList } from '../types'
import { getPostById } from '../Data/Post'

/**
 * PostDetailScreen - Detalle completo de un post
 *
 * ¿Qué hace?
 * Muestra el contenido completo de un artículo
 *
 * ¿Para qué?
 * Permitir al usuario leer el artículo completo
 *
 * ¿Cómo funciona?
 * 1. Recibe postId como parámetro de navegación
 * 2. Busca el post en los datos
 * 3. Muestra título, autor, fecha y contenido completo
 */

type Props = NativeStackScreenProps<BlogStackParamList, 'PostDetail'>

export function PostDetailScreen({ route, navigation }: Props) {
  // Extraer el ID del post de los parámetros de navegación
  const { postId } = route.params

  // Buscar el post por ID
  const post = getPostById(postId)

  // Manejo de error: post no encontrado
  if (!post) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff', padding: 16 }}>
        <Text style={{ fontSize: 20, fontWeight: '700', marginBottom: 8 }}>❌ Post no encontrado</Text>
        <Text style={{ color: '#666', textAlign: 'center', marginBottom: 12 }}>El artículo que buscas no existe o fue eliminado.</Text>
        <TouchableOpacity onPress={() => navigation.goBack()} style={{ backgroundColor: '#3b82f6', paddingHorizontal: 16, paddingVertical: 10, borderRadius: 8 }}>
          <Text style={{ color: '#fff', fontWeight: '600' }}>Volver</Text>
        </TouchableOpacity>
      </View>
    )
  }

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#fff' }} contentContainerStyle={{ padding: 16 }}>
      {/* Header con categoría */}
      <View style={{ marginBottom: 12 }}>
        <View style={{ backgroundColor: '#e6f0ff', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 999 }}>
          <Text style={{ color: '#2563eb', fontSize: 12, fontWeight: '700' }}>{post.category}</Text>
        </View>
      </View>

      {/* Título */}
      <Text style={{ fontSize: 28, fontWeight: '800', marginBottom: 8 }}>{post.title}</Text>

      {/* Metadata */}
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 18, paddingBottom: 8, borderBottomWidth: 1, borderBottomColor: '#eee' }}>
        <View>
          <Text style={{ color: '#555', fontSize: 14 }}>Por {post.author}</Text>
          <Text style={{ color: '#999', fontSize: 12, marginTop: 4 }}>{post.date}</Text>
        </View>
      </View>

      {/* Contenido */}
      <Text style={{ fontSize: 16, color: '#333', lineHeight: 22 }}>{post.content}</Text>

      {/* Acciones */}
      <View style={{ marginTop: 28, paddingTop: 16, borderTopWidth: 1, borderTopColor: '#eee' }}>
        <Text style={{ fontSize: 18, fontWeight: '700', marginBottom: 12 }}>¿Te gustó este artículo?</Text>
        <View style={{ flexDirection: 'row', gap: 12 }}>
          <TouchableOpacity style={{ flex: 1, backgroundColor: '#3b82f6', paddingVertical: 12, borderRadius: 8, alignItems: 'center' }}>
            <Text style={{ color: '#fff', fontWeight: '700' }}>👍 Me gusta</Text>
          </TouchableOpacity>
          <TouchableOpacity style={{ flex: 1, backgroundColor: '#f3f4f6', paddingVertical: 12, borderRadius: 8, alignItems: 'center' }}>
            <Text style={{ color: '#111', fontWeight: '700' }}>🔖 Guardar</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Botón volver */}
      <TouchableOpacity onPress={() => navigation.goBack()} style={{ marginTop: 20, marginBottom: 12, paddingVertical: 12, borderRadius: 8, borderWidth: 1, borderColor: '#e5e7eb', alignItems: 'center' }}>
        <Text style={{ color: '#111', fontWeight: '700' }}>← Volver a la lista</Text>
      </TouchableOpacity>
    </ScrollView>
  )
}