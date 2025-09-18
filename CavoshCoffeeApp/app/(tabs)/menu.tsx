import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, FlatList, Image } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import MCIcon from 'react-native-vector-icons/MaterialCommunityIcons';
import AntDesign from 'react-native-vector-icons/AntDesign';

const Colors = {
  primary: '#FF7F32',     // Naranja acento
  background: '#FFFFFF',  // Fondo blanco
  textDark: '#1E1E1E',    // Texto oscuro
  gray: '#A0A0A0',
  lightGray: '#F5F5F5',
  headerBlue: '#0D1B2A',  // Azul oscuro del header
};

const coffeeData = [
  { id: '1', name: 'Caramel Macchiato', price: 4.0, image: require('../../assets/images/caramel.png') },
  { id: '2', name: 'Vanilla Latte', price: 3.0, image: require('../../assets/images/caramel.png') },
  { id: '3', name: 'Traditional Cappuccino', price: 3.5, image: require('../../assets/images/caramel.png') },
  { id: '4', name: 'White Chocolate Mocha', price: 4.5, image: require('../../assets/images/caramel.png') },
];

const MenuScreen = () => {
  const [selectedCategory, setSelectedCategory] = useState('Hot');
  const [query, setQuery] = useState('');

  const renderCoffeeItem = ({ item }) => (
    <View style={styles.card}>
      <Image source={item.image} style={styles.coffeeImage} />
      <TouchableOpacity style={styles.favoriteIcon}>
        <AntDesign name="hearto" size={18} color={Colors.primary} />
      </TouchableOpacity>

      <View style={styles.coffeeInfo}>
        <Text style={styles.coffeeName} numberOfLines={2}>{item.name}</Text>
        <Text style={styles.coffeePrice}>${item.price.toFixed(2)}</Text>
      </View>

      <TouchableOpacity style={styles.addShieldButton}> 
        <AntDesign name="plus" size={16} color={Colors.background} /> 
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Header azul curvo */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Menu</Text>
        <View style={styles.searchRow}>
          <View style={styles.searchContainer}>
            <TextInput
              value={query}
              onChangeText={setQuery}
              placeholder="Search in"
              placeholderTextColor={Colors.gray}
              style={styles.searchInput}
            />
          </View>
          <TouchableOpacity style={styles.settingsButton}>
            <Icon name="settings" size={20} color={Colors.background} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Categorías */}
      <View style={styles.categoryChipsRow}>
        <TouchableOpacity
          style={[styles.chip, selectedCategory === 'Hot' ? styles.chipActive : styles.chipInactive]}
          onPress={() => setSelectedCategory('Hot')}
        >
          <MCIcon
            name="coffee"
            size={16}
            color={selectedCategory === 'Hot' ? Colors.background : Colors.textDark}
            style={styles.chipIcon}
            
          />
          <Text
            style={[styles.chipText, selectedCategory === 'Hot' ? styles.chipTextActive : styles.chipTextInactive]}
          >
            Hot drinks
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.chip, selectedCategory === 'Cold' ? styles.chipActive : styles.chipInactive]}
          onPress={() => setSelectedCategory('Cold')}
        >
          <MCIcon
            name="cup-outline"
            size={16}
            color={selectedCategory === 'Cold' ? Colors.background : Colors.textDark}
            style={styles.chipIcon}
          />
          <Text
            style={[styles.chipText, selectedCategory === 'Cold' ? styles.chipTextActive : styles.chipTextInactive]}
          >
            Cold drinks
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.iconChip}>
          <Icon name="tune" size={18} color={Colors.textDark} />
        </TouchableOpacity>
      </View>

      {/* Grid de productos */}
      <FlatList
        data={coffeeData}
        keyExtractor={(item) => item.id}
        renderItem={renderCoffeeItem}
        numColumns={2}
        columnWrapperStyle={{ justifyContent: 'space-between' }}
        contentContainerStyle={{ paddingBottom: 100, paddingHorizontal: 15 }}
        showsVerticalScrollIndicator={false}
      />

      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem}>
          <Icon name="home" size={24} color={Colors.gray} />
          <Text style={styles.navText}>Home</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Icon name="menu-book" size={24} color={Colors.primary} />
          <Text style={[styles.navText, { color: Colors.primary }]}>Menu</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Icon name="favorite-border" size={24} color={Colors.gray} />
          <Text style={styles.navText}>Favorites</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Icon name="person" size={24} color={Colors.gray} />
          <Text style={styles.navText}>Profile</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Icon name="shopping-cart" size={24} color={Colors.gray} />
          <Text style={styles.navText}>Cart</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const CARD_RADIUS = 12;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },

  // Header
  header: {
    backgroundColor: Colors.headerBlue,
    paddingHorizontal: 15,
    paddingTop: 20,
    paddingBottom: 25,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  headerTitle: {
    color: Colors.background,
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  searchContainer: {
    flex: 1,
    backgroundColor: Colors.background,
    borderRadius: 20,
    height: 42,
    paddingHorizontal: 12,
    justifyContent: 'center',
  },
  searchInput: {
    color: Colors.textDark,
    fontSize: 14,
    padding: 0,
  },
  settingsButton: { 
    marginLeft: 10,
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },

  // Categorías
  categoryChipsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 15,
    paddingHorizontal: 15,
    marginBottom: 15,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 20,
    marginRight: 10,
  },
  chipInactive: {
    backgroundColor: Colors.lightGray,
  },
  chipActive: {
    backgroundColor: Colors.primary,
  },
  chipIcon: {
    marginRight: 6,
  },
  chipText: {
    fontSize: 13,
  },
  chipTextInactive: {
    color: Colors.textDark,
    fontWeight: '600',
  },
  chipTextActive: {
    color: Colors.background,
    fontWeight: '700',
  },
  iconChip: {
    width: 38,
    height: 38,
    borderRadius: 19,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.lightGray,
  },

  // Card
  card: {
    backgroundColor: Colors.background,
    borderRadius: CARD_RADIUS,
    padding: 10,
    marginBottom: 15,
    width: '48%',
    position: 'relative',
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
  coffeeImage: {
    width: '100%',
    height: 120,
    borderRadius: 8,
    marginBottom: 8,
  },
  favoriteIcon: {
    position: 'absolute',
    top: 12,
    right: 12,
    backgroundColor: Colors.background,
    borderRadius: 16,
    padding: 4,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.08, 
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  coffeeInfo: {
    marginBottom: 26,
  },
  coffeeName: {
    color: Colors.textDark,
    fontSize: 14,
    fontWeight: '700',
  },
  coffeePrice: {
    color: Colors.gray,
    fontSize: 12,
    marginTop: 3,
  },

  // Botón agregar tipo escudo
  addShieldButton: {
    position: 'absolute',
    bottom: 12,
    right: 12,
    backgroundColor: Colors.primary,
    width: 38,
    height: 24,
    borderTopLeftRadius: 12,
    borderBottomLeftRadius: 12,
    borderTopRightRadius: 2,
    borderBottomRightRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    paddingLeft: 2,
  },

  // Bottom nav
  bottomNav: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: Colors.background,
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 10,
    borderTopWidth: 0.5,
    borderTopColor: Colors.gray,
  },
  navItem: {
    alignItems: 'center',
  },
  navText: {
    color: Colors.textDark,
    fontSize: 12,
    marginTop: 2,
  },
});

export default MenuScreen;
