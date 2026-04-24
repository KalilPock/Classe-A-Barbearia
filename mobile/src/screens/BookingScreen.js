import React, { useState, useContext } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert, ScrollView } from 'react-native';
import api from '../services/api';
import { AuthContext } from '../context/AuthContext';

export default function BookingScreen({ route, navigation }) {
  const { service, barber } = route.params;
  const { user } = useContext(AuthContext);

  // For MVP, we will hardcode some dates and times
  const dates = ['2024-12-01', '2024-12-02', '2024-12-03'];
  const times = ['09:00', '10:00', '11:00', '13:00', '14:00', '15:00', '16:00', '17:00'];

  const [selectedDate, setSelectedDate] = useState(dates[0]);
  const [selectedTime, setSelectedTime] = useState(null);

  const handleConfirm = async () => {
    if (!selectedTime) {
      Alert.alert('Atenção', 'Selecione um horário');
      return;
    }

    try {
      await api.post('/appointments', {
        client_id: user.id,
        barber_id: barber.id,
        service_id: service.id,
        appointment_date: selectedDate,
        appointment_time: selectedTime,
      });

      Alert.alert('Sucesso!', 'Seu agendamento foi confirmado.', [
        { text: 'OK', onPress: () => navigation.navigate('ClientHome') }
      ]);
    } catch (error) {
      Alert.alert('Erro', error.response?.data?.error || 'Não foi possível agendar.');
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Agendar Serviço</Text>

      <View style={styles.infoBox}>
        <Text style={styles.infoText}>Serviço: {service.name}</Text>
        <Text style={styles.infoText}>Barbeiro: {barber.name}</Text>
        <Text style={styles.infoText}>Valor: R$ {service.price.toFixed(2)}</Text>
      </View>

      <Text style={styles.sectionTitle}>Escolha o Dia</Text>
      <View style={styles.row}>
        {dates.map((d) => (
          <TouchableOpacity
            key={d}
            style={[styles.pill, selectedDate === d && styles.pillSelected]}
            onPress={() => setSelectedDate(d)}
          >
            <Text style={[styles.pillText, selectedDate === d && styles.pillTextSelected]}>{d}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.sectionTitle}>Escolha o Horário</Text>
      <View style={styles.grid}>
        {times.map((t) => (
          <TouchableOpacity
            key={t}
            style={[styles.timeBox, selectedTime === t && styles.timeBoxSelected]}
            onPress={() => setSelectedTime(t)}
          >
            <Text style={[styles.timeText, selectedTime === t && styles.timeTextSelected]}>{t}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity style={styles.confirmButton} onPress={handleConfirm}>
        <Text style={styles.confirmButtonText}>Confirmar Agendamento</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  infoBox: {
    backgroundColor: '#f5f5f5',
    padding: 15,
    borderRadius: 8,
    marginBottom: 20,
  },
  infoText: {
    fontSize: 16,
    marginBottom: 5,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 20,
  },
  pill: {
    paddingHorizontal: 15,
    paddingVertical: 10,
    backgroundColor: '#eee',
    borderRadius: 20,
    marginRight: 10,
    marginBottom: 10,
  },
  pillSelected: {
    backgroundColor: '#000',
  },
  pillText: {
    color: '#333',
  },
  pillTextSelected: {
    color: '#fff',
    fontWeight: 'bold',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 30,
  },
  timeBox: {
    width: '30%',
    paddingVertical: 15,
    backgroundColor: '#eee',
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 10,
  },
  timeBoxSelected: {
    backgroundColor: '#000',
  },
  timeText: {
    color: '#333',
  },
  timeTextSelected: {
    color: '#fff',
    fontWeight: 'bold',
  },
  confirmButton: {
    backgroundColor: '#000',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 30,
  },
  confirmButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  }
});
