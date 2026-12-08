// 資産の棚の正本（/assets/）。2026-12-08、施主の依頼「作った物を雑に動くモックで並べて、何が資産としてあるか覚えておけるように」。
// 1 行＝1 資産。io＝何を入れると何が出るか。core＝ほかの事に使い回せる芯（次の事の手がかり）。
// status: live＝公開して動いている／mock＝雑に動くモック（中身は近似や偽データ）／back＝裏の道具（画面なし・母艦の Python など、ここでは説明だけ）
// 載せない物（施主の裁定・機密・局の情報など）はここに書かない。

export type AssetStatus = 'live' | 'mock' | 'back';
export type Asset = { name: string; what: string; io?: string; core?: string; status: AssetStatus; url?: string };
export type AssetGroup = { label: string; note?: string; items: Asset[] };

export const assetGroups: AssetGroup[] = [
  {
    label: 'シミュレータ ── 物理と数学',
    items: [
      { name: '運動方程式ラボ', url: 'https://eom.tnks1407.com', status: 'live', what: '式を 1 本足すたびに決まらない量が減り、自由度がゼロで運動が一意に決まる過程を見る', io: '式・束縛条件 → 残る自由度と運動', core: '連立ソルバ＋canvas' },
      { name: '数値積分ラボ', url: 'https://euler.tnks1407.com', status: 'live', what: '自由落下を「加速度 → 速度 → 位置」の更新ループ（オイラー法）で 1 コマずつ解く', io: '刻み → 式・表・x-t グラフ' },
      { name: 'エネルギー地形ラボ', url: 'https://energy.tnks1407.com', status: 'live', what: 'ポテンシャルの谷を粒子が転がる。摩擦 0 で力学的エネルギーが保存する', io: '地形・摩擦 → 位置と運動のエネルギーの分け前' },
      { name: '反応拡散ラボ', url: 'https://rd.tnks1407.com', status: 'live', what: 'Gray-Scott モデルの反応拡散を GPU（WebGL2）で実時間に解く', io: 'F（餌）・k（分解）→ 縞・斑点・迷路・珊瑚', core: 'GPU で格子を回す型' },
      { name: '空間群エクスプローラ', url: 'https://sg.tnks1407.com', status: 'live', what: '全 230 空間群の対称操作を 3D で見る', io: 'HM 記号・一般位置 → 等価位置' },
      { name: 'Astro Tools', url: 'https://astro.tnks1407.com', status: 'live', what: '天動説（プトレマイオスの周転円モデル）と天体軌跡図', io: '時刻 → 惑星の見かけの動き' },
    ],
  },
  {
    label: 'シミュレータ ── 機械と構造',
    items: [
      { name: 'truss-lab', url: 'https://truss.tnks1407.com', status: 'live', what: 'トラスを直接剛性法で解く。節点を動かすとその場で部材力が変わる', io: '節点・部材・荷重 → 部材力・変位', core: '剛性行列ソルバ（検算 11/11）' },
      { name: 'Stepper Physics Lab', url: 'https://stepper.tnks1407.com', status: 'live', what: '2 相ハイブリッドのステッピングモータの低次物理モデル。電流・トルク・慣性で追従し、脱調の危うさまで見える', io: 'STEP パルス・駆動方式 → ロータの追従' },
      { name: 'Stepper 選定シミュレータ', url: 'https://stepsim.tnks1407.com', status: 'live', what: '速度-トルク曲線を読み込み、トルク余裕・脱調・ドライバ IC の温度を概算する', io: '負荷・曲線 → 余裕・温度・時間応答' },
      { name: 'ステッピングモータで演奏', url: '/stepper-duet/', status: 'mock', what: '2 軸のモータを楽器にする（実機ベンチのしくみをブラウザの音で）', io: 'MIDI → ステップ周波数・回転数・音', core: '音名 → ステップ周波数の写像、共振帯の警告' },
      { name: 'トロコグラフ', url: '/trochograph/', status: 'mock', what: '回る紙の上をクランクが動いて模様を描く機械の、運動のシミュレーション', io: '回転比・クランク長 → 描かれる模様', core: '歯車なしで回転比をソフトで変える考え方' },
      { name: 'VG Generator', url: 'https://vg.tnks1407.com', status: 'live', what: '渦発生器（ボルテックスジェネレーター）の STL をブラウザだけで作る', io: '形状・寸法 → 3D プレビュー・STL' },
    ],
  },
  {
    label: 'シミュレータ ── 電気・電波',
    items: [
      { name: '八木アンテナ設計ラボ', url: '/yagi-lab/', status: 'mock', what: '5 素子の八木を NEC で事前計算し、つまみでパターン・利得・SWR が変わるのを見る', io: '素子の長さ・間隔 → 指向性・SWR・素子電流', core: 'NEC2 を Python から回すエンジン（最適化・公差・ブームの影響まで）' },
      { name: '電源制御ワークベンチ', url: 'https://psu.tnks1407.com', status: 'live', what: 'Buck／Boost の電圧モード制御を設計する（補償器・デジタル制御の遅延まで）', io: '回路定数・補償器 → ループゲイン・ステップ応答' },
      { name: 'FDTD Human RF', url: 'https://fdtd.tnks1407.com', status: 'live', what: 'GHz 帯の無線と人体の相互作用を FDTD（時間領域差分法）で 2D に解く', io: '配置 → 電界の影・回り込み・遮蔽損失' },
      { name: 'SEIGOU', url: 'https://seigou.tnks1407.com', status: 'live', what: 'RF エンジニア向けの架空マッチングアプリ。MATCH したら L 型整合回路の L／C を計算する', io: 'インピーダンス → 整合回路' },
      { name: '今日のスミスチャート', url: 'https://smith.tnks1407.com/', status: 'live', what: '毎日 1 問の整合設計ゲーム', io: '負荷 → L・C を足して中心へ' },
      { name: 'オシロの波形ビューア', url: '/scope/', status: 'mock', what: 'オシロの波形を PC で縦横に拡大し、FFT も見る（ここでは偽の波形で動く）', io: '波形 → 拡大・FFT・測定値', core: 'SCPI で実機から取り込む橋（裏で用意済み）' },
    ],
  },
  {
    label: 'データと画像',
    items: [
      { name: 'Gradus', url: 'https://gradus.tnks1407.com', status: 'live', what: '30 種以上のフィルターをスライダーで動かす画像処理ラボ（数式と理論の解説つき）', io: '画像 → 処理結果' },
      { name: 'Process Modeling Lab', url: 'https://pml.tnks1407.com', status: 'live', what: '単回帰・PLS・JIT 型ソフトセンサーなどを実際に計算して比べる', io: 'データ・手法 → 当てはまりの比較' },
      { name: 'Process Effect Lab', url: 'https://effect.tnks1407.com', status: 'live', what: 'ノイズや共線性の強さを動かして、モデルがどう崩れるかを見る', io: 'ノイズ・共線性 → 推定の崩れ方' },
      { name: '色空間ビューア', url: '/color/', status: 'live', what: 'HSL の色立体を 3D で回し、中立軸と色相環のゆがみまで触る', io: '色 → 色立体の上の位置' },
      { name: 'PixLab', url: '/pixlab/', status: 'live', what: '写真を数の格子に分解して、畳み込み・微分・二値化を一歩ずつ', io: '写真 → 処理の各段' },
      { name: 'グラフ工房', url: 'https://graph.tnks1407.com', status: 'live', what: 'データシートや論文のグラフ画像を読み取り、点列にする作業台', io: 'グラフ画像 → 点列・CSV' },
      { name: '図ワークベンチ', url: 'https://figlab.tnks1407.com', status: 'live', what: '物理教材の SVG を共通の「図の文法」で下書きから仕上げまで', io: '下書き → SVG' },
    ],
  },
  {
    label: '実機とつながる',
    note: 'ここは実機（センサやモータ）がつながると本領。ページ単体ではデモや偽データで動く物もある。',
    items: [
      { name: 'MKS サーボのジンバル', url: '/gimbal/', status: 'mock', what: '閉ループのステッピングモータで組むジンバルの 3D ビューア', io: '角度 → 姿勢' },
      { name: 'ロボットアームの姿勢ビューア', url: '/arm-viewer/', status: 'mock', what: '6 軸の模倣学習アーム（SO-101）の関節角と姿勢', io: '関節角 → 腕の形', core: '実機では視覚サーボ・テレオペの道具とつながる' },
      { name: 'Engineering Mini Tools', url: 'https://eng.tnks1407.com', status: 'live', what: 'dB・RC 時定数・LCR 共振・分圧・MOSFET 損失・熱抵抗などの計算カード集', io: '値 → 答え（その場で更新）' },
      { name: 'KenzuBoard', url: 'https://kenzu.tnks1407.com', status: 'live', what: '赤ペン検図を、AI 向けの構造化した修正依頼に変える', io: '図面＋赤ペン → 依頼書' },
      { name: 'Nico Comment System', url: 'https://nico.tnks1407.com', status: 'live', what: 'スマホから投稿したコメントが発表画面に流れる（Node.js の標準 API だけ）', io: '投稿 → 画面の弾幕' },
      { name: 'MOSFET の選定と使用設計ガイド', url: 'https://docs.tnks1407.com', status: 'live', what: 'パワー MOSFET のスイッチング設計の手引き（損失・ゲート駆動・熱・SOA）', io: '条件 → 選定と設計の筋道' },
    ],
  },
  {
    label: '裏の道具（画面はまだ無い）',
    note: '母艦で動いている Python などの道具。ここでは説明だけ。モックの画面が出来たら上の段へ上がる。',
    items: [
      { name: 'ISS の受信と解読', status: 'back', what: '軌道要素からパスを予報し、無線機を合わせて無人で録音し、APRS を復調する', io: 'TLE・録音 → パス予報・パケット', core: 'ブラウザの中だけで WAV を復調する公開版にできる' },
      { name: 'モールスの解読', status: 'back', what: '録音した CW を文字にする', io: 'WAV → 文字列' },
      { name: 'TMC2209 ベンチの解析', status: 'back', what: '実測から共振帯のカルテを作る（軸・電圧ごと）', io: '測定 CSV → カルテの図', core: '上の「演奏」の元データ' },
      { name: '真空計の読み取り', status: 'back', what: '真空計の電圧を Pico で読み、排気曲線とリークを見る', io: '電圧 → 圧力（P = 10^(V−6) mbar）の時系列' },
      { name: 'ローカル LLM', status: 'back', what: '大きな言語モデルを母艦の CPU だけで動かし、ベンチで測る', io: '問い → 答え・速度（毎秒のトークン数）' },
    ],
  },
];

export const statusLabel: Record<AssetStatus, string> = { live: '公開中', mock: 'モック', back: '裏の道具' };
