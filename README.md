<img src="https://cdn-images-1.medium.com/max/800/1*THG2__H9YHxYIt2sulzlTw.png" width="100%"/>

### Neataptic ([unmaintained](https://github.com/wagenaartje/neataptic/issues/112))

<a href="https://www.npmjs.com/package/neataptic"><img src="https://img.shields.io/npm/v/neataptic.svg?style=flat-square"></a>
<a href="https://www.npmjs.com/package/neataptic"><img src="https://img.shields.io/npm/dm/neataptic.svg?style=flat-square"></a>
<a href="https://github.com/wagenaartje/neataptic/actions/workflows/ci.yml"><img src="https://github.com/wagenaartje/neataptic/actions/workflows/ci.yml/badge.svg"></a>
<a href="https://travis-ci.org/wagenaartje/neataptic"><img src="https://img.shields.io/travis/wagenaartje/neataptic/master.svg?style=flat-square"></a> [![Slack](https://slack.bri.im/badge.svg)](https://slack.bri.im)

> Status: this project is marked unmaintained. The library remains usable as-is; please rely on the examples and tests to validate changes locally.

<hr>

Neataptic offers flexible neural networks; neurons and synapses can be removed with a single line of code. No fixed architecture is required for neural networks to function at all. This flexibility allows networks to be shaped for your dataset through neuro-evolution, which is done using multiple threads.

## Install
- npm: `npm install neataptic`
- Browser CDN (jsDelivr):
  ```html
  <script src="https://cdn.jsdelivr.net/npm/neataptic@1.4.7/dist/neataptic.min.js"></script>
  <script>
    const { architect } = neataptic;
  </script>
  ```
- Raw dist bundle: see `dist/` after running `npm run build:dist`.

## Quick start (Node)
Backpropagation (XOR):
```js
const { architect } = require('neataptic');

const trainingSet = [
  { input: [0,0], output: [0] },
  { input: [0,1], output: [1] },
  { input: [1,0], output: [1] },
  { input: [1,1], output: [0] }
];

const network = new architect.Perceptron(2, 4, 1);
network.train(trainingSet, { error: 0.01 });

console.log(network.activate([1,1])); // ~0.98
```

Neuro-evolution (XOR):
```js
const { Network } = require('neataptic');

const trainingSet = [
  { input: [0,0], output: [0] },
  { input: [0,1], output: [1] },
  { input: [1,0], output: [1] },
  { input: [1,1], output: [0] }
];

(async () => {
  const network = new Network(2,1);
  const stats = await network.evolve(trainingSet, {
    equal: true,
    error: 0.03
  });

  console.log('generations', stats.generations);
  console.log('1 xor 0 =>', network.activate([1,0])[0]);
})();
```

## Built-in networks
Use any of the <b>6</b> built-in networks with customisable sizes to create a network:

```javascript
var myNetwork = new architect.LSTM(1, 10, 5, 1);
```

Or build your <b>own</b> network with pre-built layers:

```javascript
var input = new Layer.Dense(2);
var hidden1 = new Layer.LSTM(5);
var hidden2 = new Layer.GRU(3);
var output = new Layer.Dense(1);

input.connect(hidden1);
hidden1.connect(hidden2);
hidden2.connect(output);

var myNetwork = architect.Construct([input, hidden1, hidden2, output]);
```

You can even built your network neuron-by-neuron using <b>nodes</b> and <b>groups</b>!

## Examples
- Ready-to-run Node samples: `examples/xor-backprop.js`, `examples/xor-evolve.js`
- Visual graphs: see the `graph/` folder.
- Articles and playground: [docs](https://wagenaartje.github.io/neataptic/docs/) · [playground](https://wagenaartje.github.io/neataptic/articles/playground/)

<details>
<summary><a href="https://wagenaartje.github.io/neataptic/articles/neuroevolution/">Neuroevolution examples</a> (supervised)</summary>
</details>
<details>
<summary><a href="http://stackoverflow.com/questions/43574799/dead-simple-example-of-synaptic-js-lstm-rnn-algorithm/43734612#43734612">LSTM timeseries</a> (supervised)</summary>
</details>
<details>
<summary><a href="https://wagenaartje.github.io/neataptic/articles/classifycolors">Color classification</a> (supervised)</summary>
</details>
<details>
<summary><a href="https://wagenaartje.github.io/neataptic/articles/agario/">Agar.io-AI</a> (unsupervised)</summary>
</details>
<details>
<summary><a href="https://wagenaartje.github.io/neataptic/articles/targetseeking/">Target seeking AI</a> (unsupervised)</summary>
</details>
<details>
  <summary><a href="https://github.com/zonetti/snake-neural-network/">Snake game AI</a> (unsupervised)</summary>
</details>
<details>
<summary><a href="https://wagenaartje.github.io/neataptic/articles/playground/">Playground</a></summary>
</details>
&zwnj;

## Development
- Node.js 14+ recommended (library targets >= 7.6 but tooling is old).
- Install deps: `npm install`
- Run tests: `npm test` (or `npm run test:dist` after building dist)
- Build dist: `npm run build:dist`
- Build docs: `npm run build:docs`

## Further notices
Parts of [Synaptic](https://github.com/cazala/synaptic) where used to develop
Neataptic.

The neuro-evolution algorithm used is the [Instinct](https://medium.com/@ThomasWagenaar/neuro-evolution-on-steroids-82bd14ddc2f6) algorithm. 

<hr>

You made it all the way down! If you appreciate this repo and want to support the development of it, please consider donating :thumbsup:
[![Donate](https://img.shields.io/badge/Donate-PayPal-green.svg)](https://www.paypal.com/cgi-bin/webscr?cmd=_s-xclick&hosted_button_id=CXS3G8NHBYEZE)
