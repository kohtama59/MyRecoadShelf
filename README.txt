My Record Shelf v5.2 - ローカル完結型レコード棚アプリ

【ファイル構成】
- index.html : メイン画面・初回同意/Safari注意モーダル・SP版メニューモーダル・各種モーダル
- style.css  : ダーク/ライトテーマ・CSS木目調棚板・縦横比維持カード・SP版メニューモーダル表示
- db.js      : IndexedDB 永続化モジュール
- app.js     : 同意＆Safari判定・比率自動判定・検索安定化・カスタムURL・サブスク追加・DB初期化・長押し移動対応

【v5.2 の修正内容】
- ブラウザの制限環境で localStorage が例外を投げても起動やボタン操作が停止しないよう safeStorage ラッパーを導入。
- IndexedDB 読み込み失敗時のインメモリフォールバックと onblocked ハンドラを追加し、棚表示・操作不能を防止。
