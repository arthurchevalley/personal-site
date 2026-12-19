---
title: "Robotics & control"
summary: "Personal explorations in intelligent robotic systems, mobile robot control, simulation and reinforcement learning."
category: "Robotics"
year: 0004
featured: false
order: 4
cover: "/images/robotics_cover.png"
tags: ["Robotics", "Reinforcement learning", "Control"]
links: []
---

## Overview

Collection of experiments about robotics control, from simulation-based reinforcement learning real-life control.

## _Simulation_

### Bi-Pedal Navigation

Control of a bi-pedal robot, i.e. ATLAS, using a simple controller in PyBullet.
Quadruped Navigation

Multiple controller designs to control a spot-like robot. One controller uses CPG, one Virtual Model Control approach, one simple PID and one using reinforcement learning.

### Autonomous Racetrack following

Implementation of a controller to complete path following of a car. It is done using MATLAB, a LQR approach using an observer.

### Unicycle robot controller using Governor in dynamic environment

Development of a second order controller for a unicycle robot in a highly dynamical environment using power diagrams and governor approach. This allows to have smooth dynamics and optimize the motion resulting on faster goal reaching than classical control.

### Advanced Autonomous Quadcopter Control
Development of MPC controller to achieve path following of a quadcopter. There is one implementation in MATLAB and one in Python. Note that the python implementation is only for the basic controller.
## _Real-life Projects_

### Loomo Navigation

The main goal of this project was to make a Loomo robot capable of detecting and following a specific person. This was achieved using YoloR detector, DeepSORT algorithm as well as MediaPipe to detect a specific human pose. Before, conducting a robot race, the algorithm was developed to be launched on Google Colab using a laptop webcam.

### Autonomous Quadcopter Navigation

This program allows a quadcopter to take off from a 0.3x0.3x0.1 meters pad with a previously known location. It then goes through an unknown zone filled with obstacles that are avoided using IR sensors to reach the search area. In this search area, of known dimensions, a landing pad is randomly located and must be found. Then, after landing, the quadcopter takes off again an regain the original take-off pad.

### Thymio Navigation

This project is implementing three algorithm to navigate a Thymio robot in a semi-static environment. The first algorithm is detecting the robot, fixed obstacles and goal using a webcam providing global view. The second is the A* path planning algorithm to planned the best path possible. Finally, the robot navigation is controlled with the help of an extended kalman filterto allow temporary webcam occlusion and movable obstacles avoidance using IR sensors.

### E-Puck 2 Navigation

For this project the goal is to navigate an epuck 2 unicycle to a specific point. This point varying as it is defined by the source of emission of a 778 Hz sound. In addition, IR sensors are used to avoid obstacles on the vicinity of the robot while a TOF sensor is used to detect further obstacles and correct the trajectory. Note that there is no knowledge of the environment as the obstacles can have any shapes and positio