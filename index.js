import 'react-native-url-polyfill/auto';

// Fix environment differences: ensure global.location.protocol exists and is writable
if (typeof global.location === 'undefined') {
  global.location = {};
}
try {
  Object.defineProperty(global.location, 'protocol', {
    value: 'https:',
    configurable: true,
    writable: true,
  });
} catch (e) {
  // ignore if cannot define
}

import { registerRootComponent } from 'expo';
import App from './App';

registerRootComponent(App);
