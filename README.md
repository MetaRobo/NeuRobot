# NeuRobot: Self-Discovery-Driven Policy Evolution for Robot Manipulation with a Fully Autonomous Practice Loop

## Overview

NeuRobot lets a robot discover what to practice and evolve its manipulation policy through a **propose–act–verify–improve** cognitive loop. Given a vague goal such as sorting, the **proposer** looks at the scene and decides what to move and where it should go. After the robot acts, the **verifier** reviews the attempt and judges whether the robot carried out the task. That judgment guides the policy update for the next round of autonomous practice.

## Highlights

- **A general paradigm for policy evolution.** NeuRobot separates task proposal and verification from policy learning, allowing architectures such as OpenVLA and π₀ to share the same practice loop. Verified outcomes provide rewards for reinforcement learning in simulation, while verified successes supply training examples for supervised fine-tuning on a physical robot. Evaluations include open-ended instructions in simulation and out-of-distribution scenes on hardware.
- **Fully autonomous practice.** The robot generates its own practice instructions and training feedback, so practice can continue without additional human demonstrations, labels, or scene-specific reward rules.
- **Scene-grounded proposal and completion-aware verification.** The proposer ties each instruction to the objects at hand. For a placement task, the verifier checks both which object the robot moved and whether it reached the intended destination.

## Code Availability

The project code is not publicly available at this time.
