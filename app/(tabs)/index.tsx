import { FontAwesome5 } from '@expo/vector-icons';
import React, { useState } from 'react';
import { ImageBackground, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSharedValue, withTiming } from 'react-native-reanimated';
import Card from '../../components/Card';
import { cards, CardType } from '../../constants/cards';

const ExploreScreen: React.FC = () => {
  const [card, setCard] = useState<CardType | null>(null);
  const animationValue = useSharedValue(0);

  const drawCard = () => {
    // Si hay carta, filtra para no repetir la misma inmediatamente
    const availableCards = card ? cards.filter(c => c.id !== card.id) : cards;
    const randomIndex = Math.floor(Math.random() * availableCards.length);
    const newCard = availableCards[randomIndex];

    setCard(newCard);

    // Reiniciar animación
    animationValue.value = 0;
    animationValue.value = withTiming(1, { duration: 500 });
  };

  return (
    <ImageBackground
      source={{ uri: 'https://images.unsplash.com/photo-1558980664-10a61cfb2f1d' }}
      style={styles.background}
    >
      <View style={styles.container}>
        <Text style={styles.title}>Juego Hot para Parejas</Text>

        {/* Carta */}
        <Card card={card} animationValue={animationValue} />

        {/* Botón de dados */}
        <TouchableOpacity style={styles.button} onPress={drawCard}>
          <FontAwesome5 name="dice" size={28} color="#fff" />
        </TouchableOpacity>
      </View>
    </ImageBackground>
  );
};

export default ExploreScreen;

const styles = StyleSheet.create({
  background: { flex: 1, resizeMode: 'cover' },
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 20,
    textAlign: 'center',
  },
  button: {
    marginTop: 30,
    backgroundColor: '#e74c3c',
    padding: 20,
    borderRadius: 50,
    elevation: 5,
  },
});
