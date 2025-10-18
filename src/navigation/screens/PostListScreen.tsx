// src/screens/PostListScreen.tsx
import React from 'react'
import { View, Text, FlatList, TouchableOpacity } from 'react-native'
import type { NativeStackScreenProps } from '@react-navigation/native-stack'
import type { BlogStackParamList } from '../types'
import { POSTS, Post } from '../Data/Post'

/**
 * PostListScreen - Lista de posts del blog
 *
 * ¿Qué hace?
 * Muestra todos los posts en una lista scrolleable
 *
 * ¿Para qué?
 * Pantalla principal donde el usuario ve todos los artículos disponibles
 *
 * ¿Cómo funciona?
 * 1. Renderiza los posts con FlatList
 * 2. Al tocar un post, navega a PostDetail pasando el ID
 * 3. Botón para crear nuevo post
 */

type Props = NativeStackScreenProps<BlogStackParamList, 'PostList'>

export function PostListScreen({ navigation }: Props) {
  const handlePostPress = (postId: number) => {
    // Navegar a detalle pasando el ID del post
    navigation.navigate('PostDetail', { postId })
  }

  const handleCreatePress = () => {
    // Navegar a pantalla de creación
    navigation.navigate('CreatePost')
  }

  const renderPost = ({ item }: { item: Post }) => (
    <TouchableOpacity
      onPress={() => handlePostPress(item.id)}
      className="bg-white p-4 mb-3 rounded-lg border border-gray-200 shadow-sm"
    >
      {/* Badge de categoría */}
      <View className="flex-row items-center mb-2">
        <View className="bg-blue-100 px-3 py-1 rounded-full">
          <Text className="text-blue-600 text-xs font-semibold">
            {item.category}
          </Text>
        </View>
      </View>

      {/* Título */}
      <Text className="text-lg font-bold text-gray-900 mb-2">{item.title}</Text>

      {/* Excerpt */}
      <Text className="text-gray-600 mb-3" numberOfLines={2}>
        {item.excerpt}
      </Text>

      {/* Metadata */}
      <View className="flex-row items-center justify-between">
        <Text className="text-sm text-gray-500">{item.author}</Text>
        <Text className="text-sm text-gray-400">{item.date}</Text>
      </View>
    </TouchableOpacity>
  )

  return (
    <View className="flex-1 bg-gray-50">
      <FlatList
        data={POSTS}
        renderItem={renderPost}
  keyExtractor={(item: Post) => item.id.toString()}
        contentContainerClassName="p-4"
        ListHeaderComponent={
          <View className="mb-4">
            <Text className="text-2xl font-bold text-gray-900 mb-1">
              📝 Mi Blog
            </Text>
            <Text className="text-gray-600">
              {POSTS.length} artículos publicados
            </Text>
          </View>
        }
      />

      {/* Botón flotante para crear post */}
      <TouchableOpacity
        onPress={handleCreatePress}
        className="absolute bottom-6 right-6 bg-blue-500 w-14 h-14 rounded-full items-center justify-center shadow-lg"
      >
        <Text className="text-white text-2xl">+</Text>
      </TouchableOpacity>
    </View>
  )
}