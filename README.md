# NeuRobot: Self-Discovery-Driven Policy Evolution for Robot Manipulation with a Fully Autonomous Practice Loop

## Overview

NeuRobot lets a robot discover what to practice and evolve its manipulation policy through a **propose–act–verify–improve** cognitive loop. Given a vague goal such as “sort these objects,” the **proposer** looks at the scene and decides what to move and where it should go. After the robot acts, the **verifier** reviews the attempt and judges whether the robot carried out the instruction. That judgment guides the policy update for the next round of practice.

## Highlights

- **Self-discovery-driven policy evolution.** Experience from self-discovered tasks updates the manipulation policy directly. The framework supports different policy architectures and both reinforcement learning and supervised fine-tuning.
- **Fully autonomous practice.** The robot generates its own practice instructions and training feedback, so practice can continue without additional human demonstrations, labels, or scene-specific reward rules.
- **Scene-grounded proposal and completion-aware verification.** The proposer ties each instruction to the objects at hand. For a placement task, the verifier checks both which object the robot moved and whether it reached the intended destination.

## Code Availability

The project code is not publicly available at this time.
