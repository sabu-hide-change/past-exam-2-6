import React, { useState, useEffect, useMemo } from 'react';
import { 
  CheckCircle, 
  XCircle, 
  AlertCircle, 
  Play, 
  RotateCcw, 
  BookOpen, 
  CheckSquare, 
  ArrowRight,
  List,
  Trophy,
  Activity,
  TrendingUp,
  PieChart as PieChartIcon
} from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip, Legend } from 'recharts';

// --- データ定義 (全21問: 過去問セレクト演習 2-6 経営分析) ---

const problemData = [
  {
    id: 1,
    category: "収益性・安全性分析",
    question: "X1年度とX2年度の財務諸表に基づき、収益性の動向（総資本営業利益率、売上高営業利益率、総資本回転率）の説明として最も適切なものはどれか。\n\n【X1年度】売上180,000 / 営業利益30,000 / 総資本(期末)130,000\n【X2年度】売上170,000 / 営業利益18,000 / 総資本(期末)120,000",
    options: [
      "総資本営業利益率：悪化　売上高営業利益率：悪化　総資本回転率：改善",
      "総資本営業利益率：悪化　売上高営業利益率：改善　総資本回転率：改善",
      "総資本営業利益率：改善　売上高営業利益率：悪化　総資本回転率：改善",
      "総資本営業利益率：改善　売上高営業利益率：改善　総資本回転率：悪化"
    ],
    correctAnswer: 0,
    explanation: `
      <p class="font-bold mb-2">正解：ア</p>
      <div class="space-y-2 text-xs">
        <div class="bg-gray-50 p-2 rounded">
          <p class="font-bold">① 総資本営業利益率 (営業利益÷総資本)</p>
          <p>X1年：30,000 ÷ 130,000 ≒ <strong>23.1%</strong></p>
          <p>X2年：18,000 ÷ 120,000 ＝ <strong>15.0%</strong></p>
          <p class="text-red-600">→ 悪化 (低下)</p>
        </div>
        <div class="bg-gray-50 p-2 rounded">
          <p class="font-bold">② 売上高営業利益率 (営業利益÷売上高)</p>
          <p>X1年：30,000 ÷ 180,000 ≒ <strong>16.7%</strong></p>
          <p>X2年：18,000 ÷ 170,000 ≒ <strong>10.6%</strong></p>
          <p class="text-red-600">→ 悪化 (低下)</p>
        </div>
        <div class="bg-gray-50 p-2 rounded">
          <p class="font-bold">③ 総資本回転率 (売上高÷総資本)</p>
          <p>X1年：180,000 ÷ 130,000 ≒ <strong>1.38回</strong></p>
          <p>X2年：170,000 ÷ 120,000 ≒ <strong>1.42回</strong></p>
          <p class="text-blue-600">→ 改善 (上昇)</p>
        </div>
      </div>
    `
  },
  {
    id: 2,
    category: "安全性分析",
    question: "X1年度とX2年度の財務諸表に基づき、安全性の動向（流動比率、固定長期適合率、負債比率）の説明として最も適切なものはどれか。\n\n【X1】流動資産35,000 / 流動負債16,000 / 固定資産95,000 / 固定負債28,000 / 純資産86,000\n【X2】流動資産29,000 / 流動負債15,000 / 固定資産91,000 / 固定負債20,000 / 純資産85,000",
    options: [
      "流動比率：悪化　固定長期適合率：悪化　負債比率：改善",
      "流動比率：悪化　固定長期適合率：改善　負債比率：改善",
      "流動比率：改善　固定長期適合率：悪化　負債比率：改善",
      "流動比率：改善　固定長期適合率：改善　負債比率：悪化"
    ],
    correctAnswer: 0,
    explanation: `
      <p class="font-bold mb-2">正解：ア</p>
      <div class="space-y-2 text-xs">
        <div class="bg-gray-50 p-2 rounded">
          <p class="font-bold">① 流動比率 (流動資産÷流動負債) ※高い方が良い</p>
          <p>X1：35,000 ÷ 16,000 ≒ 219%</p>
          <p>X2：29,000 ÷ 15,000 ≒ 193%</p>
          <p class="text-red-600">→ 悪化 (低下)</p>
        </div>
        <div class="bg-gray-50 p-2 rounded">
          <p class="font-bold">② 固定長期適合率 (固定資産÷(自己資本+固定負債)) ※低い方が良い</p>
          <p>X1：95,000 ÷ (86,000+28,000) ≒ 83.3%</p>
          <p>X2：91,000 ÷ (85,000+20,000) ≒ 86.7%</p>
          <p class="text-red-600">→ 悪化 (上昇)</p>
        </div>
        <div class="bg-gray-50 p-2 rounded">
          <p class="font-bold">③ 負債比率 (負債÷自己資本) ※低い方が良い</p>
          <p>X1：(16,000+28,000) ÷ 86,000 ≒ 51.2%</p>
          <p>X2：(15,000+20,000) ÷ 85,000 ≒ 41.2%</p>
          <p class="text-blue-600">→ 改善 (低下)</p>
        </div>
      </div>
    `
  },
  {
    id: 3,
    category: "ROA・ROE",
    question: "営業利益150、総資産1,500、有利子負債1,000、株主資本500、支払利息50、税率40%とする。\nROA(営業利益ベース)が15%に上昇した場合、ROEは何%になるか。",
    options: [
      "17％",
      "21％",
      "35％",
      "39％"
    ],
    correctAnswer: 1,
    explanation: `
      <p class="font-bold mb-2">正解：イ</p>
      <div class="bg-blue-50 p-3 rounded text-xs space-y-1">
        <p><strong>1. 新しい営業利益：</strong></p>
        <p>1,500 × 15% ＝ 225</p>
        <p><strong>2. 経常利益(税引前利益)：</strong></p>
        <p>225 (営業利益) － 50 (支払利息) ＝ 175</p>
        <p><strong>3. 当期純利益：</strong></p>
        <p>175 × (1 － 0.4) ＝ 105</p>
        <p><strong>4. ROE (当期純利益 ÷ 自己資本)：</strong></p>
        <p>105 ÷ 500 ＝ <strong>21%</strong></p>
      </div>
    `
  },
  {
    id: 4,
    category: "財務レバレッジ",
    question: "ROAの変動に対して、ROEの変動を大きくさせる要因として最も適切なものはどれか。",
    options: [
      "安全余裕率",
      "売上高営業利益率",
      "負債比率",
      "流動比率"
    ],
    correctAnswer: 2,
    explanation: `
      <p class="font-bold mb-2">正解：ウ</p>
      <p class="text-sm"><strong>財務レバレッジ効果：</strong> 負債比率（D/Eレシオ）が高いほど、ROAの変動がROEに与える影響が増幅されます。</p>
      <p class="text-xs mt-1 text-gray-500">※負債を利用することで、少ない自己資本で大きな利益（または損失）を生むテコの原理が働きます。</p>
    `
  },
  {
    id: 5,
    category: "財務比率への影響",
    question: "長期借入金により資金を調達し、その全額を設備投資（固定資産の取得）に使用した。この場合の財務比率への影響として適切な組み合わせはどれか。\n\nａ 固定比率は不変である。\nｂ 自己資本比率は悪化する。\nｃ 当座比率は悪化する。\nｄ 流動比率は不変である。",
    options: [
      "ａとｂ",
      "ａとｃ",
      "ａとｄ",
      "ｂとｃ",
      "ｂとｄ"
    ],
    correctAnswer: 4,
    explanation: `
      <p class="font-bold mb-2">正解：オ (bとd)</p>
      <div class="text-xs space-y-2">
        <p><strong>取引の影響：</strong> (借) 固定資産 / (貸) 長期借入金</p>
        <ul class="list-disc pl-4 space-y-1">
          <li><strong>a × 固定比率 (固定資産÷自己資本)：</strong> 分子が増えるので悪化（上昇）します。</li>
          <li><strong>b ○ 自己資本比率 (自己資本÷総資本)：</strong> 分母（総資本）が増えるので悪化（低下）します。</li>
          <li><strong>c × 当座比率 (当座資産÷流動負債)：</strong> 両方変わらないので不変です。</li>
          <li><strong>d ○ 流動比率 (流動資産÷流動負債)：</strong> 両方変わらないので不変です。</li>
        </ul>
      </div>
    `
  },
  {
    id: 6,
    category: "固定比率",
    question: "以下のデータに基づき、20X2年の固定比率を求めよ。\n・純資産：資本金50,000 + 利益剰余金40,000 = 90,000\n・固定資産：建物・備品 108,000",
    options: [
      "54％",
      "77％",
      "120％",
      "216％"
    ],
    correctAnswer: 2,
    explanation: `
      <p class="font-bold mb-2">正解：ウ</p>
      <p class="text-xs mb-1">固定比率 ＝ 固定資産 ÷ 自己資本 × 100</p>
      <p class="text-xs font-mono">108,000 ÷ (50,000 + 40,000) × 100 ＝ <strong>120%</strong></p>
      <p class="text-xs mt-2 text-gray-500">※100%を超えているため、固定資産の一部を借金で賄っている状態です。</p>
    `
  },
  {
    id: 7,
    category: "資金使途と比率",
    question: "余剰現金の使途として「D案：新規設備購入」と「E案：長期借入金返済」を比較検討している。影響として適切な記述はどれか。",
    options: [
      "固定長期適合率は、D案では悪化するが、E案では改善する。",
      "自己資本比率は、D案では不変であるが、E案では改善する。",
      "総資産は、D案、E案ともに不変である。",
      "流動比率は、D案では悪化するが、E案では改善する。"
    ],
    correctAnswer: 1,
    explanation: `
      <p class="font-bold mb-2">正解：イ</p>
      <div class="text-xs space-y-1">
        <p><strong>D案 (現金↓ 固定資産↑)：</strong> 総資産不変。自己資本比率は不変。</p>
        <p><strong>E案 (現金↓ 固定負債↓)：</strong> 総資産減少。自己資本はそのままなので、総資産に占める割合（自己資本比率）は<strong>改善（上昇）</strong>します。</p>
      </div>
    `
  },
  {
    id: 8,
    category: "固定長期適合率",
    question: "固定資産110,000、株主資本66,000、固定負債34,000の場合、固定長期適合率はいくらか。",
    options: [
      "60%",
      "110%",
      "150%",
      "167%"
    ],
    correctAnswer: 1,
    explanation: `
      <p class="font-bold mb-2">正解：イ</p>
      <p class="text-xs mb-1">固定長期適合率 ＝ 固定資産 ÷ (自己資本 ＋ 固定負債) × 100</p>
      <p class="text-xs font-mono">110,000 ÷ (66,000 ＋ 34,000) × 100 ＝ <strong>110%</strong></p>
    `
  },
  {
    id: 9,
    category: "インタレスト・カバレッジ",
    question: "営業利益10,000、受取利息4,000、支払利息1,000の場合、インタレスト・カバレッジ・レシオは何倍か。",
    options: [
      "4倍",
      "11倍",
      "12倍",
      "14倍"
    ],
    correctAnswer: 3,
    explanation: `
      <p class="font-bold mb-2">正解：エ</p>
      <p class="text-xs mb-1">インタレスト・カバレッジ・レシオ ＝ (営業利益 ＋ 受取利息配当金) ÷ 支払利息</p>
      <p class="text-xs font-mono">(10,000 ＋ 4,000) ÷ 1,000 ＝ <strong>14倍</strong></p>
    `
  },
  {
    id: 10,
    category: "インタレスト・カバレッジ",
    question: "営業利益20,000、受取家賃9,500、支払利息1,500の場合、インタレスト・カバレッジ・レシオとして最も適切なものはどれか。",
    options: [
      "13.3％",
      "20.2％",
      "13.3倍",
      "20.2倍"
    ],
    correctAnswer: 2,
    explanation: `
      <p class="font-bold mb-2">正解：ウ</p>
      <div class="text-xs space-y-1">
        <p><strong>計算式：</strong> (営業利益＋受取家賃等) ÷ 支払利息</p>
        <p>(20,000 ＋ 9,500) ÷ 1,500 ＝ 19.66...倍 ？？</p>
        <p class="text-red-500 font-bold">訂正：事業利益の定義</p>
        <p>一般的には「受取利息・配当金」を加えますが、本問の解説では「受取家賃」は含めず、営業利益のみ、あるいは受取利息がないため営業利益だけで計算している可能性があります。</p>
        <p>もし (20,000) ÷ 1,500 = 13.33倍 となります。</p>
        <p>※本問(平成27年第11問)では受取家賃を含めず計算するのが正解のようです。</p>
      </div>
    `
  },
  {
    id: 11,
    category: "生産性分析",
    question: "付加価値率に変化がなく、従業員数が30人から32人へ増加。売上高が1,000から1,200へ増加したとき、生産性の変化として適切な記述はどれか。",
    options: [
      "従業員1人当たり売上高が上昇し、付加価値労働生産性が上昇した。",
      "従業員1人当たり売上高が上昇し、付加価値労働生産性が低下した。",
      "従業員1人当たり売上高が低下し、付加価値労働生産性が上昇した。",
      "従業員1人当たり売上高が低下し、付加価値労働生産性が低下した。"
    ],
    correctAnswer: 0,
    explanation: `
      <p class="font-bold mb-2">正解：ア</p>
      <div class="text-xs space-y-1">
        <p><strong>1人当たり売上高：</strong></p>
        <p>前期：1,000 ÷ 30 ≒ 33.3</p>
        <p>当期：1,200 ÷ 32 ＝ 37.5 (上昇)</p>
        <p><strong>労働生産性：</strong></p>
        <p>労働生産性 ＝ 1人当たり売上高 × 付加価値率</p>
        <p>付加価値率が不変で、1人当たり売上が上昇したので、労働生産性も<strong>上昇</strong>します。</p>
      </div>
    `
  },
  {
    id: 12,
    category: "成長性分析",
    question: "売上高：前々期950→前期1,000→当期1,200。経常利益：前々期133→前期130→当期120。成長性の変化として適切な記述はどれか。",
    options: [
      "売上高と経常利益の成長性が上昇した。",
      "売上高と経常利益の成長性が低下した。",
      "売上高の成長性は上昇し、経常利益の成長性は低下した。",
      "売上高の成長性は低下し、経常利益の成長性は上昇した。"
    ],
    correctAnswer: 2,
    explanation: `
      <p class="font-bold mb-2">正解：ウ</p>
      <div class="text-xs space-y-1">
        <p><strong>売上高成長率：</strong></p>
        <p>前期：(1000-950)/950 ≒ 5.3%</p>
        <p>当期：(1200-1000)/1000 ＝ 20.0% (上昇)</p>
        <p><strong>経常利益成長率：</strong></p>
        <p>前期：(130-133)/133 ≒ △2.3%</p>
        <p>当期：(120-130)/130 ≒ △7.7% (さらに低下)</p>
      </div>
    `
  },
  {
    id: 13,
    category: "損益分岐点分析",
    question: "損益分岐点分析に関する記述として、最も適切なものはどれか。",
    options: [
      "安全余裕率は、損益分岐点比率の逆数である。",
      "損益分岐点売上高は、固定費を変動費率で除して求められる。",
      "損益分岐点比率は小さいほど赤字になるリスクが低い。",
      "目標利益達成のための売上高は、損益分岐点売上高に目標利益を加算して求められる。"
    ],
    correctAnswer: 2,
    explanation: `
      <p class="font-bold mb-2">正解：ウ</p>
      <ul class="text-xs space-y-1">
        <li>ア ×：安全余裕率 ＝ 1 － 損益分岐点比率 です。</li>
        <li>イ ×：固定費を「1－変動費率（限界利益率）」で除して求めます。</li>
        <li>ウ ○：損益分岐点が低い（＝早く黒字になる）ほど安全性が高く、リスクは低いです。</li>
        <li>エ ×：(固定費＋目標利益) ÷ 限界利益率 で求めます。</li>
      </ul>
    `
  },
  {
    id: 14,
    category: "直接原価計算",
    question: "販売単価1,000円、販売量800個。変動費単価合計600円、固定費合計250,000円。直接原価計算による営業利益はいくらか。",
    options: [
      "30,000円",
      "0円",
      "70,000円",
      "110,000円"
    ],
    correctAnswer: 2,
    explanation: `
      <p class="font-bold mb-2">正解：ウ</p>
      <div class="text-xs space-y-1">
        <p>売上高：1,000 × 800 ＝ 800,000</p>
        <p>変動費：600 × 800 ＝ 480,000</p>
        <p>貢献利益：320,000</p>
        <p>固定費：250,000</p>
        <p>営業利益：320,000 － 250,000 ＝ <strong>70,000円</strong></p>
      </div>
    `
  },
  {
    id: 15,
    category: "損益分岐点売上高",
    question: "販売単価1,000円、変動費単価600円、固定費250,000円の場合、損益分岐点売上高はいくらか。",
    options: [
      "400,000円",
      "500,000円",
      "625,000円",
      "800,000円"
    ],
    correctAnswer: 2,
    explanation: `
      <p class="font-bold mb-2">正解：ウ</p>
      <div class="text-xs space-y-1">
        <p><strong>変動費率：</strong> 600 ÷ 1,000 ＝ 0.6</p>
        <p><strong>損益分岐点売上高：</strong></p>
        <p>固定費 ÷ (1 － 変動費率)</p>
        <p>250,000 ÷ (1 － 0.6) ＝ 250,000 ÷ 0.4 ＝ <strong>625,000円</strong></p>
      </div>
    `
  },
  {
    id: 16,
    category: "安全余裕率",
    question: "売上高20,000、変動費合計8,000(製造5000+販売3000)、固定費合計10,800の場合、安全余裕率はいくらか。",
    options: [
      "10.0 ％",
      "10.9 ％",
      "25.0 ％",
      "28.0 ％"
    ],
    correctAnswer: 0,
    explanation: `
      <p class="font-bold mb-2">正解：ア</p>
      <div class="text-xs space-y-1">
        <p>1. 変動費率：8,000 ÷ 20,000 ＝ 0.4</p>
        <p>2. 損益分岐点：10,800 ÷ (1 - 0.4) ＝ 18,000</p>
        <p>3. 安全余裕率：(20,000 - 18,000) ÷ 20,000 ＝ <strong>10.0%</strong></p>
      </div>
    `
  },
  {
    id: 17,
    category: "損益分岐点売上高",
    question: "今期の売上高28,000、変動費15,400、固定費9,000。損益分岐点売上高はいくらか。",
    options: [
      "12,000 千円",
      "16,400 千円",
      "18,000 千円",
      "20,000 千円"
    ],
    correctAnswer: 3,
    explanation: `
      <p class="font-bold mb-2">正解：エ</p>
      <div class="text-xs space-y-1">
        <p>1. 変動費率：15,400 ÷ 28,000 ＝ 0.55</p>
        <p>2. 損益分岐点：9,000 ÷ (1 - 0.55) ＝ 9,000 ÷ 0.45 ＝ <strong>20,000</strong></p>
      </div>
    `
  },
  {
    id: 18,
    category: "損益分岐点比率",
    question: "前期の損益分岐点比率75.0%に対し、今期は71.4%に改善した。その要因として適切な記述はどれか。(前期：売上24,000/変動費14,400/固定費7,200)",
    options: [
      "損益分岐点比率が前期よりも悪化したのは、固定費の増加による。",
      "損益分岐点比率が前期よりも悪化したのは、変動費率の低下による。",
      "損益分岐点比率が前期よりも改善されたのは、固定費の増加による。",
      "損益分岐点比率が前期よりも改善されたのは、変動費率の低下による。"
    ],
    correctAnswer: 3,
    explanation: `
      <p class="font-bold mb-2">正解：エ</p>
      <div class="text-xs space-y-1">
        <p><strong>前期変動費率：</strong> 14,400 ÷ 24,000 ＝ 0.60</p>
        <p><strong>今期変動費率：</strong> 15,400 ÷ 28,000 ＝ 0.55</p>
        <p>変動費率が低下したことで、限界利益率が上がり、損益分岐点が下がった（改善した）といえます。</p>
      </div>
    `
  },
  {
    id: 19,
    category: "損益分岐点売上高",
    question: "当期の売上2,400万、変動費960万、固定費1,200万。当期の損益分岐点売上高はいくらか。",
    options: [
      "1,600万円",
      "1,800万円",
      "2,000万円",
      "3,000万円"
    ],
    correctAnswer: 2,
    explanation: `
      <p class="font-bold mb-2">正解：ウ</p>
      <div class="text-xs space-y-1">
        <p>1. 変動費率：960 ÷ 2,400 ＝ 0.4 (40%)</p>
        <p>2. 損益分岐点：1,200 ÷ (1 - 0.4) ＝ 1,200 ÷ 0.6 ＝ <strong>2,000万円</strong></p>
      </div>
    `
  },
  {
    id: 20,
    category: "目標売上高",
    question: "売上240,000、変動費96,000(率0.4)、固定費104,000。目標営業利益55,000を達成するために必要な売上高はいくらか。",
    options: [
      "255,000千円",
      "265,000千円",
      "280,000千円",
      "330,000千円"
    ],
    correctAnswer: 1,
    explanation: `
      <p class="font-bold mb-2">正解：イ</p>
      <div class="text-xs space-y-1">
        <p>目標売上高 ＝ (固定費 ＋ 目標利益) ÷ (1 － 変動費率)</p>
        <p>(104,000 ＋ 55,000) ÷ (1 － 0.4)</p>
        <p>＝ 159,000 ÷ 0.6 ＝ <strong>265,000千円</strong></p>
      </div>
    `
  },
  {
    id: 21,
    category: "損益シミュレーション",
    question: "固定費を2,000削減(104,000→102,000)、販売単価を190円に値下げ、販売数量1,400千個になった場合の予想営業利益はいくらか。(変動費単価80円は変わらず)",
    options: [
      "52,000千円",
      "57,600千円",
      "68,000千円",
      "72,800千円"
    ],
    correctAnswer: 0,
    explanation: `
      <p class="font-bold mb-2">正解：ア</p>
      <div class="text-xs space-y-1">
        <p>売上高：190円 × 1,400 ＝ 266,000</p>
        <p>変動費：80円 × 1,400 ＝ 112,000</p>
        <p>限界利益：154,000</p>
        <p>固定費：102,000</p>
        <p>営業利益：154,000 － 102,000 ＝ <strong>52,000千円</strong></p>
      </div>
    `
  }
];

// --- コンポーネント実装 ---

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('menu'); 
  const [quizMode, setQuizMode] = useState('all'); 
  const [currentProblemIndex, setCurrentProblemIndex] = useState(0);
  const [filteredProblems, setFilteredProblems] = useState([]);
  const [userAnswers, setUserAnswers] = useState({}); 
  const [reviewFlags, setReviewFlags] = useState({}); 
  const [showExplanation, setShowExplanation] = useState(false);
  const [selectedOption, setSelectedOption] = useState(null);

  useEffect(() => {
    const savedAnswers = JSON.parse(localStorage.getItem('past_exam_2_6_answers')) || {};
    const savedReviews = JSON.parse(localStorage.getItem('past_exam_2_6_reviews')) || {};
    setUserAnswers(savedAnswers);
    setReviewFlags(savedReviews);
  }, []);

  useEffect(() => {
    localStorage.setItem('past_exam_2_6_answers', JSON.stringify(userAnswers));
    localStorage.setItem('past_exam_2_6_reviews', JSON.stringify(reviewFlags));
  }, [userAnswers, reviewFlags]);

  const startQuiz = (mode) => {
    let targets = [];
    if (mode === 'all') {
      targets = problemData;
    } else if (mode === 'wrong') {
      targets = problemData.filter(p => userAnswers[p.id] && !userAnswers[p.id].isCorrect);
    } else if (mode === 'review') {
      targets = problemData.filter(p => reviewFlags[p.id]);
    }

    if (targets.length === 0) {
      alert("対象となる問題がありません。");
      return;
    }

    setQuizMode(mode);
    setFilteredProblems(targets);
    setCurrentProblemIndex(0);
    setShowExplanation(false);
    setSelectedOption(null);
    setCurrentScreen('quiz');
  };

  const handleAnswer = (optionIndex) => {
    setSelectedOption(optionIndex);
    const problem = filteredProblems[currentProblemIndex];
    const isCorrect = optionIndex === problem.correctAnswer;
    
    setUserAnswers(prev => ({
      ...prev,
      [problem.id]: { answerIndex: optionIndex, isCorrect: isCorrect }
    }));
    setShowExplanation(true);
  };

  const nextProblem = () => {
    if (currentProblemIndex < filteredProblems.length - 1) {
      setCurrentProblemIndex(prev => prev + 1);
      setShowExplanation(false);
      setSelectedOption(null);
    } else {
      setCurrentScreen('result');
    }
  };

  const toggleReview = (problemId) => {
    setReviewFlags(prev => ({ ...prev, [problemId]: !prev[problemId] }));
  };

  const stats = useMemo(() => {
    const total = problemData.length;
    const correctCount = Object.values(userAnswers).filter(a => a.isCorrect).length;
    const reviewCount = Object.values(reviewFlags).filter(Boolean).length;
    return { total, correctCount, reviewCount };
  }, [userAnswers, reviewFlags]);

  if (currentScreen === 'menu') {
    return (
      <div className="min-h-screen bg-slate-50 text-slate-800 p-4 font-sans">
        <div className="max-w-xl mx-auto space-y-6">
          <header className="text-center py-8">
            <div className="inline-block bg-indigo-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full mb-1">
              財務・会計 2-6
            </div>
            <h1 className="text-2xl font-black text-slate-800 tracking-tight flex items-center justify-center gap-2">
              <Activity className="w-7 h-7 text-indigo-600" /> 経営分析マスター
            </h1>
            <p className="text-slate-400 text-xs mt-1">収益性・安全性・CVP分析 徹底演習</p>
          </header>

          <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex flex-col items-center">
            <h2 className="text-sm font-black mb-4 w-full flex items-center gap-2 text-slate-600">
              <Trophy className="w-4 h-4 text-yellow-500" /> 学習進捗
            </h2>
            <div className="w-44 h-44 relative">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={[
                      { name: '正解', value: stats.correctCount, color: '#4f46e5' },
                      { name: '未クリア', value: stats.total - stats.correctCount, color: '#f1f5f9' },
                    ]}
                    cx="50%" cy="50%" innerRadius={55} outerRadius={75} paddingAngle={4} dataKey="value" stroke="none"
                  >
                    <Cell fill="#4f46e5" />
                    <Cell fill="#f1f5f9" />
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-black text-slate-800">{Math.round((stats.correctCount/stats.total)*100)}%</span>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 text-center mt-4 w-full border-t border-slate-50 pt-4">
              <div>
                <p className="text-xl font-black text-indigo-600">{stats.correctCount}<span className="text-xs text-slate-300">/{stats.total}</span></p>
                <p className="text-[10px] text-slate-400 font-bold uppercase">Solved</p>
              </div>
              <div>
                <p className="text-xl font-black text-orange-500">{stats.reviewCount}</p>
                <p className="text-[10px] text-slate-400 font-bold uppercase">Review</p>
              </div>
            </div>
          </div>

          <div className="grid gap-3">
            <button onClick={() => startQuiz('all')} className="flex items-center justify-between p-6 bg-slate-900 text-white rounded-3xl shadow-xl hover:bg-black transition active:scale-95">
              <div className="flex items-center gap-4">
                <div className="bg-white/10 p-2 rounded-xl"><Play className="w-5 h-5" /></div>
                <div className="text-left"><div className="font-black">全問題を解く</div><div className="text-[10px] opacity-50 font-bold">過去問セレクト 全21問</div></div>
              </div>
              <ArrowRight className="w-5 h-5" />
            </button>
            <div className="grid grid-cols-2 gap-3">
              <button onClick={() => startQuiz('wrong')} className="p-4 bg-white border border-slate-100 text-red-600 rounded-3xl font-black text-xs flex flex-col items-center gap-2 hover:bg-red-50 transition active:scale-95">
                <RotateCcw className="w-4 h-4" /> 弱点克服
              </button>
              <button onClick={() => startQuiz('review')} className="p-4 bg-white border border-slate-100 text-orange-600 rounded-3xl font-black text-xs flex flex-col items-center gap-2 hover:bg-orange-50 transition active:scale-95">
                <CheckSquare className="w-4 h-4" /> 復習リスト
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (currentScreen === 'quiz') {
    const problem = filteredProblems[currentProblemIndex];
    const progress = ((currentProblemIndex + 1) / filteredProblems.length) * 100;

    return (
      <div className="min-h-screen bg-slate-50 text-slate-800 pb-20 font-sans">
        <div className="sticky top-0 bg-white/90 backdrop-blur-md z-10 border-b border-slate-100">
          <div className="h-1 bg-slate-100"><div className="h-full bg-indigo-600 transition-all duration-500" style={{ width: `${progress}%` }}></div></div>
          <div className="flex items-center justify-between p-4 max-w-2xl mx-auto">
            <button onClick={() => setCurrentScreen('menu')} className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Quit</button>
            <div className="font-black text-slate-700 text-sm">Q.{currentProblemIndex + 1} <span className="text-slate-300">/</span> {filteredProblems.length}</div>
            <div className="text-[10px] font-black px-2 py-1 bg-indigo-50 rounded text-indigo-600 uppercase tracking-wider">{problem.category}</div>
          </div>
        </div>

        <div className="max-w-2xl mx-auto p-4 space-y-6 animate-in fade-in slide-in-from-bottom-4">
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
            <p className="text-md font-bold leading-relaxed whitespace-pre-wrap">{problem.question}</p>
          </div>

          <div className="grid gap-3">
            {problem.options.map((opt, idx) => {
              let btnClass = "p-5 text-left rounded-3xl border-2 transition-all flex items-center gap-4 text-sm ";
              if (showExplanation) {
                if (idx === problem.correctAnswer) btnClass += "bg-green-50 border-green-500 text-green-700 font-bold";
                else if (idx === selectedOption) btnClass += "bg-red-50 border-red-500 text-red-700 opacity-70";
                else btnClass += "bg-white border-transparent opacity-30 shadow-none";
              } else {
                btnClass += "bg-white border-transparent shadow-sm hover:border-slate-200 active:scale-[0.98] font-medium";
              }
              return (
                <button key={idx} disabled={showExplanation} onClick={() => handleAnswer(idx)} className={btnClass}>
                  <span className={`w-8 h-8 rounded-xl flex items-center justify-center font-black text-xs ${showExplanation && idx === problem.correctAnswer ? 'bg-green-500 text-white' : 'bg-slate-100 text-slate-400'}`}>
                    {['ア','イ','ウ','エ','オ'][idx]}
                  </span>
                  <span className="flex-1">{opt}</span>
                </button>
              );
            })}
          </div>

          {showExplanation && (
            <div className="space-y-4 animate-in zoom-in-95 duration-300">
              <div className={`p-6 rounded-3xl border shadow-sm ${selectedOption === problem.correctAnswer ? 'bg-white border-green-100' : 'bg-white border-red-100'}`}>
                <div className="flex items-center gap-3 mb-4">
                  <div className={`p-1.5 rounded-full ${selectedOption === problem.correctAnswer ? 'bg-green-500' : 'bg-red-500'} text-white`}>
                    {selectedOption === problem.correctAnswer ? <CheckCircle className="w-5 h-5" /> : <XCircle className="w-5 h-5" />}
                  </div>
                  <div className={`text-lg font-black ${selectedOption === problem.correctAnswer ? 'text-green-700' : 'text-red-700'}`}>
                    {selectedOption === problem.correctAnswer ? '正解です！' : '残念...'}
                  </div>
                </div>
                <div className="text-sm leading-relaxed text-slate-600 bg-slate-50/50 p-4 rounded-2xl border border-slate-50" dangerouslySetInnerHTML={{ __html: problem.explanation }} />
                
                <label className="flex items-center gap-3 mt-4 p-3 bg-white border border-orange-50 rounded-2xl cursor-pointer shadow-sm">
                  <input type="checkbox" checked={!!reviewFlags[problem.id]} onChange={() => toggleReview(problem.id)} className="w-4 h-4 rounded border-slate-200 text-orange-500 focus:ring-orange-500" />
                  <span className="text-xs font-black text-slate-500">この問題を復習リストに追加</span>
                </label>
              </div>

              <button onClick={nextProblem} className="w-full p-6 bg-slate-900 text-white font-black rounded-3xl shadow-xl flex items-center justify-center gap-3 hover:bg-black transition active:scale-95">
                {currentProblemIndex === filteredProblems.length - 1 ? '結果を見る' : '次の問題へ'} <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  if (currentScreen === 'result') {
    const sessionCorrect = filteredProblems.filter(p => userAnswers[p.id]?.isCorrect).length;
    const score = Math.round((sessionCorrect / filteredProblems.length) * 100);

    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4 font-sans text-white">
        <div className="max-w-md w-full space-y-8 text-center animate-in zoom-in-90 duration-500">
          <div className="relative inline-block">
            <div className="w-28 h-28 bg-indigo-500 rounded-full flex items-center justify-center mx-auto shadow-[0_0_40px_rgba(99,102,241,0.3)]">
              <TrendingUp className="w-14 h-14 text-slate-900" />
            </div>
          </div>
          
          <div>
            <h2 className="text-3xl font-black tracking-tighter mb-2 italic uppercase">Mission Complete!</h2>
            <div className="text-7xl font-black mb-4 tracking-tighter text-indigo-500">{score}<span className="text-3xl font-bold text-white ml-1">%</span></div>
            <p className="text-slate-400 font-black tracking-widest uppercase text-xs">Score: {sessionCorrect} / {filteredProblems.length}</p>
          </div>

          <button onClick={() => setCurrentScreen('menu')} className="w-full p-6 bg-white text-slate-900 font-black rounded-3xl shadow-xl hover:bg-slate-100 transition active:scale-95">
            メニューに戻る
          </button>
        </div>
      </div>
    );
  }

  return null;
}