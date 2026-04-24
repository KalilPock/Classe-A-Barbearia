import React, { useEffect, useState, useContext } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Button } from 'react-native';
import api from '../services/api';
import { AuthContext } from '../context/AuthContext';

export default function ClientHomeScreen({ navigation }) {
  const [barbers, setBarbers] = useState([]);
  const [services, setServices] = useState([]);
  const [selectedBarber, setSelectedBarber] = useState(null);
  const { logout, user } = useContext(AuthContext);

  useEffect(() => {
    async function fetchData() {
      try {
        const [barbersRes, servicesRes] = await Promise.all([
          api.get('/barbers'),
          api.get('/services')
        ]);
        setBarbers(barbersRes.data);
        setServices(servicesRes.data);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    }
    fetchData();
  }, []);

  const handleBook = (service, barber) => {
    navigation.navigate('Booking', { service, barber });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.welcomeText}>Olá, {user?.name}</Text>

      <Text style={styles.sectionTitle}>Barbeiros Disponíveis</Text>
      <FlatList
        horizontal
        data={barbers}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[styles.card, selectedBarber?.id === item.id && styles.cardSelected]}
            onPress={() => setSelectedBarber(item)}
          >
            <Text style={[styles.cardTitle, selectedBarber?.id === item.id && styles.cardTitleSelected]}>{item.name}</Text>
          </TouchableOpacity>
        )}
        showsHorizontalScrollIndicator={false}
      />

      <Text style={styles.sectionTitle}>Serviços</Text>
      <FlatList
        data={services}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.serviceCard}>
            <Text style={styles.serviceTitle}>{item.name} - R$ {item.price.toFixed(2)}</Text>
            <Text style={styles.serviceDesc}>{item.description}</Text>
            <TouchableOpacity
              style={[styles.bookButton, !selectedBarber && styles.bookButtonDisabled]}
              onPress={() => {
                if(selectedBarber) {
                  handleBook(item, selectedBarber)
                } else {
                  alert("Selecione um barbeiro primeiro!")
                }
              }}
              disabled={!selectedBarber}
            >
              <Text style={styles.bookButtonText}>Agendar</Text>
            </TouchableOpacity>
          </View>
        )}
      />

      <View style={styles.footer}>
        <Button title="Meus Agendamentos" onPress={() => navigation.navigate('MyBookings')} />
        <Button title="Sair" color="red" onPress={logout} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  welcomeText: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 10,
    marginBottom: 10,
  },
  card: {
    backgroundColor: '#f0f0f0',
    padding: 20,
    borderRadius: 8,
    marginRight: 15,
    justifyContent: 'center',
    alignItems: 'center',
    minWidth: 120,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  cardSelected: {
    backgroundColor: '#000',
  },
  cardTitleSelected: {
    color: '#fff',
  },
  serviceCard: {
    backgroundColor: '#fafafa',
    padding: 15,
    borderRadius: 8,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#eee',
  },
  serviceTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  serviceDesc: {
    color: '#666',
    marginBottom: 10,
  },
  bookButton: {
    backgroundColor: '#000',
    padding: 10,
    borderRadius: 5,
    alignItems: 'center',
  },
  bookButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  bookButtonDisabled: {
    backgroundColor: '#ccc',
  },
  footer: {
    marginTop: 20,
    flexDirection: 'row',
    justifyContent: 'space-between'
  }
});
