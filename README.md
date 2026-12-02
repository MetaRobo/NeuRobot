# NeuRobot: Self-Discovery-Driven Policy Evolution for Robot Manipulation with a Fully Autonomous Practice Loop

## Overview

NeuRobot lets a robot discover what to practice and evolve its manipulation policy through a **propose–act–verify–improve** cognitive loop. Given a vague goal such as sorting, the **proposer** looks at the scene and decides what to move and where it should go. After the robot acts, the **verifier** reviews the attempt and judges whether the robot carried out the task. That judgment guides the policy update for the next round of autonomous practice.

## Highlights

- **Self-discovery-driven policy evolution.** Given a vague goal, the proposer identifies feasible manipulation tasks in the current scene. The robot practices these tasks and uses that experience to evolve its manipulation policy.
- **Fully autonomous practice.** The robot generates its own practice tasks and training feedback, so it can continue practicing without additional human demonstrations, labels, or scene-specific reward rules.
- **A general paradigm for robot policy self-improvement.** NeuRobot separates task proposal and verification from policy learning. The same loop supports diverse policy architectures (e.g., OpenVLA, OpenVLA-OFT, π₀, and π₀.₅) and learning strategies, including reinforcement learning and supervised fine-tuning. We use it in ManiSkill and RoboTwin simulations and on a physical robot. Evaluations span open-ended instructions and out-of-distribution scenes.

## Code Availability

The project code is not publicly available at this time.
