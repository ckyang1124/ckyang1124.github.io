# 個人學術主頁

GitHub Pages 會自動建置，不需要安裝任何東西。

## 上線
1. 在 GitHub 建立公開 repo：`ckyang1124.github.io`
2. 把這個資料夾裡的所有檔案上傳到 repo 根目錄（`_config.yml` 要在最外層）
3. Settings → Pages → Source 選 **Deploy from a branch**，branch 選 `main`、資料夾選 `/ (root)`
4. 等 Actions 跑完，開啟 https://ckyang1124.github.io

## 要改什麼就改哪裡
| 內容 | 檔案 |
|---|---|
| 姓名、職稱、email、照片、連結、CV PDF | `_config.yml` |
| 首頁簡介 | `index.html` |
| 論文 | `_data/publications.yml` |
| 演講 | `_data/talks.yml` |
| 精選論文配圖 | `assets/img/publications/` |
| 最新消息 | `_data/news.yml` |
| CV 頁 | `_data/cv.yml` |
| 顏色 | `assets/css/style.css` 最上方的 `:root` |


## 本機預覽（選用）
`gem install jekyll && jekyll serve`，再開 http://localhost:4000
