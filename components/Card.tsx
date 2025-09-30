import React, { useEffect } from 'react';
import { StyleSheet, Text, Dimensions } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withTiming } from 'react-native-reanimated';
import { CardType } from '../../constants/cards';

interface CardProps {
  card: CardType | null;
}

const { width } = Dimensions.get('window');

const Card: React.FC<CardProps> = ({ card }) => {
  const animation = useSharedValue(0);

  useEffect(() => {
    // Al montar o cambiar carta, animamos la opacidad a 1
    animation.value = withTiming(1, { duration: 500 });
  }, [card]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: animation.value, // transición suave de aparición
  }));

  return (
    <Animated.View style={[styles.card, animatedStyle]}>
      {card ? (
        <>
          <Text style={styles.cardName}>{card.name}</Text>
          <Text style={styles.cardMessage}>{card.message}</Text>
        </>
      ) : (
        <Text style={styles.cardMessage}>Toca "Sacar carta"</Text>
      )}
    </Animated.View>
  );
};

export default Card;

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    padding: 25,
    borderRadius: 15,
    marginBottom: 20,
    alignItems: 'center',
    width: width * 0.8,
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 5 },
    shadowRadius: 10,
    elevation: 10,
  },
  cardName: { fontSize: 22, fontWeight: 'bold', marginBottom: 10 },
  cardMessage: { fontSize: 18, textAlign: 'center' },
});
