# AI Decision Helper

An intelligent decision-making assistant that learns from your life history and personal patterns to help you make better choices and explore "what if" scenarios.

## 🎯 Vision

Ever wondered "what if I had made a different choice years ago?" This app was born from that exact question. The creator wondered what life would be like if they had decided to have another baby 8 years ago when their wife asked. While we can't change the past, we can learn from it to make better future decisions.

**AI Decision Helper** helps you:
- **Learn from your past**: Analyze your life history to understand your decision-making patterns
- **Explore alternative realities**: Use AI to predict what would have happened if you made different choices
- **Make better future decisions**: Get personalized predictions based on YOUR unique patterns and preferences

## ✨ Features

### 1. **Personal Profile & Pattern Recognition**
- Create a detailed biography with your life history
- Add major life events and their impacts
- AI analyzes your patterns, values, and decision-making style
- The more information you provide, the more accurate the predictions

### 2. **What-If Scenario Explorer**
- Input a past decision and the choice you made
- Explore what would have happened if you chose differently
- Get detailed predictions based on your personal patterns
- See immediate, medium-term, and long-term impacts

### 3. **Future Decision Helper**
- Describe a decision you're currently facing
- Provide multiple options you're considering
- Get AI-powered predictions for each option
- Receive recommendations aligned with your values and patterns

### 4. **Continuous Learning**
- Update your profile as life changes
- Record actual decisions to improve future predictions
- Option to integrate with your own LLM that already knows you

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Anthropic API key ([Get one here](https://www.anthropic.com))

### Installation

1. **Clone the repository**
```bash
git clone <your-repo-url>
cd my-first-repo
```

2. **Install dependencies**
```bash
npm run install-all
```

3. **Set up environment variables**
```bash
cp .env.example .env
```

Edit `.env` and add your Anthropic API key:
```
ANTHROPIC_API_KEY=your_api_key_here
PORT=3001
```

4. **Start the application**

For development:
```bash
npm run dev
```

This will start both the backend server (port 3001) and frontend (port 3000).

5. **Open the app**
Navigate to `http://localhost:3000` in your browser.

For detailed setup instructions, see [SETUP_GUIDE.md](SETUP_GUIDE.md).

## 📖 How to Use

### Quick Start
1. **Create Your Profile** - Share your biography and life events
2. **Get AI Analysis** - Let AI understand your decision-making patterns
3. **Explore "What If"** - See what would have happened with different past choices
4. **Make Better Decisions** - Get AI guidance on current decisions

For comprehensive usage instructions, see [USAGE_GUIDE.md](USAGE_GUIDE.md).

## 🏗️ Architecture

### Backend (Node.js/Express)
- **API Routes**:
  - `/api/profile` - Profile management
  - `/api/decision` - Future decision predictions
  - `/api/whatif` - What-if scenario exploration
- **AI Service**: Integration with Claude API for pattern recognition
- **Storage**: JSON-based (easily upgradeable to database)

### Frontend (React)
- **ProfileSetup**: Multi-step profile creation
- **Dashboard**: Profile overview and AI analysis
- **WhatIfExplorer**: Past decision exploration
- **DecisionHelper**: Future decision assistance

## 🔐 Privacy & Data

- All data is stored locally in the `data/` folder
- Your biography and personal information never leaves your control
- AI analysis is performed via Anthropic's API with your consent
- Delete the `data/profiles.json` file to remove all data

## 🛠️ Tech Stack

- **Frontend**: React 18, React Router
- **Backend**: Node.js, Express
- **AI**: Anthropic Claude API (Sonnet 4.5)
- **Styling**: Custom CSS with modern gradients
- **Storage**: JSON (upgradeable to PostgreSQL/MongoDB)

## 📝 Example Use Cases

1. **Career Decisions**: "Should I take this job offer in another city?"
2. **Family Planning**: "Should we have another child?"
3. **Financial Choices**: "Should I buy a house or keep renting?"
4. **Education**: "Should I go back to school for a master's degree?"
5. **Relationships**: "Should I move in with my partner?"
6. **Retrospective Analysis**: "What if I had taken that job 5 years ago?"

## 🤝 Contributing

This is a personal project, but contributions are welcome! Feel free to:
- Report bugs
- Suggest new features
- Submit pull requests

## 📄 License

MIT License - feel free to use and modify for your own needs.

## 🙏 Acknowledgments

Built with Claude Code and powered by Anthropic's Claude AI.

---

**Remember**: The AI provides predictions based on patterns, but YOU make the final decision. Use this tool as a guide, not as absolute truth. Your life is yours to shape!