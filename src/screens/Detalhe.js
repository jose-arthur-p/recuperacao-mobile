import React from 'react';
import { StyleSheet, Text, View, Button } from 'react-native';

export default function Detalhe({ route, navigation }) {
  const { produto } = route.params;

  return (
    <View style={styles.container}>
      <View style={styles.detalheCard}>
        <Text style={styles.detalheTitulo}>{produto.nome}</Text>
        <Text style={styles.detalhePreco}>{produto.preco}</Text>
        <Text style={styles.detalheDescricao}>{produto.descricao}</Text>
        <Text style={styles.detalheId}>ID do produto: {produto.id}</Text>
      </View>

      <Button 
        title="Voltar para a Lista" 
        onPress={() => navigation.goBack()} 
        color="#007BFF"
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
  detalheCard: {
    backgroundColor: '#202024',
    padding: 24,
    borderRadius: 16,
    marginBottom: 30,
    borderWidth: 1,
    borderColor: '#000000',
    alignItems: 'flex-start'
  },
  detalheTitulo: {
    fontSize: 26,
    fontWeight: '800',
    color: '#E1E1E6',
    marginBottom: 10,
  },
  detalhePreco: {
    fontSize: 22,
    fontWeight: '700',
    color: '#00e1ff',
    backgroundColor: '#122621', 
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
    overflow: 'hidden',
    marginBottom: 20,
  },
  detalheDescricao: {
    fontSize: 16,
    color: '#C4C4CC',
    lineHeight: 26,
    marginBottom: 20,
  },
  detalheId: {
    fontSize: 13,
    color: '#f55d95',
    fontWeight: 'bold',
  },
});