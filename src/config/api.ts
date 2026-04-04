import { Platform } from 'react-native';

/** Android emulator → host machine; iOS simulator → localhost */
export const API_BASE =
  Platform.select({
    android: 'http://10.0.2.2:4000/api',
    ios: 'http://127.0.0.1:4000/api',
    default: 'http://localhost:4000/api',
  }) ?? 'http://localhost:4000/api';
