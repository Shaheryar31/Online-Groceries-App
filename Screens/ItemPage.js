import { StyleSheet, Text, View, FlatList } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Items } from '../Data/Items'
import ItemList from '../Components/ItemList'

export default function ItemPage() {
    return (
        <SafeAreaView style={styles.container}>
            <FlatList
                data={Items}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => <ItemList item={item} />}
                numColumns={2}
                contentContainerStyle={{ paddingHorizontal: 10 }}
                showsVerticalScrollIndicator={false}
            />
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#fff', paddingTop: 50 },
})