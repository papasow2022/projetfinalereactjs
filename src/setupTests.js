import '@testing-library/jest-dom';

// Polyfill pour TextEncoder/TextDecoder dans l'environnement de test
const { TextEncoder, TextDecoder } = require('util');
global.TextEncoder = TextEncoder;
global.TextDecoder = TextDecoder;