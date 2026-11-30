# Module 0 — How Do Machines Learn?

A mobile-friendly 2-hour introduction to AI, ML, optimization, and artificial neural networks for undergraduate mathematics students. No PINNs are taught in this module.

## Deploy
Upload the entire `module0/` folder into your existing Hands-on-PINN repository. The homepage will be at `https://sm-a-rt-lab.github.io/Hands-on-PINN/module0/`. Keep all files in the same relative paths. Embed this URL in Google Sites using **Insert → Embed → By URL**, or link to it directly.

## Pages
- `index.html` — lesson directory
- `01-ai.html` — AI / ML / DL basics
- `02-function.html` — fit a line with sliders
- `03-gradient.html` — gradient descent steps
- `04-neuron.html` — weighted sum and sigmoid neuron
- `05-xor.html` — actual tiny neural network trained on XOR
- `06-overfit.html` — polynomial fit, train/test errors
- `07-resources.html` — external educational tools
- `08-quiz.html` — 12 mobile-friendly multiple-choice questions

## Debugging
Each lesson has its own HTML and JavaScript file. Shared CSS and canvas helpers are in `assets/style.css` and `assets/common.js`. Changes to one lesson's JavaScript do not require editing any other lesson.

## Student results and privacy
The mobile quiz scores answers on-device. It **does not collect, send, or centrally save student responses**. The Copy Score button can be used to share a summary manually. For verified class submissions, use a separate Google Form.

## Built-in vs third-party demonstrations
The line, gradient, neuron, XOR, and polynomial experiments run in the browser without server-side computing. The XOR demo trains a 2-4-1 ANN using batch gradient descent and backpropagation. External tools are linked in a dedicated page because third-party sites may not allow embedding.
