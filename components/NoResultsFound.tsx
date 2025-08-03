import { View, Text } from 'react-native'
import React from 'react'
import { searchStyles } from '@/assets/styles/search.styles'
import { Ionicons } from '@expo/vector-icons'
import { COLORS } from '@/constants/colors'

const NoResultsFound = () => {
  return (
    <View style={searchStyles.emptyState}>
        <Ionicons name='search-outline' size={50} color={COLORS.textLight} />
        <Text style={searchStyles.emptyTitle}>No results found</Text>
        <Text style={searchStyles.emptyDescription}>Try adjusting your search or try different keywords</Text>
    </View>
  )
}

export default NoResultsFound