// src/screens/CreatePostScreen.tsx
import React, { useState } from 'react'
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native'
import type { NativeStackScreenProps } from '@react-navigation/native-stack'
import type { BlogStackParamList } from '../types'

/**
 * CreatePostScreen - Formulario para crear nuevo post
 *
 * ¿Qué hace?
 * Permite al usuario crear un nuevo artículo de blog
 *
 * ¿Para qué?
 * Demostrar formularios y navegación después de crear
 *
 * ¿Cómo funciona?
 * 1. Captura título, autor y contenido
 * 2. Valida que no estén vacíos
 * 3. Simula creación (en práctica real guardaría en DB)
 * 4. Vuelve a la lista con mensaje de éxito
 */

type Props = NativeStackScreenProps<BlogStackParamList, 'CreatePost'>

export function CreatePostScreen({ navigation }: Props) {
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [content, setContent] = useState('')

  const handleSubmit = () => {
    // Validación simple
    if (!title.trim()) {
      Alert.alert('Error', 'El título es obligatorio')
      return
    }

    if (!author.trim()) {
      Alert.alert('Error', 'El autor es obligatorio')
      return
    }

    if (!content.trim()) {
      Alert.alert('Error', 'El contenido es obligatorio')
      return
    }

    // Simular creación exitosa
    Alert.alert('✅ Post creado', `"${title}" ha sido publicado exitosamente`, [
      {
        text: 'OK',
        onPress: () => {
          // Volver a la lista de posts
          navigation.navigate('PostList')
        },
      },
    ])
  }

  const handleCancel = () => {
    Alert.alert('Cancelar', '¿Descartar los cambios?', [
      { text: 'No', style: 'cancel' },
      {
        text: 'Sí, descartar',
        style: 'destructive',
        onPress: () => navigation.goBack(),
      },
    ])
  }

  return (
    <ScrollView className="flex-1 bg-white">
      <View className="p-4">
        {/* Header */}
        <View className="mb-6">
          <Text className="text-2xl font-bold text-gray-900 mb-2">
            ✍️ Nuevo Artículo
          </Text>
          <Text className="text-gray-600">
            Comparte tus conocimientos con la comunidad
          </Text>
        </View>

        {/* Formulario */}
        <View className="gap-4">
          {/* Título */}
          <View>
            <Text className="text-sm font-semibold text-gray-700 mb-2">
              Título *
            </Text>
            <TextInput
              value={title}
              onChangeText={setTitle}
              placeholder="Ej: Introducción a React Native"
              className="border border-gray-300 rounded-lg px-4 py-3 text-base"
              placeholderTextColor="#9ca3af"
            />
          </View>

          {/* Autor */}
          <View>
            <Text className="text-sm font-semibold text-gray-700 mb-2">
              Autor *
            </Text>
            <TextInput
              value={author}
              onChangeText={setAuthor}
              placeholder="Tu nombre"
              className="border border-gray-300 rounded-lg px-4 py-3 text-base"
              placeholderTextColor="#9ca3af"
            />
          </View>

          {/* Contenido */}
          <View>
            <Text className="text-sm font-semibold text-gray-700 mb-2">
              Contenido *
            </Text>
            <TextInput
              value={content}
              onChangeText={setContent}
              placeholder="Escribe el contenido de tu artículo..."
              multiline
              numberOfLines={8}
              textAlignVertical="top"
              className="border border-gray-300 rounded-lg px-4 py-3 text-base"
              placeholderTextColor="#9ca3af"
            />
          </View>
        </View>

        {/* Botones */}
        <View className="mt-6 gap-3">
          <TouchableOpacity
            onPress={handleSubmit}
            className="bg-blue-500 py-4 rounded-lg items-center"
          >
            <Text className="text-white font-bold text-base">
              Publicar Artículo
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={handleCancel}
            className="border border-gray-300 py-4 rounded-lg items-center"
          >
            <Text className="text-gray-700 font-semibold text-base">
              Cancelar
            </Text>
          </TouchableOpacity>
        </View>

        {/* Ayuda */}
        <View className="mt-6 p-4 bg-blue-50 rounded-lg">
          <Text className="text-sm text-blue-800">
            💡 <Text className="font-semibold">Tip:</Text> Escribe contenido
            claro y útil para tus lectores.
          </Text>
        </View>
      </View>
    </ScrollView>
  )
}