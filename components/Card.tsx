import React from 'react';
import { StyleSheet, Text } from 'react-native';
import Animated, { useAnimatedStyle } from 'react-native-reanimated';
import { CardType } from '../constants/cards';

interface Props {
  card: CardType | null;
  animationValue: any;
}

const Card: React.FC<Props> = ({ card, animationValue }) => {
  const animatedStyle = useAnimatedStyle(() => ({
    opacity: animationValue.value,
  }));

  return (
    <Animated.View style={[styles.cardContainer, animatedStyle]}>
      <Text style={styles.cardText}>
        {card ? card.message : "Toca los dados 🎲 para sacar una carta"}
      </Text>
    </Animated.View>
  );
};

export default Card;

const styles = StyleSheet.create({
  cardContainer: {
    width: 300,
    height: 200, // 🔥 tamaño fijo para todas las cartas
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    borderRadius: 15,
    backgroundColor: 'rgba(255,255,255,0.9)',
  },
  cardText: {
    fontSize: 18,
    textAlign: 'center',
    color: '#000',
  },
});
