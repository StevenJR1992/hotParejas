import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ImageBackground } from 'react-native';
import Animated, { useSharedValue, withTiming } from 'react-native-reanimated';
import Card from '../../components/Card';
import { cards, CardType } from '../../constants/cards';

const ExploreScreen: React.FC = () => {
  const [card, setCard] = useState<CardType | null>(null);
  const animationValue = useSharedValue(0);

  const drawCard = () => {
    // Filtrar carta actual para evitar repetición
    const availableCards = card ? cards.filter(c => c.name !== card.name) : cards;
    const randomIndex = Math.floor(Math.random() * availableCards.length);
    const newCard = availableCards[randomIndex];

    setCard(newCard);

    // Reiniciar animación de opacidad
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
        <Card card={card} animationValue={animationValue} />
        <TouchableOpacity style={styles.button} onPress={drawCard}>
          <Text style={styles.buttonText}>Sacar carta</Text>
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
  title: { fontSize: 28, fontWeight: 'bold', color: '#fff', marginBottom: 20, textAlign: 'center' },
  button: { backgroundColor: '#e74c3c', paddingVertical: 15, paddingHorizontal: 40, borderRadius: 10 },
  buttonText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
});
