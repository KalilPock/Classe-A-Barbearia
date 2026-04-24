import React, { useEffect, useState, useContext } from 'react';
import { View, Text, StyleSheet, FlatList, Button } from 'react-native';
import api from '../services/api';
import { AuthContext } from '../context/AuthContext';

export default function BarberHomeScreen() {
  const [schedule, setSchedule] = useState([]);
  const { logout, user } = useContext(AuthContext);

  useEffect(() => {
    async function fetchSchedule() {
      try {
        // Fetch appointments for this barber. Optional: pass date parameter.
        const response = await api.get(`/appointments/barber/${user.id}?date=2024-12-01`);
        setSchedule(response.data);
      } catch (error) {
        console.error("Error fetching schedule:", error);
      }
    }
    fetchSchedule();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.welcomeText}>Agenda: {user?.name}</Text>

      {schedule.length === 0 ? (
        <Text style={styles.emptyText}>Você não possui clientes agendados para hoje.</Text>
      ) : (
        <FlatList
          data={schedule}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Text style={styles.timeText}>{item.appointment_time}</Text>
              <View style={styles.infoContainer}>
                <Text style={styles.clientText}>Cliente: {item.client_name}</Text>
                <Text style={styles.serviceText}>Serviço: {item.service_name}</Text>
              </View>
            </View>
          )}
        />
      )}

      <View style={styles.footer}>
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
  emptyText: {
    fontSize: 16,
    color: '#666',
  },
  card: {
    flexDirection: 'row',
    backgroundColor: '#f0f0f0',
    padding: 15,
    borderRadius: 8,
    marginBottom: 15,
    alignItems: 'center',
  },
  timeText: {
    fontSize: 20,
    fontWeight: 'bold',
    marginRight: 20,
    color: '#000',
  },
  infoContainer: {
    flex: 1,
  },
  clientText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  serviceText: {
    fontSize: 14,
    color: '#555',
  },
  footer: {
    marginTop: 20,
  }
});
