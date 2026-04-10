# LazyFlow: Metabolic Productivity System

LazyFlow is a high-performance productivity application designed to align task management with human biological rhythms. By leveraging the concept of **Metabolic Rhythm Productivity**, the system optimizes daily output by matching task complexity with the user's fluctuating energy levels.

## 🧠 Core Philosophy

Traditional productivity tools assume a constant state of focus. LazyFlow acknowledges the reality of cognitive fatigue and metabolic dips. The application utilizes a proprietary **Lazy Score** algorithm to recommend the "Path of Least Resistance"—ensuring that high-effort tasks are tackled during peak energy windows, while low-energy periods are reserved for manageable "micro-wins."

## 🚀 Key Features

- **Dynamic Energy Profiling**: Interactive 24-hour metabolic cycle visualization and customization.
- **Intelligent Recommendation Engine**: Real-time task prioritization based on current energy state, task difficulty, and urgency.
- **Cognitive Load Reduction**: Automated task decomposition into sub-5-minute actionable items.
- **Strategic "Lazy" Insights**: Context-aware strategies to minimize friction and executive dysfunction.
- **Privacy-First Architecture**: Zero-server dependency; all user data is persisted locally via encrypted browser storage.
- **Immersive UX**: A minimalist, motion-rich interface designed to reduce visual noise and promote focus.

## 🛠 Technical Stack

- **Frontend**: React 19, TypeScript, Vite
- **Styling**: Tailwind CSS (Utility-first architecture)
- **Animation**: Motion (Physics-based transitions)
- **Intelligence**: Google Gemini 1.5 Flash Integration
- **Data Visualization**: Recharts (SVG-based responsive charting)
- **Icons**: Lucide React

## 💻 Local Development

### Prerequisites

- **Node.js**: v18.0.0 or higher
- **Package Manager**: npm or yarn

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/your-username/lazyflow.git
   cd lazyflow
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure Environment**:
   Create a `.env` file in the root directory and provide your API credentials:
   ```env
   GEMINI_API_KEY=your_api_key_here
   ```
   *(Obtain a key via the Google AI Studio console)*

4. **Launch Development Server**:
   ```bash
   npm run dev
   ```
   The application will be accessible at `http://localhost:3000`.

## 📐 System Architecture

### The Lazy Score Algorithm
The recommendation engine calculates a priority score ($S$) for each task using the following heuristic:
$$S = E_{mismatch} + D_{penalty} - U_{bonus}$$
Where:
- $E_{mismatch}$: The delta between current metabolic state and task requirement.
- $D_{penalty}$: Scaled difficulty coefficient.
- $U_{bonus}$: Urgency multiplier for tasks approaching deadlines.

### Data Persistence
LazyFlow implements a **Local-First** strategy. State is managed via custom React hooks and synchronized with `localStorage` to ensure persistence across sessions without the need for external database overhead or latency.

## 📡 Deployment

This project is optimized for deployment on **Vercel**, **Netlify**, or any static site hosting provider.

1. Connect your repository to the hosting provider.
2. Set the `GEMINI_API_KEY` as a production environment variable.
3. The build command is `npm run build` and the output directory is `dist`.

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---
*Designed for those who want to achieve more by doing exactly what is necessary.*
