# void-crossy

A 3D "Crossy Road" clone built with **Three.js**, **Vite**, and **TypeScript**. Navigate through forests and dodge traffic to achieve the highest score!

## 🎮 Features

- **Procedural Map Generation**: Forests and roads are generated dynamically as you progress.
- **Traffic Mechanics**: Various vehicles (cars, trucks) with different speeds and directions.
- **Physics & Collision**: Real-time hit detection between the player and vehicles.
- **3D Graphics**: Low-poly voxel-style aesthetics with dynamic lighting and shadows.
- **Score System**: Tracks your progress as you move forward.
- **Responsive Controls**: Optimized for keyboard input.

## 🚀 Getting Started

### Prerequisites

You'll need [Bun](https://bun.sh/) installed on your machine.

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/shubhamg/void-crossy.git
   cd void-crossy
   ```

2. Install dependencies:
   ```bash
   bun install
   ```

### Development

Run the development server:
```bash
bun dev
```
The application will be available at `http://localhost:5173`.

### Build

To create a production build:
```bash
bun run build
```

## 📂 Project Structure

- `src/components/`: Three.js scene components (Player, Map, Cars, Trucks, Trees, etc.).
- `src/lib/`: Core game logic, animation controllers, and input handling.
- `src/utils/`: Helper functions for procedural generation and collision detection.
- `public/`: Static assets.

## 🛠️ Tech Stack

- [Three.js](https://threejs.org/) - 3D Engine
- [Vite](https://vitejs.dev/) - Frontend Build Tool
- [TypeScript](https://www.typescriptlang.org/) - Type Safety
- [Bun](https://bun.sh/) - Package Manager & Runtime

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
