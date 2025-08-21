# 🎵 Mood-Based Music Recommendation System

A sophisticated music recommendation system that suggests Spotify tracks based on your emotional state, combining the power of Large Language Models (LLM) with personalized user preferences.

## 🌟 Features

- Natural language mood input processing
- Personalized music profile support
- LLM-powered genre analysis
- Spotify integration for real-time recommendations
- Turkish language support
- Cultural context awareness
- Trend-based recommendations
- Local storage for user preferences

## 🛠️ Tech Stack

- **Frontend:** Next.js 14, TailwindCSS, TypeScript
- **Backend:** Next.js API Routes
- **AI/ML:** Large Language Model (Gemini/OpenAI GPT)
- **Music API:** Spotify Web API
- **State Management:** React Context + localStorage
- **Styling:** TailwindCSS + HeadlessUI

## 🚀 Getting Started

### Prerequisites

- Node.js 18.0.0 or higher
- Spotify Developer Account
- OpenAI API Key or Google Gemini API Key

### Installation

1. Clone the repository:

```bash
git clone https://github.com/yourusername/mood-music.git
cd mood-music
```

2. Install dependencies:

```bash
npm install
```

3. Set up environment variables:

```bash
cp .env.example .env.local
```

Fill in your `.env.local` with:

```env
SPOTIFY_CLIENT_ID=your_spotify_client_id
SPOTIFY_CLIENT_SECRET=your_spotify_client_secret
OPENAI_API_KEY=your_openai_api_key
```

4. Start the development server:

```bash
npm run dev
```

Visit `http://localhost:3000` to see the application.

## 📝 Usage

1. Enter your current mood in natural language
2. (Optional) Create and save your personalized music profile
3. Get AI-powered genre recommendations
4. Explore recommended Spotify tracks

## 🌍 Türkçe Açıklama

Bu proje, kullanıcıların duygusal durumlarına göre Spotify üzerinden müzik önerileri sunan akıllı bir sistemdir. Büyük Dil Modelleri (LLM) kullanarak, kullanıcının anlık ruh halini ve müzik tercihlerini analiz eder ve kişiselleştirilmiş öneriler sunar.

### Özellikler

- Doğal dil ile duygu durumu girişi
- Kişiselleştirilmiş müzik profili
- Yapay zeka destekli tür analizi
- Spotify entegrasyonu
- Türkçe dil desteği
- Kültürel bağlam farkındalığı
- Trend bazlı öneriler
- Kullanıcı tercihlerini yerel depolama

### Kullanım

1. Mevcut ruh halinizi doğal bir dille girin
2. (İsteğe bağlı) Kişisel müzik profilinizi oluşturun
3. Yapay zeka destekli tür önerilerini alın
4. Önerilen Spotify parçalarını keşfedin

## 📦 Project Structure

```
mood-music/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── analyze/
│   │   │       └── route.ts
│   │   ├── page.tsx
│   │   └── globals.css
│   ├── components/
│   │   ├── MoodInput.tsx
│   │   ├── PersonalizeModal.tsx
│   │   ├── RecommendationList.tsx
│   │   └── SpotifyPlayer.tsx
│   ├── lib/
│   │   ├── spotify.ts
│   │   ├── llm.ts
│   │   └── enhanced-analyzer.ts
│   └── types/
│       └── index.ts
├── public/
├── package.json
└── README.md
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Spotify Web API
- OpenAI/Google for LLM capabilities
- Next.js team for the amazing framework
- All contributors and users of this project
