# Campus-Navigation-System
# 🧭 Agentic AI Campus Navigation System

An intelligent indoor campus navigation system that helps users navigate through a university building using **Agentic AI**, **Natural Language Processing (NLP)**, and the **A* Pathfinding Algorithm**. The system provides the shortest route, natural language directions, dynamic rerouting, and access control for restricted areas.

---

## 📌 Features

- 🗺️ Interactive indoor campus map
- 🤖 Agentic AI Architecture
- 💬 Natural Language Navigation Queries
- 📍 Shortest Path using A* Algorithm
- 🚧 Dynamic rerouting when areas are blocked
- 🔒 Restricted Area Access Control
- 🗣️ Human-readable navigation instructions
- 📏 Distance and estimated travel time
- 🎯 Click-to-navigate functionality
- 📱 Responsive modern UI

---

## 🏗️ System Architecture

```
                 User
                  │
                  ▼
        Navigation Controller
                  │
     ┌────────────┼────────────┐
     ▼            ▼            ▼
 NLP Agent   Pathfinding   Instruction
               Agent          Agent
                  │
                  ▼
             Policy Agent
                  │
                  ▼
          Interactive Floor Map
```

---

## 🤖 AI Agents

### NLP Agent
- Understands natural language queries
- Extracts source and destination
- Detects navigation intent

Example:
```
Take me from Entrance to Library
```

---

### Pathfinding Agent

- Implements the **A* Search Algorithm**
- Computes the shortest path
- Supports dynamic rerouting
- Calculates total distance

---

### Instruction Agent

Converts the computed path into easy-to-follow navigation instructions.

Example:

- Start from Main Entrance
- Walk straight for 25 meters
- Turn left
- Continue towards Library
- Destination reached

---

### Policy Agent

Manages

- Restricted locations
- Temporary blocked areas
- Alternative route suggestions
- Access permissions

---

## 🖥️ Technologies Used

### Frontend

- React 19
- TypeScript
- Vite
- Tailwind CSS

### Algorithms

- A* Search Algorithm
- Graph-based Navigation

### AI

- Agentic AI
- Natural Language Processing

### Development

- Node.js
- npm

---

## 📂 Project Structure

```
src/
│
├── agents/
│   ├── NLPAgent.ts
│   ├── PathfindingAgent.ts
│   ├── InstructionAgent.ts
│   ├── PolicyAgent.ts
│   └── NavigationController.ts
│
├── components/
│   ├── FloorMap.tsx
│   ├── NavigationPanel.tsx
│   ├── InstructionsPanel.tsx
│   ├── BlockedAreasPanel.tsx
│   └── SystemInfoPanel.tsx
│
├── data/
│   └── navigationGraph.ts
│
├── App.tsx
└── main.tsx
```

---

## 🚀 Installation

Clone the repository

```bash
git clone https://github.com/yourusername/agentic-ai-campus-navigation.git
```

Go into the project

```bash
cd agentic-ai-campus-navigation
```

Install dependencies

```bash
npm install
```

Run the application

```bash
npm run dev
```

Build for production

```bash
npm run build
```

---

## 📸 Screenshots

Add screenshots here.

Example

```
screenshots/
    home.png
    navigation.png
    instructions.png
```

---

## 🎯 Future Enhancements

- Multi-floor navigation
- Voice navigation
- QR code location detection
- Live crowd estimation
- Indoor GPS integration
- Mobile application
- Emergency evacuation routing

---

## 📈 Applications

- Universities
- Hospitals
- Shopping Malls
- Airports
- Corporate Offices
- Railway Stations

---

## 👩‍💻 Author

**Varsha Sree Gattu**

GitHub: https://github.com/varshasree01

LinkedIn: https://linkedin.com/in/varsha-sree-22a0572a7

---

## 📜 License

This project is licensed under the MIT License.

---

⭐ If you found this project useful, don't forget to Star this repository.
