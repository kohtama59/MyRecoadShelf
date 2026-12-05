My Record Shelf v5.4.1 - ローカル完結型レコード棚アプリ

【ファイル構成】
- index.html : メイン画面・初回同意/Safari注意モーダル・SP版メニューモーダル・各種モーダル
- style.css  : ダーク/ライトテーマ・CSS木目調棚板・縦横比維持カード・SP版メニューモーダル表示
- db.js      : IndexedDB 永続化モジュール
- app.js     : 同意＆Safari判定・比率自動判定・検索安定化・カスタムURL・サブスク追加・DB初期化・長押し移動対応

【v5.4.1 の修正内容】
- safeStorageGet / safeStorageSet / safeStorageRemove 内で自身を呼び出して無限再帰（RangeError）になっていた不具合を修正し、window.localStorage を正しく呼ぶように修正。


【v5.4.1 の修正内容】
- iOS Safariの表示幅変更・画面回転・ページ復帰時に棚レイアウトを再描画する処理を追加。
- 棚幅の取得を堅牢化し、幅が未確定の場合のフォールバックを追加。
- スマートフォン表示で棚・グリッドの幅が縮まず、ジャケットが表示領域からはみ出しにくいようCSSを調整。
- IndexedDBをバージョン3へ更新し、既存DBにも items.shelfId インデックスが存在することを保証。
- 起動失敗時に起動済みフラグを固定せず、データを消さずにエラーを表示するよう修正。
- 既存のlocalStorageキーとIndexedDBのストア名・キー構造は維持。
