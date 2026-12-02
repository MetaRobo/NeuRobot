# NeuRobot: Self-Discovery-Driven Policy Evolution for Robot Manipulation with a Fully Autonomous Practice Loop

## Overview

NeuRobot lets a robot decide what to practice and learn from its own attempts. Given a broad goal such as sorting objects, a vision-language model inspects the scene and proposes a task involving the objects it sees. The robot attempts the task, and the same model reviews the attempt to judge whether the robot completed the instruction.

## Highlights

- **Visual verification.** The verifier checks each attempt twice using frames from the beginning, middle, and end of the motion. If the two judgments disagree, the attempt is excluded from training.
- **Policy updates.** In simulation, verified outcomes provide rewards for reinforcement learning. On a physical robot, the policy learns from its own verified successes through supervised fine-tuning.

## Code Availability

The project code is not publicly available at this time.
