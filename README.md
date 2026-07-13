# Welcome to your Expo app 👋

This is an [Expo](https://expo.dev) project created with [`create-expo-app`](https://www.npmjs.com/package/create-expo-app).

## Get started

1. Install dependencies

   ```bash
   npm install
   ```

2. Start the app

   ```bash
   npx expo start
   ```

In the output, you'll find options to open the app in a

- [development build](https://docs.expo.dev/develop/development-builds/introduction/)
- [Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/)
- [iOS simulator](https://docs.expo.dev/workflow/ios-simulator/)
- [Expo Go](https://expo.dev/go), a limited sandbox for trying out app development with Expo

You can start developing by editing the files inside the **app** directory. This project uses [file-based routing](https://docs.expo.dev/router/introduction).

## Get a fresh project

When you're ready, run:

```bash
npm run reset-project
```

This command will move the starter code to the **app-example** directory and create a blank **app** directory where you can start developing.

## Learn more

To learn more about developing your project with Expo, look at the following resources:

- [Expo documentation](https://docs.expo.dev/): Learn fundamentals, or go into advanced topics with our [guides](https://docs.expo.dev/guides).
- [Learn Expo tutorial](https://docs.expo.dev/tutorial/introduction/): Follow a step-by-step tutorial where you'll create a project that runs on Android, iOS, and the web.

## Join the community

Join our community of developers creating universal apps.

- [Expo on GitHub](https://github.com/expo/expo): View our open source platform and contribute.
- [Discord community](https://chat.expo.dev): Chat with Expo users and ask questions.

# カメラ文字認識 辞書検索アプリ (仮称) 👋

スマートフォンのカメラで撮影した画像から文字を認識（OCR）し、ユーザーが選んだ単語や文章を各種API（Wikipedia / Yahoo / Geminiなど）を介して一瞬で検索・保存できるExpo/React Nativeアプリです。

手ブレや小さな文字でも正確に調べられるよう、撮影後にテキストを範囲選択できる機能を搭載しています。

## ✨ 主な機能

- **高精度なカメラ文字認識（OCR）**: Google Cloud Vision API を利用し、縦書き・横書きを問わず文字を抽出します。
- **文字の範囲選択機能**: 撮影後、認識された全文章から調べたい単語だけを長押しで自由に変更・選択できます。
- **スマートなローディング表示**: 文字認識中は独自のインジケーターが表示され、ユーザーのストレスを軽減します。
- **多様な検索エンジン連動**: モード切り替えにより、Wikipedia、Yahoo、Gemini（AI）など最適な検索に繋げます。
- **フォントサイズ連動**: アプリ内の設定変更に合わせて、文字選択画面のテキストサイズも自動で変化します。
- **完全ローディング（オフライン保存）**: 履歴データは端末内の `AsyncStorage` に保存されるため、オフラインでも過去のメモを快適に閲覧できます。

## 🚀 動作方法（環境構築）

他の開発者がこのプロジェクトを手元で動かすための手順です。

### 1. 前提条件
手元のパソコンに **Node.js** がインストールされている必要があります。

### 2. リポジトリのクローン
```bash
git clone [https://github.com/ユーザー名/リポジトリ名.git](https://github.com/ユーザー名/リポジトリ名.git)
cd リポジトリ名

3. ライブラリのインストール
Bash
npm install

4. 環境変数の設定
プロジェクトのルートディレクトリ（package.jsonと同じ階層）に .env ファイルを作成し、各自で取得したAPIキーを設定してください。

# .env の記述例
EXPO_PUBLIC_GOOGLE_VISION_API_KEY=your_api_key_here
EXPO_PUBLIC_GEMINI_API_KEY=your_api_key_here
EXPO_PUBLIC_YAHOO_CLIENT_ID=your_api_key_here

5. アプリの起動

Bash
npx expo start
ターミナルに表示されるQRコードを、スマートフォンのカメラまたは「Expo Go」アプリでスキャンして起動してください。




