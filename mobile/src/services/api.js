import axios from 'axios';

// IMPORTANT: Se você for rodar no Android Emulator, mude localhost para 10.0.2.2
// Se for testar no seu celular físico com Expo Go, mude localhost para o IP local da sua máquina.
const api = axios.create({
  baseURL: 'http://localhost:3000/api',
});

export default api;
