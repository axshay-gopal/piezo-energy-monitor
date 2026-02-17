# ⚡ Piezo Energy Monitoring System

A real-time web-based monitoring dashboard for a Piezoelectric Energy Harvesting System.

This project implements the software monitoring layer for a piezoelectric energy harvester. It visualizes voltage, current, power, and energy generation in real time using a Node.js backend and a modern web dashboard.

---

## 🚀 Project Overview

Mechanical vibrations from industrial environments (e.g., construction sites) can be converted into electrical energy using piezoelectric materials.

To make the system practical and scalable, real-time monitoring is required.

This project focuses on building:

- A backend API for energy data handling
- A live web dashboard for visualization
- A scalable architecture for future hardware integration

Currently, sensor values are simulated for testing and UI validation. The backend is designed to accept real-time data from a microcontroller (ESP32/Arduino) in the next phase.

---

## 🏗 System Architecture

Mechanical Vibration  
        ↓  
Piezoelectric Harvester  
        ↓  
Rectifier + Energy Storage  
        ↓  
Microcontroller (Future Integration)  
        ↓  
Node.js Backend API  
        ↓  
Real-Time Monitoring Dashboard  

---

## 📊 Features

- ⚡ Real-time Output Voltage Monitoring  
- 🔌 Current Measurement  
- 🧮 Automatic Power Calculation (P = V × I)  
- 🔋 Energy Accumulation Tracking (mWh)  
- 📈 Live Voltage Waveform Graph  
- 📊 Vibration Level Classification  
- 🟢 System Status Indicator (Charging / Idle)  
- 🎨 Modern Glassmorphism UI  

---

## 🛠 Tech Stack

- Node.js
- Express.js
- Chart.js
- HTML5
- CSS3
- JavaScript

---

## ▶️ How To Run Locally

1. Clone the repository:

```bash
git clone https://github.com/yourusername/piezo-energy-monitor.git
