import React, { useContext } from 'react';
import { View, Text, Button } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AuthContext } from '../context/AuthContext';

const AppStack = createNativeStackNavigator();

import ClientHomeScreen from '../screens/ClientHomeScreen';
import BookingScreen from '../screens/BookingScreen';
import MyBookingsScreen from '../screens/MyBookingsScreen';


import BarberHomeScreen from '../screens/BarberHomeScreen';

export default function AppRoutes() {
  const { user } = useContext(AuthContext);

  return (
    <AppStack.Navigator>
      {user?.role === 'barber' ? (
        <AppStack.Screen name="BarberHome" component={BarberHomeScreen} options={{ title: 'Minha Agenda' }} />
      ) : (
        <>
          <AppStack.Screen name="ClientHome" component={ClientHomeScreen} options={{ title: 'Classe-A Barbearia' }} />
          <AppStack.Screen name="Booking" component={BookingScreen} options={{ title: 'Novo Agendamento' }} />
          <AppStack.Screen name="MyBookings" component={MyBookingsScreen} options={{ title: 'Meus Agendamentos' }} />
        </>
      )}
    </AppStack.Navigator>
  );
}
