import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function StockCard({ stock }) {
  const isPositive = stock.change >= 0;
  return (
    <Pressable style={styles.card} android_ripple={{ color: '#e0e7ff' }}>
      <View style={styles.row}>
        <View>
          <Text style={styles.symbol}>{stock.symbol}</Text>
          <Text style={styles.company}>{stock.company}</Text>
        </View>
        <View style={[styles.badge, isPositive ? styles.badgePositive : styles.badgeNegative]}>
          <Text style={styles.badgeText}>{isPositive ? '+' : ''}{stock.change}%</Text>
        </View>
      </View>
      <View style={styles.row}> 
        <Text style={styles.price}>${stock.price.toFixed(2)}</Text>
        <Text style={styles.volume}>{stock.volume}k vol</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 18,
    padding: 18,
    marginBottom: 12,
    boxShadow: '0 2px 10px rgba(0,0,0,0.05)',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  symbol: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
  },
  company: {
    fontSize: 13,
    color: '#6b7280',
    marginTop: 4,
  },
  price: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
  },
  volume: {
    fontSize: 13,
    color: '#6b7280',
  },
  badge: {
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 999,
  },
  badgePositive: {
    backgroundColor: '#d1fae5',
  },
  badgeNegative: {
    backgroundColor: '#fee2e2',
  },
  badgeText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#111827',
  },
});
