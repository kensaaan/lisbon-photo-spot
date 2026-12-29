# リスボンのフォトスポット 絶景マップ

写真スポットを地図で紹介する静的サイトです。ビルドは不要で、このフォルダをそのまま公開できます。

公開ページ: https://potatowithbutter1987.github.io/lisbon-photo-spot/

`main` にプッシュすると、GitHub Pages に反映されます。

## 手元で見る

```bash
python3 -m http.server 8000
```

ブラウザで http://localhost:8000 を開きます。

## 構成

| 場所 | 内容 |
|---|---|
| `index.html` | ページ本体。スポット一覧、ギャラリー、モデルルートの表示 |
| `assets/js/spots.js` | スポットの名前・位置・説明・写真 |
| `assets/js/map.js` | 地図の動き |
| `assets/img/full` | 写真(長辺 1600px) |
| `assets/img/thumb` | 一覧とマーカー用の小さい写真 |
| `assets/vendor` | MapLibre GL JS、Swiper、GLightbox |

`?spot_id=spot_…` を付けると、そのスポットを開いた状態で表示します。

スポットを足すときは、`spots.js` のほかに `index.html` の一覧とギャラリーにも追加します。

## 地図データ

背景地図は [OpenFreeMap](https://openfreemap.org) から読み込みます(© OpenMapTiles、Data from OpenStreetMap)。
