# Hands-on-PINN: Interactive Physics-Guided Learning Laboratory

An interactive, browser-based educational platform for understanding **Physics-Informed Neural Networks (PINNs)**, physics-guided loss functions, and scientific machine learning (SciML).

The platform provides hands-on numerical experiments to explore how physical constraints, data fidelity, and training hyperparameters influence model predictions.

🌐 **[Launch Interactive Laboratory](https://sm-a-rt-lab.github.io/Hands-on-PINN/)**

## 1. Overview

Conventional machine learning models primarily minimize prediction errors without explicitly enforcing the governing physical laws. Physics-guided learning incorporates differential equations and physical constraints into the optimization objective.

This laboratory allows participants to investigate the influence of data loss, physics loss, measurement noise, and optimization settings on the numerical approximation of dynamical systems.

## 2. Interactive Features

- Interactive simulation of a damped mass–spring system.
- Adjustable data-loss and physics-loss weights.
- Configurable measurement noise.
- User-defined training iterations and learning rate.
- Browser-based model optimization using Adam.
- Visualization of predicted and reference solutions.
- Training-loss convergence plots.
- Prediction-error metrics.
- Export of experimental results in CSV format.
- No installation or GPU required.

## 3. Mathematical Formulation

The first laboratory considers a damped mass–spring system governed by

\[
m\frac{d^2x}{dt^2}+c\frac{dx}{dt}+kx=0,
\]

where:

- \(m\) denotes the mass,
- \(c\) denotes the damping coefficient,
- \(k\) denotes the stiffness coefficient,
- \(x(t)\) represents displacement.

The combined physics-guided objective is

\[
\mathcal{L}_{total}
=
\lambda_d\mathcal{L}_{data}
+
\lambda_p\mathcal{L}_{physics},
\]

where \(\lambda_d\) and \(\lambda_p\) control the contributions of data fidelity and physical consistency, respectively.

The physics residual is defined as

\[
r(t)=m\hat{x}''(t)+c\hat{x}'(t)+k\hat{x}(t).
\]

Minimizing the residual encourages the learned approximation to satisfy the governing differential equation.

## 4. Training Configuration

The laboratory provides editable training hyperparameters.

| Hyperparameter | Default |
|---|---|
| Training iterations | 1,100 |
| Learning rate | 0.025 |
| Optimizer | Adam |
| Optimization model | Radial-basis expansion |

Participants can modify these settings to investigate their effects on convergence, prediction accuracy, and numerical stability.

**Note:** The current implementation uses a trainable radial-basis expansion rather than a conventional multilayer neural-network PINN. It demonstrates the principles of physics-guided optimization.

## 5. How to Use

1. Open the [interactive laboratory](https://sm-a-rt-lab.github.io/Hands-on-PINN/).
2. Configure the data-loss and physics-loss weights.
3. Adjust the measurement noise.
4. Specify the number of training iterations and learning rate.
5. Start model training.
6. Observe the predicted solution and convergence curves.
7. Compare results under different configurations.
8. Export experimental results for further analysis.

## 6. Suggested Hands-on Experiments

**Experiment 1: Data-only learning**

Set the physics-loss weight to zero and investigate the effect of measurement noise on predictions.

**Experiment 2: Physics-guided learning**

Increase the physics-loss weight and compare the resulting predictions with the data-only model.

**Experiment 3: Training iterations**

Compare results using 500, 1,100, 3,000, and 5,000 optimization iterations.

**Experiment 4: Learning-rate sensitivity**

Investigate how different learning rates affect convergence and numerical stability.

**Experiment 5: Noisy observations**

Increase measurement noise and examine the influence of physical constraints on prediction accuracy.

## 7. Technology Stack

- HTML5
- CSS3
- JavaScript
- Adam optimization
- Browser-based numerical computation
- GitHub Pages

The application runs directly in modern web browsers without requiring a Python installation.

## 8. Future Extensions

Future laboratory modules may include:

- Neural-network-based PINNs
- Robust and uncertainty-aware loss functions
- NAViLoss and NAViNet
- Deep Operator Networks (DeepONet)
- Physics-informed PDE solvers
- Structural vibration problems
- Underwater navigation and sensor modeling

## 9. Developed By

**SMART Lab — Scientific Machine Learning and Robotics Technology Laboratory**

GitHub Organization: [SM-a-RT-Lab](https://github.com/SM-a-RT-Lab)

## 10. License

No open-source license has been specified yet. Usage, modification, and redistribution permissions should be clarified through a repository license.

## 11. Disclaimer

This laboratory is designed for educational and research demonstrations. The current implementation illustrates physics-guided optimization using a trainable radial-basis representation and should not be interpreted as a complete neural-network PINN framework or a validated engineering simulation tool.
