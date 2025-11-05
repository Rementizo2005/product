 import React, { useReducer, useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Alert,
  StatusBar,
  ImageBackground,
} from 'react-native';

/* ---------------- Reducer Setup ---------------- */
const initialState = {
  products: [],
};

function reducer(state, action) {
  switch (action.type) {
    case 'ADD_PRODUCT':
      if (!action.payload.name || !action.payload.quantity) {
        Alert.alert('Missing Info', 'Please fill in both fields.');
        return state;
      }
      return {
        ...state,
        products: [
          ...state.products,
          {
            id: Date.now().toString(),
            name: action.payload.name,
            quantity: action.payload.quantity,
          },
        ],
      };
    case 'DELETE_PRODUCT':
      return {
        ...state,
        products: state.products.filter((p) => p.id !== action.payload),
      };
    case 'UPDATE_PRODUCT':
      return {
        ...state,
        products: state.products.map((p) =>
          p.id === action.payload.id
            ? { ...p, name: action.payload.name, quantity: action.payload.quantity }
            : p
        ),
      };
    default:
      return state;
  }
}

/* ---------------- Main Component ---------------- */
export default function App() {
  const [state, dispatch] = useReducer(reducer, initialState);
  const [name, setName] = useState('');
  const [quantity, setQuantity] = useState('');
  const [editingProduct, setEditingProduct] = useState(null);

  const handleAddOrUpdate = () => {
    if (editingProduct) {
      dispatch({
        type: 'UPDATE_PRODUCT',
        payload: { id: editingProduct.id, name, quantity },
      });
      setEditingProduct(null);
    } else {
      dispatch({ type: 'ADD_PRODUCT', payload: { name, quantity } });
    }
    setName('');
    setQuantity('');
  };

  const handleEdit = (product) => {
    setName(product.name);
    setQuantity(product.quantity);
    setEditingProduct(product);
  };

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <StatusBar backgroundColor="#4B2E05" barStyle="light-content" />
      <ImageBackground
        source={{
          uri: 'https://www.transparenttextures.com/patterns/dark-wood.png',
        }}
        style={styles.background}
        imageStyle={{ opacity: 0.1 }}
      >
        <View style={styles.overlay}>
          <Text style={styles.header}>🤎 Product Inventory</Text>

          <View style={styles.card}>
            <Text style={styles.sectionTitle}>
              {editingProduct ? '✏️ Edit Product' : '➕ Add New Product'}
            </Text>
            <TextInput
              style={styles.input}
              placeholder="Enter Product Name"
              placeholderTextColor="#9ca3af"
              value={name}
              onChangeText={setName}
            />
            <TextInput
              style={styles.input}
              placeholder="Enter Quantity"
              placeholderTextColor="#9ca3af"
              value={quantity}
              onChangeText={setQuantity}
              keyboardType="numeric"
            />
            <TouchableOpacity
              style={styles.primaryButton}
              onPress={handleAddOrUpdate}
            >
              <Text style={styles.primaryButtonText}>
                {editingProduct ? 'Update Product' : 'Add Product'}
              </Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.listHeader}>📦 Product List</Text>
          <FlatList
            data={state.products}
            keyExtractor={(item) => item.id}
            showsVerticalScrollIndicator={false}
            renderItem={({ item }) => (
              <View style={styles.productCard}>
                <View>
                  <Text style={styles.productName}>{item.name}</Text>
                  <Text style={styles.productQty}>Quantity: {item.quantity}</Text>
                </View>
                <View style={styles.actionButtons}>
                  <TouchableOpacity
                    style={styles.editButton}
                    onPress={() => handleEdit(item)}
                  >
                    <Text style={styles.actionText}>Edit</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.deleteButton}
                    onPress={() =>
                      dispatch({ type: 'DELETE_PRODUCT', payload: item.id })
                    }
                  >
                    <Text style={styles.actionText}>Delete</Text>
                  </TouchableOpacity>
                </View>
              </View>
            )}
            ListEmptyComponent={
              <Text style={styles.emptyText}>No products added yet.</Text>
            }
          />
        </View>
      </ImageBackground>
    </SafeAreaView>
  );
}

/* ---------------- Styles ---------------- */
const styles = StyleSheet.create({
  background: {
    flex: 1,
    backgroundColor: '#A47551',
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(75, 46, 5, 0.7)',
    padding: 20,
  },
  header: {
    fontSize: 28,
    fontWeight: '800',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 20,
  },
  card: {
    backgroundColor: '#fff',
    padding: 18,
    borderRadius: 16,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 5,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#4B2E05',
    marginBottom: 10,
  },
  input: {
    backgroundColor: '#f3f4f6',
    borderRadius: 10,
    padding: 12,
    fontSize: 16,
    color: '#111827',
    marginBottom: 10,
  },
  primaryButton: {
    backgroundColor: '#A47551',
    padding: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 5,
  },
  primaryButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
  listHeader: {
    fontSize: 18,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 10,
    textAlign: 'center',
  },
  productCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 15,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 4,
  },
  productName: {
    fontSize: 17,
    fontWeight: '700',
    color: '#4B2E05',
  },
  productQty: {
    fontSize: 15,
    color: '#6b7280',
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  editButton: {
    backgroundColor: '#10b981',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 8,
  },
  deleteButton: {
    backgroundColor: '#ef4444',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 8,
  },
  actionText: {
    color: '#fff',
    fontWeight: '600',
  },
  emptyText: {
    textAlign: 'center',
    color: '#e5e7eb',
    marginTop: 40,
    fontSize: 15,
  },
});