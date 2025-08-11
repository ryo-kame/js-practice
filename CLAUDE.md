# CLAUDE.md
必ず日本語で回答してください。
This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## プロジェクト概要

このリポジトリは、プログラミング未経験者がJavaScriptの基礎から応用まで学習するための教育用プロジェクトです。HTML・CSSの基本知識があることを前提としています。

## 学習目標

### 基礎編
- JavaScript の基本文法（変数、条件分岐、ループ処理）
- 関数の定義と使用
- オブジェクトと配列の操作
- DOM操作の基礎
- イベント処理

### 応用編
- 非同期処理（Promise、async/await）
- ES6+ の新機能（アロー関数、分割代入、モジュール等）
- APIとの通信
- エラーハンドリング
- 実用的なアプリケーション開発

## 推奨学習順序

```
1. 基本構文（variables, operators, conditions, loops）
2. 関数とスコープ
3. オブジェクトと配列
4. DOM操作とイベント
5. 非同期処理
6. モダンJavaScript機能
7. 実践プロジェクト
```

## 開発環境セットアップ

### 基本ツール
```bash
# Node.js のインストール確認
node --version
npm --version

# 開発サーバー起動（必要に応じて）
npx http-server .     # シンプルなHTTPサーバー
npx live-server .     # ライブリロード対応サーバー
```

### 推奨エディタ設定
- Visual Studio Code
- JavaScript/TypeScript 拡張機能
- Live Server 拡張機能（リアルタイム表示）
- Prettier（コード整形）

## ファイル構成

```
js-practice/
├── basics/           # 基礎文法学習
│   ├── variables/
│   ├── functions/
│   └── objects/
├── dom/              # DOM操作
│   ├── manipulation/
│   └── events/
├── async/            # 非同期処理
│   ├── promises/
│   └── fetch-api/
├── projects/         # 実践プロジェクト
│   ├── todo-app/
│   ├── calculator/
│   └── weather-app/
└── exercises/        # 練習問題
```

## 学習アプローチ

### コード作成時の原則
1. **段階的学習**: 簡単な例から複雑な実装へ
2. **実践重視**: 理論よりも手を動かすことを優先
3. **コメント充実**: 初学者向けに詳細なコメントを記載
4. **エラーハンドリング**: よくあるエラーとその対処法を含める

### サンプルコード構成
```javascript
// 1. 目的の説明コメント
// 2. 基本的な実装例
// 3. よくあるエラーのパターン
// 4. 改良版・応用例
```

### デバッグ支援
```javascript
// console.log() を活用したデバッグ例
console.log('変数の値:', variable);
console.table(array);        // 配列・オブジェクトの表示
console.error('エラー:', error);
```

## 実践プロジェクト例

### 初級プロジェクト
- **計算機**: 基本的な四則演算
- **TODOリスト**: 配列操作とDOM更新
- **クイズアプリ**: 条件分岐とイベント処理

### 中級プロジェクト
- **天気予報アプリ**: API通信と非同期処理
- **簡単なゲーム**: タイマーとアニメーション
- **フォームバリデーション**: 入力検証とエラー表示

### 上級プロジェクト
- **SPA（シングルページアプリケーション）**: ルーティング実装
- **チャットアプリ**: WebSocketを使用したリアルタイム通信
- **データ可視化**: Chart.jsなどのライブラリ活用

## よくあるエラーと対処法

### 基本的なエラーパターン
```javascript
// 1. 未定義変数エラー
// ReferenceError: variable is not defined

// 2. 型エラー
// TypeError: Cannot read property 'length' of undefined

// 3. 構文エラー
// SyntaxError: Unexpected token
```

### デバッグ手法
1. **ブラウザ開発者ツール**: F12キーでコンソール確認
2. **console.log デバッグ**: 変数の値を段階的に確認
3. **ブレークポイント**: デバッガーでステップ実行

## 外部リソース

### 学習サイト
- MDN Web Docs（公式ドキュメント）
- JavaScript.info（詳細な解説）

### 練習サイト
- Codepen（コード共有・テスト）
- JSFiddle（オンラインエディタ）

## 重要な指示

### コード作成時
- **初学者向け**: 複雑な書き方より分かりやすい実装を優先
- **段階的説明**: 一度に多くの概念を詰め込まない
- **実用例重視**: 抽象的な例より実際に使える例を提供
- **エラー対策**: 想定されるエラーとその回避方法を説明

### ファイル作成ルール
- 必要最小限のファイルのみ作成
- 既存ファイルの編集を優先
- ドキュメントファイルは明示的に要求された場合のみ作成

### 説明スタイル
- 専門用語は初回使用時に説明
- 各コードブロックに目的と動作を記載
- 実行結果の例を含める