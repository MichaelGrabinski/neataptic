// Simple XOR backprop example using the local source build
const { architect } = require('../src/neataptic');

const trainingSet = [
  { input: [0, 0], output: [0] },
  { input: [0, 1], output: [1] },
  { input: [1, 0], output: [1] },
  { input: [1, 1], output: [0] }
];

const network = new architect.Perceptron(2, 4, 1);
const result = network.train(trainingSet, {
  iterations: 5000,
  error: 0.01,
  rate: 0.3,
  shuffle: true
});

console.log('training error:', result.error.toFixed(4));
console.log('1 xor 0 =>', network.activate([1, 0])[0].toFixed(4));
console.log('1 xor 1 =>', network.activate([1, 1])[0].toFixed(4));
