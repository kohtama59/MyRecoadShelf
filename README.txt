My Record Shelf v6.3 - ローカル完結型レコード棚アプリ

【ファイル構成】
- index.html : メイン画面・各種モーダル
- style.css  : テーマ・棚表示・レスポンシブ表示
- db.js      : IndexedDB 永続化モジュール
- app.js     : 検索・画像参照・登録/編集・バックアップ機能

【主な機能】
- 棚・ジャケット情報をブラウザ内のIndexedDB/localStorageに保存。ユーザーデータを外部サーバーへ送信しません。
- Apple Search APIを日本向け設定（country=jp / lang=ja_jp）で検索。
- MusicBrainz Release Groupのタイトル・別名検索を補助的に利用し、作品IDを使って重複を統合。
- Cover Art Archiveの画像候補を利用。Apple由来の画像・プレビューは使用しません。
- 棚ごとの壁紙、ライト/ダーク/システムテーマ、JSONバックアップ・復元に対応。

【v6.3の変更】
- MusicBrainz Release Group検索で非対応の inc=aliases を除去。
- Release Groupの検索フィールド alias を使い、日本語別名でも作品を検索。
- MusicBrainzのJSON応答をUTF-8として明示的にデコード。
- 日本語検索語でMusicBrainzに一致した作品は、Apple側の英字タイトルだけに依存せず候補に追加し、日本語検索語を表示名として保持。
- MusicBrainzのHTTP/通信エラーを検索ステータスに表示。
- 棚読み込みエラーパネルにHTML標準のhidden属性を追加し、初期状態の案内文が誤表示されるのを防止。
- IndexedDBのDB名・バージョン（4）・ストア・キー構造・保存データは変更していません。

【バックアップについて】
- JSONバックアップを定期的に書き出してください。
- 「上書き復元」は検証後に一括置換します。書き込みに失敗した場合、IndexedDBトランザクションがロールバックされます。
- 「追加・統合」は同名棚を統合し、同じ棚内の重複作品をスキップします。

【既知の制約・検証状況】
- Cover Art Archiveに候補画像がない作品、MusicBrainzと照合できない作品では候補画像を表示できない場合があります。
- 検索・画像候補はApple Search API、MusicBrainz、Cover Art Archiveの提供状況に依存します。
- JavaScript構文、検索クエリ生成、UTF-8 JSON解析、日本語タイトルの保持、英字Apple結果との照合を模擬データで検証しています。
- 実際のMusicBrainz API通信およびiPhone/iPad Safari実機での検索・IndexedDB動作は未検証です。

【更新時の注意】
- 既存のGitHub Pages公開先にある5ファイルを上書きしてください。
- ブラウザのサイトデータやIndexedDBを削除する必要はありません。
- 念のため、更新前にJSONバックアップを推奨します。
