# 日本語 Flashcards (JLPT N5)

這是一個純前端的日文單字測驗 Web APP，無須任何後端伺服器或資料庫即可運作。專為學習 JLPT N5 單字設計。

## 🌟 核心功能
* 自動讀取目錄下的 `jlpt-n5-complete-vocabulary.csv` 作為題庫
* 支援由瀏覽器原生的 Web Speech API 自動播放日文發音
* 隨機出題，紀錄並顯示測驗進度與答對/答錯題數及答對率
* 簡潔的 UI 設計與平滑的 3D 翻卡動畫

## 📁 專案結構
* `index.html` - 主結構與使用者介面
* `style.css` - 視覺設計與翻卡動畫
* `app.js` - CSV Regex 解析、語音朗讀、測驗核心邏輯
* `jlpt-n5-complete-vocabulary.csv` - N5 題庫 (欄位依序：Kanji, Furigana, Romaji, Meaning, Section)

---

## 🚀 如何在本地執行

因為瀏覽器的安全性政策 (CORS) 會阻擋使用 `file:///` 協定直接利用 `fetch` 讀取本地 CSV 檔案，因此**不能直接雙擊打開 `index.html`**，必須透過本地伺服器來啟動。

### 方法一：使用 VS Code 的 Live Server (推薦)
1. 在 VS Code 安裝 `Live Server` 擴充功能（作者為 Ritwick Dey）
2. 在 VS Code 中開啟此專案資料夾
3. 打開 `index.html`
4. 點擊右下角狀態列的 `Go Live` 按鈕（或右鍵選單點擊 `Open with Live Server`）
5. 網頁將會自動在瀏覽器中開啟並載入題庫

### 方法二：使用 Terminal (Mac 內建)
如果你習慣使用終端機，可利用作業系統內建的 Python 功能。
1. 開啟 Terminal。
2. 切換目錄到本專案的資料夾：
   ```bash
   cd /Users/michael/Documents/Antigravity/japanese-flashcards
   ```
3. 啟動 Python 內建的本地 HTTP 伺服器：
   ```bash
   python3 -m http.server 8000
   ```
4. 開啟瀏覽器並前往 [http://localhost:8000](http://localhost:8000) 即可開始測驗。
5. *附註：若要結束伺服器，請在 Terminal 按下 `Ctrl + C`。*
