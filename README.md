<img width="361" height="794" alt="Screenshot 2026-04-24 at 21 44 15" src="https://github.com/user-attachments/assets/87ebd3fc-bd77-4c36-af4a-6c8104e33335" />
<img width="379" height="800" alt="Screenshot 2026-04-24 at 21 43 16" src="https://github.com/user-attachments/assets/8a867e10-cc11-465f-9c42-4e81efea4013" />
# WhatsApp Clone – React Native Expo App

A fully functional WhatsApp clone built with React Native (Expo), featuring real-time messaging, group chats, image sharing, voice messages, and theme support (dark/light mode). Data is persisted locally using Zustand & AsyncStorage.

## 📱 Features

- **Individual & Group Chats** – Create 1-on-1 conversations or multi‑participant groups.
- **Text Messages** – Send and receive text with delivered/read status indicators.
- **Image Sharing** – Pick from gallery or take a photo with the camera.
- **Voice Messages** – Record and play audio messages (Expo AV).
- **Message Management** – Long-press to delete your own messages.
- **Chat List** – Search chats, view last message & timestamp, unread badge.
- **User Profile** – Edit your name, status, and avatar (persisted).
- **Dark / Light Theme** – Automatically follows system appearance.
- **Offline Support** – All data stored locally via Zustand persist middleware.

## 🛠️ Tech Stack

- **React Native** (Expo SDK 54)
- **TypeScript**
- **Navigation:** React Navigation (Stack + Bottom Tabs)
- **State Management:** Zustand (persisted to AsyncStorage)
- **UI:** FlashList (virtualized lists), custom components
- **Media:** Expo Camera, Expo Image Picker, Expo AV (audio)
- **Icons:** @expo/vector-icons (Ionicons)
- **Date formatting:** date-fns

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or later)
- Expo CLI (`npm install -g expo-cli`)
- iOS simulator / Android emulator, or physical device with Expo Go

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/whatsapp-clone.git
   cd whatsapp-clone
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

4. Scan the QR code with **Expo Go** (Android) or the Camera app (iOS).

### Build for production

Create a local production build:
```bash
expo prebuild --clean
expo run:android   # or run:ios
```

## 📁 Project Structure

```
src/
├── components/
│   ├── chat/            # MessageBubble, MessageInput, AudioPlayer
│   ├── chatlist/        # ChatListItem, UnreadBadge
│   └── shared/          # Avatar
├── navigation/          # MainNavigator, MainTabNavigator, types
├── screens/             # ChatList, Chat, Settings, Camera, etc.
├── stores/              # chatStore, userStore (Zustand)
├── types/               # chat, message, user interfaces
├── theme/               # colors, light/dark themes
└── utils/               # mockData, dateUtils
```

## 🧪 Testing Conversations

Since there is no backend, sending a message from the other participant is simulated using the **speech-bubble icon** in the chat header. Tap it to receive a dummy reply from the other person.

To test a full two‑sided conversation:
1. Open an individual chat (e.g., “Charlie Day”).
2. Send a message (appears on the right).
3. Tap the speech‑bubble icon in the top‑right → a reply from Charlie appears on the left.
4. Repeat to simulate a real exchange.

## 📸 Camera & Permissions

The camera requires explicit permissions. On iOS, add the following to `app.json`:

```json
"ios": {
  "infoPlist": {
    "NSCameraUsageDescription": "This app uses the camera to take photos for chats."
  }
}
```

On Android, permissions are requested automatically.

## 🐛 Known Issues & Limitations

- **No real backend** – messages are stored only locally; no sync across devices.
- **Voice messages** may take a few seconds to load on first playback.
- **Camera callback** requires the `onPictureTaken` parameter – ensure it’s passed from `MessageInput`.
- **Group admin features** are not implemented (e.g., add/remove members).

## 🤝 Contributing

Pull requests are welcome. For major changes, please open an issue first to discuss what you would like to change.

## 📄 License

This project is for educational purposes only. WhatsApp is a trademark of Meta. This clone is not affiliated with or endorsed by Meta.

---

**Happy messaging!** 💬
