import React, { useContext } from 'react';
import { Alert, Button, SafeAreaView, ScrollView, StyleSheet, Text, useColorScheme, View } from 'react-native';
import { CartContext } from './context/CartContext';

const products = [
  { id: 1, name: 'Prodotto 1', price: '€10' },
  { id: 2, name: 'Prodotto 2', price: '€15' },
  { id: 3, name: 'Prodotto 3', price: '€20' },
  { id: 4, name: 'Prodotto 4', price: '€25' },
];

export default function CatalogScreen() {
  const { cart, addToCart } = useContext(CartContext);
  const colorScheme = useColorScheme(); // importante per dark/light mode

  const handleAdd = (product: typeof products[0]) => {
    addToCart(product);
    Alert.alert('Prodotto aggiunto!');
  };

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colorScheme === 'dark' ? '#000' : '#fff' }]}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={[styles.cart, { color: colorScheme === 'dark' ? '#fff' : '#000' }]}>
          Carrello: {cart.length}
        </Text>

        {products.map((product) => (
          <View
            key={product.id}
            style={[
              styles.card,
              { backgroundColor: colorScheme === 'dark' ? '#222' : '#d4af37' },
            ]}
          >
            <Text style={[styles.name, { color: colorScheme === 'dark' ? '#fff' : '#000' }]}>{product.name}</Text>
            <Text style={[styles.price, { color: colorScheme === 'dark' ? '#fff' : '#000' }]}>{product.price}</Text>
            <Button title="Aggiungi al carrello" onPress={() => handleAdd(product)} />
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  container: { padding: 20, alignItems: 'center' },
  cart: { fontSize: 18, fontWeight: '600', marginBottom: 10 },
  card: { width: '90%', padding: 15, marginVertical: 10, borderRadius: 8 },
  name: { fontSize: 18, fontWeight: '600' },
  price: { fontSize: 16, marginTop: 5 },
});