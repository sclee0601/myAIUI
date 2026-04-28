import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import SectionHeader from '../components/SectionHeader';
import StockCard from '../components/StockCard';
import { samplePortfolio, trendingStocks } from '../data/sampleData';

export default function HomeScreen() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Market Pulse</Text>
      <Text style={styles.subtitle}>A baseline React Native UI for stock insights and simulator features.</Text>

      <View style={styles.section}>
        <SectionHeader title="Portfolio Overview" />
        <View style={styles.portfolioGrid}>
          {samplePortfolio.map((item) => (
            <View key={item.id} style={styles.statCard}>
              <Text style={styles.statValue}>{item.value}</Text>
              <Text style={styles.statLabel}>{item.label}</Text>
            </View>
          ))}
        </View>
      </View>

      <View style={styles.section}>
        <SectionHeader title="Trending Stocks" subtitle="Live market movers and signals" />
        {trendingStocks.map((stock) => (
          <StockCard key={stock.symbol} stock={stock} />
        ))}
      </View>

      <View style={styles.section}> 
        <SectionHeader title="Action Center" subtitle="Quick access to simulation actions" />
        <View style={styles.actionBox}>
          <Text style={styles.actionTitle}>Start a new simulation</Text>
          <Text style={styles.actionText}>Build a virtual portfolio, track performance, and learn risk management.</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#f4f6fb',
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 16,
    color: '#525252',
    marginBottom: 24,
  },
  section: {
    marginBottom: 24,
  },
  portfolioGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  statCard: {
    width: '48%',
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    boxShadow: '0 3px 10px rgba(0,0,0,0.05)',
  },
  statValue: {
    fontSize: 22,
    fontWeight: '700',
    color: '#111827',
  },
  statLabel: {
    color: '#6b7280',
    marginTop: 8,
  },
  actionBox: {
    backgroundColor: '#eef2ff',
    borderRadius: 16,
    padding: 18,
  },
  actionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#3730a3',
    marginBottom: 8,
  },
  actionText: {
    fontSize: 14,
    color: '#4b5563',
    lineHeight: 20,
  },
});
