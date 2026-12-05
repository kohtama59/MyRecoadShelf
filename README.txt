My Record Shelf v5.3 - ローカル完結型レコード棚アプリ

【ファイル構成】
- index.html : メイン画面・初回同意/Safari注意モーダル・SP版メニューモーダル・各種モーダル
- style.css  : ダーク/ライトテーマ・CSS木目調棚板・縦横比維持カード・SP版メニューモーダル表示
- db.js      : IndexedDB 永続化モジュール
- app.js     : 同意＆Safari判定・比率自動判定・検索安定化・カスタムURL・サブスク追加・DB初期化・長押し移動対応

【v5.3 の修正内容】
- safeStorageGet / safeStorageSet / safeStorageRemove 内で自身を呼び出して無限再帰（RangeError）になっていた不具合を修正し、window.localStorage を正しく呼ぶように修正。
