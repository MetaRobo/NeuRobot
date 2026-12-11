<p align="center"><img src="./neurobot-logo.webp" width="135" alt="NeuRobot logo"></p>

<h1 align="center">NeuRobot: Self-Discovery-Driven Policy Evolution for Robot Manipulation with a Fully Autonomous Practice Loop</h1>

<p align="center">
  Huaiyuan Xu<sup>1,♢</sup>, Junliang Chen<sup>1,♢,✉︎</sup>, Yixiong Jing<sup>2</sup>, Hao LU<sup>4</sup>, Sixu Lin<sup>5</sup>,<br>
  Xuebin Sun<sup>6</sup>, Yi Wang<sup>1</sup>, Brian Sheil<sup>2,3</sup>, Guangming Wang<sup>2,3</sup>, Lap-Pui Chau<sup>1,✉︎</sup>
</p>

<p align="center">
  <sup>1</sup> <a href="https://www.polyu.edu.hk/">Hong Kong Polytechnic University</a> &nbsp;·&nbsp; <sup>2</sup> <a href="https://www.cam.ac.uk/">University of Cambridge</a><br>
  <sup>3</sup> <a href="https://www.universityofgalway.ie/">University of Galway</a> &nbsp;·&nbsp; <sup>4</sup> <a href="https://hkust.edu.hk/">The Hong Kong University of Science and Technology</a><br>
  <sup>5</sup> <a href="https://www.cuhk.edu.cn/en">The Chinese University of Hong Kong Shenzhen</a> &nbsp;·&nbsp; <sup>6</sup> <a href="https://www.tju.edu.cn/">Tianjin University</a>
</p>

<p align="center"><sup>♢</sup> Equal contribution, <sup>✉︎</sup> Corresponding authors</p>

<p align="center">
  <a href="https://metarobo.github.io/NeuRobot/"><img src="https://img.shields.io/badge/NeuRobot-Project_Page-yellow" alt="NeuRobot project page"></a>
  <a href="https://arxiv.org/pdf/2612.10197v1"><img src="https://img.shields.io/badge/arXiv-2612.10197v1-b31b1b" alt="arXiv 2612.10197v1"></a>
  <a href="https://github.com/MetaRobo/NeuRobot/blob/main/LICENSE"><img src="https://img.shields.io/badge/License-MIT-green" alt="MIT License"></a>
</p>

## Overview

NeuRobot lets a robot discover what to practice and evolve its manipulation policy through a **propose–act–verify–improve** cognitive loop. Given a vague goal such as sorting, the **proposer** looks at the scene and decides what to move and where it should go. After the robot acts, the **verifier** reviews the attempt and judges whether the robot carried out the task. That judgment guides the policy update for the next round of autonomous practice.

## Highlights

- **Self-discovery-driven policy evolution.** Given a vague goal, the proposer identifies feasible manipulation tasks in the current scene. The robot practices these tasks and uses that experience to evolve its manipulation policy.
- **Fully autonomous practice.** The robot generates its own practice tasks and training feedback, so it can continue practicing without additional human demonstrations, labels, or scene-specific reward rules.
- **A general paradigm for robot policy self-improvement.** NeuRobot separates task proposal and verification from policy learning. The same loop supports diverse policy architectures (e.g., OpenVLA, OpenVLA-OFT, π₀, and π₀.₅) and learning strategies, including reinforcement learning and supervised fine-tuning. We use it in ManiSkill and RoboTwin simulations and on a physical robot. Evaluations span open-ended instructions and out-of-distribution scenes.

## Code Availability

The project code is not publicly available at this time.

## BibTeX

```bibtex
@misc{xu2026neurobotselfdiscoverydrivenpolicyevolution,
      title={NeuRobot: Self-Discovery-Driven Policy Evolution for Robot Manipulation with a Fully Autonomous Practice Loop},
      author={Huaiyuan Xu and Junliang Chen and Yixiong Jing and Hao Lu and Sixu Lin and Xuebin Sun and Yi Wang and Brian Sheil and Guangming Wang and Lap-Pui Chau},
      year={2026},
      eprint={2612.10197},
      archivePrefix={arXiv},
      primaryClass={cs.RO},
      url={https://arxiv.org/abs/2612.10197},
}
```
