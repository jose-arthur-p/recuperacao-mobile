import React from 'react';
import { StyleSheet, Text, View, FlatList, TouchableOpacity } from 'react-native';

const PRODUTOS = [
  { id: '1', nome: 'Camisa', preco: 'R$ 150,00', descricao: 'Camisa de time' },
  { id: '2', nome: 'Calção', preco: 'R$ 85,00', descricao: 'Calção de time' },
  { id: '3', nome: 'Chuteira', preco: 'R$ 250,00', descricao: 'Chuteira society' },
];

export default function Lista({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Produtos</Text>
      
      <FlatList
        data={PRODUTOS}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity 
            style={styles.itemCard}
            onPress={() => navigation.navigate('Detalhes', { produto: item })}
          >
            <Text style={styles.itemNome}>{item.nome}</Text>
            <Text style={styles.itemSub}>{item.preco} - Toque para detalhes</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#acacff', 
    padding: 16,
  },
  titulo: {
    fontSize: 24,
    fontWeight: '800',
    marginBottom: 20,
    color: '#E1E1E6',
    letterSpacing: 0.5,
  },
  itemCard: {
    backgroundColor: '#761600',
    padding: 20,
    borderRadius: 12,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#ffffff',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  itemNome: {
    fontSize: 18,
    fontWeight: '700',
    color: '#ffffff',
  },
  itemSub: {
    fontSize: 14,
    color: '#A8A8B3',
    marginTop: 6,
    fontWeight: '500',
  },
});