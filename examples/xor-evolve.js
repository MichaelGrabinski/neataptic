// Neuro-evolution XOR example
const { Network } = require('../src/neataptic');

const trainingSet = [
  { input: [0, 0], output: [0] },
  { input: [0, 1], output: [1] },
  { input: [1, 0], output: [1] },
  { input: [1, 1], output: [0] }
];

async function main() {
  const network = new Network(2, 1);

  const stats = await network.evolve(trainingSet, {
    equal: true,
    error: 0.03,
    log: 100,
    iterations: 10000
  });

  console.log('generations:', stats.generations);
  console.log('fittest score:', stats.fitness);
  console.log('1 xor 0 =>', network.activate([1, 0])[0].toFixed(4));
  console.log('1 xor 1 =>', network.activate([1, 1])[0].toFixed(4));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
