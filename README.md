# Hands-on-PINN: Interactive Physics-Guided Learning Laboratory

An interactive, browser-based learning platform for exploring **Physics-Informed Neural Networks (PINNs)**, physics-guided loss functions, and scientific machine learning.

Developed as an educational resource for hands-on workshops, demonstrations, and self-paced learning.

## 1. Overview

Traditional machine learning models primarily minimize prediction errors, whereas physics-guided learning incorporates governing equations and physical constraints into the optimization process.

This laboratory allows participants to explore how data fidelity, physical consistency, and measurement uncertainty affect model predictions.

## 2. Interactive Features

- Interactive visualization of dynamical systems
- Adjustable data-loss and physics-loss weights
- Configurable measurement noise
- Browser-based model optimization
- Visualization of predicted and reference solutions
- Training-loss convergence plots
- Error metrics and CSV export

## 3. Mathematical Formulation

The initial demonstration considers a damped mass–spring system:

\[
m\frac{d^2x}{dt^2}+c\frac{dx}{dt}+kx=0,
\]

where \(m\), \(c\), and \(k\) represent mass, damping, and stiffness, respectively.

The training objective combines data fidelity and physics consistency:

\[
\mathcal{L}=\lambda_d\mathcal{L}_{data}+\lambda_p\mathcal{L}_{physics}.
\]

Users can adjust the loss weights to observe their influence on numerical predictions.

## 4. Technology

- HTML5 and CSS3
- JavaScript
- Browser-based numerical optimization
- GitHub Pages for hosting

The initial implementation uses a trainable radial-basis expansion with Adam optimization to demonstrate physics-guided learning principles.

## 5. Getting Started

1. Open the interactive laboratory:  
   https://sm-a-rt-lab.github.io/Hands-on-PINN/
2. Adjust the loss weights and measurement noise.
3. Run the optimization.
4. Compare reference and predicted solutions.
5. Examine convergence and prediction errors.

No local Python installation is required.

## 6. Planned Extensions

- PINNs with automatic differentiation
- Robust regression losses
- Uncertainty-aware physics-guided learning
- NAViLoss and NAViNet demonstrations
- DeepONet-based operator learning
- Additional dynamical systems and PDEs

## 7. Research Group

**SMART Lab — Scientific Machine Learning and Robotics Technology Laboratory**

GitHub: https://github.com/SM-a-RT-Lab

## 8. Disclaimer

This software is intended for educational and research demonstrations. The initial implementation is not a full neural-network PINN and should not be treated as a validated engineering simulation tool.
