// npm install lucide-react recharts firebase
import React, { useState, useEffect } from 'react';
import { initializeApp } from 'firebase/app';
import { getAuth, signInAnonymously } from 'firebase/auth';
import { getFirestore, doc, getDoc, setDoc } from 'firebase/firestore';
import { Check, X, Home, ChevronRight, RefreshCw, Bookmark, List, Award, AlertCircle, Play } from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from 'recharts';

// --- Firebase Configuration ---
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

const APP_ID = "ManagementAnalysis_QuizApp_2026";

// ---共通で利用するテーブルHTMLコンポーネントの定義---
const TableH25P5 = () => (
  <div className="space-y-4 my-3 text-xs md:text-sm">
    <div className="border border-gray-200 rounded-lg overflow-hidden bg-white">
      <div className="bg-gray-100 px-3 py-1.5 font-bold text-center border-b border-gray-200">〈貸借対照表〉（単位：千円）</div>
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-gray-50 border-b border-gray-200 text-gray-600">
            <th className="p-2 border-r border-gray-200">資産の部</th>
            <th className="p-2 border-r border-gray-200 text-right">X1年度末</th>
            <th className="p-2 border-r border-gray-200 text-right">X2年度末</th>
            <th className="p-2 border-r border-gray-200">負債・純資産の部</th>
            <th className="p-2 border-r border-gray-200 text-right">X1年度末</th>
            <th className="p-2 text-right">X2年度末</th>
          </tr>
        </thead>
        <tbody>
          <tr className="border-b border-gray-200">
            <td className="p-2 border-r border-gray-200">流動資産</td>
            <td className="p-2 border-r border-gray-200 text-right">35,000</td>
            <td className="p-2 border-r border-gray-200 text-right">29,000</td>
            <td className="p-2 border-r border-gray-200">流動負債</td>
            <td className="p-2 border-r border-gray-200 text-right">16,000</td>
            <td className="p-2 text-right">15,000</td>
          </tr>
          <tr className="border-b border-gray-200">
            <td className="p-2 border-r border-gray-200">固定資産</td>
            <td className="p-2 border-r border-gray-200 text-right">95,000</td>
            <td className="p-2 border-r border-gray-200 text-right">91,000</td>
            <td className="p-2 border-r border-gray-200">固定負債</td>
            <td className="p-2 border-r border-gray-200 text-right">28,000</td>
            <td className="p-2 text-right">20,000</td>
          </tr>
          <tr className="border-b border-gray-200">
            <td className="p-2 border-r border-gray-200"></td>
            <td className="p-2 border-r border-gray-200"></td>
            <td className="p-2 border-r border-gray-200"></td>
            <td className="p-2 border-r border-gray-200">純資産</td>
            <td className="p-2 border-r border-gray-200 text-right">86,000</td>
            <td className="p-2 text-right">85,000</td>
          </tr>
          <tr className="bg-gray-50 font-bold">
            <td className="p-2 border-r border-gray-200">資産合計</td>
            <td className="p-2 border-r border-gray-200 text-right">130,000</td>
            <td className="p-2 border-r border-gray-200 text-right">120,000</td>
            <td className="p-2 border-r border-gray-200">負債・純資産合計</td>
            <td className="p-2 border-r border-gray-200 text-right">130,000</td>
            <td className="p-2 text-right">120,000</td>
          </tr>
        </tbody>
      </table>
    </div>
    <div className="border border-gray-200 rounded-lg overflow-hidden bg-white">
      <div className="bg-gray-100 px-3 py-1.5 font-bold text-center border-b border-gray-200">〈損益計算書〉（単位：千円）</div>
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-gray-50 border-b border-gray-200 text-gray-600">
            <th className="p-2 border-r border-gray-200">科目</th>
            <th className="p-2 border-r border-gray-200 text-right">X1年度</th>
            <th className="p-2 text-right">X2年度</th>
          </tr>
        </thead>
        <tbody>
          <tr className="border-b border-gray-200">
            <td className="p-2 border-r border-gray-200">売上高</td>
            <td className="p-2 border-r border-gray-200 text-right">180,000</td>
            <td className="p-2 text-right">170,000</td>
          </tr>
          <tr className="border-b border-gray-200">
            <td className="p-2 border-r border-gray-200">営業費用</td>
            <td className="p-2 border-r border-gray-200 text-right">150,000</td>
            <td className="p-2 text-right">152,000</td>
          </tr>
          <tr className="border-b border-gray-200 bg-gray-50 font-bold">
            <td className="p-2 border-r border-gray-200">営業利益</td>
            <td className="p-2 border-r border-gray-200 text-right">30,000</td>
            <td className="p-2 text-right">18,000</td>
          </tr>
          <tr className="border-b border-gray-200">
            <td className="p-2 border-r border-gray-200">支払利息</td>
            <td className="p-2 border-r border-gray-200 text-right">1,000</td>
            <td className="p-2 text-right">800</td>
          </tr>
          <tr className="border-b border-gray-200 font-bold">
            <td className="p-2 border-r border-gray-200">経常利益</td>
            <td className="p-2 border-r border-gray-200 text-right">29,000</td>
            <td className="p-2 text-right">17,200</td>
          </tr>
          <tr className="border-b border-gray-200">
            <td className="p-2 border-r border-gray-200">固定資産売却損</td>
            <td className="p-2 border-r border-gray-200 text-right">1,000</td>
            <td className="p-2 text-right">200</td>
          </tr>
          <tr className="border-b border-gray-200 font-bold">
            <td className="p-2 border-r border-gray-200">税引前当期純利益</td>
            <td className="p-2 border-r border-gray-200 text-right">28,000</td>
            <td className="p-2 text-right">17,000</td>
          </tr>
          <tr className="border-b border-gray-200">
            <td className="p-2 border-r border-gray-200">法人税等</td>
            <td className="p-2 border-r border-gray-200 text-right">10,000</td>
            <td className="p-2 text-right">4,000</td>
          </tr>
          <tr className="bg-gray-100 font-bold">
            <td className="p-2 border-r border-gray-200">当期純利益</td>
            <td className="p-2 border-r border-gray-200 text-right">18,000</td>
            <td className="p-2 text-right">13,000</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
);

const TableH30P21 = () => (
  <div className="my-3 max-w-sm text-xs md:text-sm space-y-2">
    <div className="bg-blue-50 p-2.5 rounded border border-blue-200 text-slate-700">
      <strong>【前提条件】</strong><br />
      当期の総資産：1,500百万円 （有利子負債 1,000百万円 ＋ 株主資本 500百万円）<br />
      実効法人税率：40％ ／ 当社定義ROA ＝ 営業利益 ÷ 総資産
    </div>
    <table className="w-full text-left border border-gray-200 bg-white">
      <thead>
        <tr className="bg-gray-100 border-b border-gray-200 font-bold"><th colSpan="2" className="p-2 text-center">損益計算書（初期状態）</th></tr>
      </thead>
      <tbody>
        <tr className="border-b border-gray-200"><td className="p-2">営業利益</td><td className="p-2 text-right font-bold">150 百万円</td></tr>
        <tr className="border-b border-gray-200"><td className="p-2">支払利息</td><td className="p-2 text-right">50 百万円</td></tr>
        <tr className="border-b border-gray-200"><td className="p-2">税引前利益</td><td className="p-2 text-right font-bold">100 百万円</td></tr>
        <tr className="border-b border-gray-200"><td className="p-2">税金 (40%)</td><td className="p-2 text-right">40 百万円</td></tr>
        <tr className="bg-gray-50"><td className="p-2 font-bold">税引後利益</td><td className="p-2 text-right font-bold">60 百万円</td></tr>
      </tbody>
    </table>
  </div>
);

const TableR4P12 = () => (
  <div className="space-y-3 my-3 text-xs md:text-sm">
    <div className="border border-gray-200 bg-white rounded-lg p-3 grid grid-cols-1 md:grid-cols-2 gap-4">
      <div>
        <h5 className="font-bold border-b pb-1 text-indigo-900">【製造原価】</h5>
        <ul className="space-y-1 mt-1">
          <li>直接材料費：240 円／個</li>
          <li>直接労務費：160 円／個</li>
          <li>製造間接費(変動費)：100 円／個</li>
          <li>製造間接費(固定費)：200,000 円</li>
        </ul>
      </div>
      <div>
        <h5 className="font-bold border-b pb-1 text-indigo-900">【販売費及び一般管理費】</h5>
        <ul className="space-y-1 mt-1">
          <li>変動販売費：100 円／個</li>
          <li>固定販売費・一般管理費：50,000 円</li>
        </ul>
      </div>
    </div>
    <div className="bg-gray-100 p-2 rounded text-slate-700 text-center font-semibold">
      ※当期の生産量：1,000 個 ／ 販売量：800 個（単価 1,000 円）／ 仕掛品および期首製品なし
    </div>
  </div>
);

const TableH27P10 = () => (
  <div className="my-3 text-xs md:text-sm">
    <div className="border border-gray-200 rounded-lg overflow-hidden bg-white">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-gray-100 border-b border-gray-200 font-bold text-center">
            <th className="p-2 border-r" colSpan="3">前期</th>
            <th className="p-2" colSpan="3">今期</th>
          </tr>
        </thead>
        <tbody>
          <tr className="border-b">
            <td className="p-2 font-semibold bg-gray-50">売上高</td>
            <td className="p-2 text-right" colSpan="2">24,000 千円</td>
            <td className="p-2 font-semibold bg-gray-50">売上高</td>
            <td className="p-2 text-right" colSpan="2">28,000 千円</td>
          </tr>
          <tr className="border-b text-slate-600 text-xs">
            <td className="p-2 bg-gray-50">変動費</td>
            <td className="p-2 text-right">14,400</td>
            <td className="p-2" rowSpan="2">計 21,600</td>
            <td className="p-2 bg-gray-50">変動費</td>
            <td className="p-2 text-right">15,400</td>
            <td className="p-2" rowSpan="2">計 24,400</td>
          </tr>
          <tr className="border-b text-slate-600 text-xs">
            <td className="p-2 bg-gray-50">固定費</td>
            <td className="p-2 text-right">7,200</td>
            <td className="p-2 bg-gray-50">固定費</td>
            <td className="p-2 text-right">9,000</td>
          </tr>
          <tr className="font-bold bg-slate-50">
            <td className="p-2 text-indigo-900">営業利益</td>
            <td className="p-2 text-right text-indigo-900" colSpan="2">2,400 千円</td>
            <td className="p-2 text-indigo-900">営業利益</td>
            <td className="p-2 text-right text-indigo-900" colSpan="2">3,600 千円</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
);


// --- Question Dataset ---
const QUESTIONS_DATA = [
  {
    id: 1,
    title: "問題 1 収益性・安全性分析2",
    year: "平成25年 第5問（設問1）",
    type: "収益性分析",
    context: "次に示す財務諸表に基づいて、収益性の動向に関する説明として最も適切なものはどれか。なお、比率の計算における総資本は年度末の金額を利用する。",
    hasTables: true,
    tables: <TableH25P5 />,
    options: [
      { id: "ア", text: "総資本営業利益率：悪化 ／ 売上高営業利益率：悪化 ／ 総資本回転率：改善" },
      { id: "イ", text: "総資本営業利益率：悪化 ／ 売上高営業利益率：改善 ／ 総資本回転率：改善" },
      { id: "ウ", text: "総資本営業利益率：改善 ／ 売上高営業利益率：悪化 ／ 総資本回転率：改善" },
      { id: "エ", text: "総資本営業利益率：改善 ／ 売上高営業利益率：改善 ／ 総資本回転率：悪化" }
    ],
    answer: "ア",
    explanation: (
      <div className="space-y-2 text-xs md:text-sm">
        <p className="font-bold text-blue-700">各指標の計算詳細：</p>
        <ul className="list-disc pl-5 space-y-1">
          <li><strong>総資本営業利益率</strong> (営業利益÷総資本×100)<br />X1年度: 30,000÷130,000×100 ＝ 23.1%<br />X2年度: 18,000÷120,000×100 ＝ 15.0% <span className="text-red-500">→ 悪化</span></li>
          <li><strong>売上高営業利益率</strong> (営業利益÷売上高×100)<br />X1年度: 30,000÷180,000×100 ＝ 16.7%<br />X2年度: 18,000÷170,000×100 ＝ 10.6% <span className="text-red-500">→ 悪化</span></li>
          <li><strong>総資本回転率</strong> (売上高÷総資本)<br />X1年度: 180,000÷130,000 ＝ 1.38回<br />X2年度: 170,000÷120,000 ＝ 1.42回 <span className="text-green-600">→ 改善</span></li>
        </ul>
      </div>
    )
  },
  {
    id: 2,
    title: "問題 2 収益性・安全性分析2",
    year: "平成25年 第5問（設問2）",
    type: "安全性分析",
    context: "次に示す財務諸表に基づいて、安全性の動向に関する説明として最も適切なものはどれか。",
    hasTables: true,
    tables: <TableH25P5 />,
    options: [
      { id: "ア", text: "流動比率：悪化 ／ 固定長期適合率：悪化 ／ 負債比率：改善" },
      { id: "イ", text: "流動比率：悪化 ／ 固定長期適合率：改善 ／ 負債比率：改善" },
      { id: "ウ", text: "流動比率：改善 ／ 固定長期適合率：悪化 ／ 負債比率：改善" },
      { id: "エ", text: "流動比率：改善 ／ 固定長期適合率：改善 ／ 負債比率：悪化" }
    ],
    answer: "ア",
    explanation: (
      <div className="space-y-2 text-xs md:text-sm">
        <p className="font-bold text-blue-700">各指標の計算詳細：</p>
        <ul className="list-disc pl-5 space-y-1">
          <li><strong>流動比率</strong> (流動資産÷流動負債×100：高い方が良い)<br />X1: 35,000÷16,000×100 ＝ 218.8% ／ X2: 29,000÷15,000×100 ＝ 193.3% <span className="text-red-500">→ 悪化</span></li>
          <li><strong>固定長期適合率</strong> (固定資産÷(自己資本＋固定負債)×100：低い方が良い)<br />X1: 95,000÷(86,000＋28,000)×100 ＝ 83.3% ／ X2: 91,000÷(85,000＋20,000)×100 ＝ 86.7% <span className="text-red-500">→ 上昇（悪化）</span></li>
          <li><strong>負債比率</strong> (負債÷自己資本×100：低い方が良い)<br />X1: (16,000＋28,000)÷86,000×100 ＝ 51.2% ／ X2: (15,000＋20,000)÷85,000×100 ＝ 41.2% <span className="text-green-600">→ 低下（改善）</span></li>
        </ul>
        <div className="mt-2 bg-yellow-50 p-2 rounded border border-yellow-200">
          <p className="font-bold text-yellow-800">💡解法のポイント:</p>
          <p>固定長期適合率が100%未満の優良状態では、必ず流動比率が100%以上になります。このマトリクス構造を意識しましょう。</p>
        </div>
      </div>
    )
  },
  {
    id: 3,
    title: "問題 3 ROA・ROE等式",
    year: "平成30年 第21問（設問1）",
    type: "等式分析",
    context: "以下の財務データについて、投下資本（総資産1,500百万円＝有利子負債1,000百万円＋株主資本500百万円）を一定とした場合、営業利益が経営環境によって変動し、ROA（営業利益÷総資産）が15％に上昇した。このときのROEは何％になるか。",
    hasTables: true,
    tables: <TableH30P21 />,
    options: [
      { id: "1", text: "17％" },
      { id: "2", text: "21％" },
      { id: "3", text: "35％" },
      { id: "4", text: "39％" }
    ],
    answer: "2",
    explanation: (
      <div className="space-y-2 text-xs md:text-sm">
        <p className="font-bold text-blue-700">ステップ計算解説：</p>
        <ol className="list-decimal pl-5 space-y-1">
          <li>新・営業利益 ＝ 総資産 1,500 × ROA 15% ＝ 225百万円</li>
          <li>新・税引前利益 ＝ 225 － 支払利息 50 ＝ 175百万円</li>
          <li>新・税引後利益 ＝ 175 × (1 － 0.4) ＝ 105百万円</li>
          <li>新・ROE ＝ 105 ÷ 株主資本 500 ＝ 21%</li>
        </ol>
        <p className="mt-1 font-bold text-indigo-700">💡関係式による検証：</p>
        <div className="bg-indigo-50 p-2 rounded border border-indigo-100 font-mono text-center">
          ROE ＝ [ROA ＋ (ROA － i) × (D / E)] × (1 － t)
        </div>
        <p className="text-gray-600 text-xs">負債比率(D/E)＝200%、負債利子率(i)＝5%、税率(t)＝40%を代入： [15% + (15% - 5%) × 2] × 0.6 ＝ 35% × 0.6 ＝ 21%</p>
      </div>
    )
  },
  {
    id: 4,
    title: "問題 4 ROA・ROE等式",
    year: "平成30年 第21問（設問2）",
    type: "等式分析",
    context: "下記の前提条件および初期データを踏まえ、ROAの変動に対してROEの変動（レバレッジ効果）を大きくさせる要因として、最も適切なものはどれか。",
    hasTables: true,
    tables: <TableH30P21 />,
    options: [
      { id: "1", text: "安全余裕率" },
      { id: "2", text: "売上高営業利益率" },
      { id: "3", text: "負債比率" },
      { id: "4", text: "流動比率" }
    ],
    answer: "3",
    explanation: (
      <div className="space-y-2 text-xs md:text-sm">
        <p>ROEとROAの関係式より、<strong>負債比率 (D / E)</strong> が乗数として効くため、この比率が大きいほどROAの好転・悪化がROEにレバレッジとして拡大して投影されます。よって正解は 負債比率（選択肢ウ）となります。</p>
      </div>
    )
  },
  {
    id: 5,
    title: "問題 5 長期借入金による設備投資の影響",
    year: "平成29年 第12問",
    type: "比率動向分析",
    context: "長期借入金により資金を調達し、その全額を新規の生産設備の取得（設備投資）に使用した。他の条件を一定とするとき、財務比率への影響記述として最も適切な組み合わせを選べ。\n\na.固定比率は不変である。\nb.自己資本比率は悪化する。\nc.当座比率は悪化する。\nd.流動比率は不変である。",
    hasTables: false,
    options: [
      { id: "1", text: "a と b" },
      { id: "2", text: "a と c" },
      { id: "3", text: "a と d" },
      { id: "4", text: "b と c" },
      { id: "5", text: "b と d" }
    ],
    answer: "5",
    explanation: (
      <div className="space-y-2 text-xs md:text-sm">
        <p className="font-bold text-blue-700">取引のBSへの影響思考：</p>
        <p>長期借入金調達により「固定負債↑」、設備取得により「固定資産↑」（同額増）。</p>
        <ul className="list-disc pl-5 space-y-1">
          <li><strong>a (固定比率):</strong> 固定資産↑ / 自己資本(不変) ⇒ 上昇するため【悪化・変動】。</li>
          <li><strong>b (自己資本比率):</strong> 自己資本(不変) / 総資本↑ ⇒ 低下するため【適切（悪化する）】。</li>
          <li><strong>c, d (当座・流動比率):</strong> 流動資産・当座資産・流動負債いずれも不変 ⇒ 比率は【流動比率は不変で適切、当座比率悪化は不適切】。</li>
        </ul>
        <p>したがって適切なものは <strong>bとd</strong>（選択肢オ）となります。</p>
      </div>
    )
  },
  {
    id: 6,
    title: "問題 6 固定比率の算出",
    year: "令和元年 第11問",
    type: "計算問題",
    context: "提示された貸借対照表に基づいて、20X2年の「固定比率」の値として最も適切なものを算出しなさい。",
    hasTables: true,
    tables: (
      <div className="space-y-2 my-3 text-xs md:text-sm">
        <div className="border border-gray-200 bg-white rounded overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-gray-100 font-bold border-b border-gray-200">
              <tr>
                <th className="p-2">資産</th><th className="p-2 text-right">20X1年</th><th className="p-2 text-right">20X2年</th>
                <th className="p-2">負債・純資産</th><th className="p-2 text-right">20X1年</th><th className="p-2 text-right">20X2年</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-200"><td>現金預金</td><td className="text-right">11,000</td><td className="text-right">12,000</td><td>買掛金</td><td className="text-right">40,000</td><td className="text-right">60,000</td></tr>
              <tr className="border-b border-gray-200"><td>売掛金</td><td className="text-right">34,000</td><td className="text-right">38,000</td><td>長期借入金</td><td className="text-right">40,000</td><td className="text-right">50,000</td></tr>
              <tr className="border-b border-gray-200"><td>商品</td><td className="text-right">35,000</td><td className="text-right">42,000</td><td>資本金</td><td className="text-right">50,000</td><td className="text-right">50,000</td></tr>
              <tr className="border-b border-gray-200"><td>建物・備品</td><td className="text-right">80,000</td><td className="text-right">108,000</td><td>利益剰余金</td><td className="text-right">30,000</td><td className="text-right">40,000</td></tr>
              <tr className="bg-gray-50 font-bold"><td>合計</td><td className="text-right">160,000</td><td className="text-right">200,000</td><td>合計</td><td className="text-right">160,000</td><td className="text-right">200,000</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    ),
    options: [
      { id: "1", text: "54％" },
      { id: "2", text: "77％" },
      { id: "3", text: "120％" },
      { id: "4", text: "216％" }
    ],
    answer: "3",
    explanation: (
      <div className="space-y-1 text-xs md:text-sm">
        <p><strong>固定比率の公式:</strong> 固定資産 ÷ 自己資本</p>
        <p>20X2年の固定資産（建物・備品）＝ 108,000千円</p>
        <p>20X2年の自己資本（資本金 50,000 ＋ 利益剰余金 40,000）＝ 90,000千円</p>
        <p className="font-bold text-blue-700">計算: 108,000 ÷ 90,000 ＝ 1.20 → 120%</p>
      </div>
    )
  },
  {
    id: 7,
    title: "問題 7 余剰現金の使途比較（安全性分析）",
    year: "令和5年 第11問",
    type: "比率動向分析",
    context: "余剰現金の使途として、新規設備の購入(D案)と長期借入金の返済(E案)を比較検討している。他の条件を一定とするとき、財務諸表・比率への影響として適切な記述を選べ。",
    hasTables: false,
    options: [
      { id: "1", text: "固定長期適合率は、D案では悪化するが、E案では改善する。" },
      { id: "2", text: "自己資本比率は、D案では不変であるが、E案では改善する。" },
      { id: "3", text: "総資産は、D案、E案ともに不変である。" },
      { id: "4", text: "流動比率は、D案では悪化するが、E案では改善する。" }
    ],
    answer: "2",
    explanation: (
      <div className="space-y-2 text-xs md:text-sm">
        <p className="font-bold text-blue-700">各案の変動要因詳細解説：</p>
        <ul className="list-disc pl-5 space-y-1">
          <li><strong>D案(設備購入):</strong> 現金(流動)↓、設備(固定)↑。総資産不変。純資産・負債不変。</li>
          <li><strong>E案(借入返済):</strong> 現金(流動)↓、長期借入金(固定負債)↓。総資産減。純資産不変。</li>
        </ul>
        <p><strong>自己資本比率基準:</strong> 純資産÷総資本。D案は両者不変で比率一定。E案は総資本が減少するため比率は【改善】する。よって選択肢イが正しい。</p>
      </div>
    )
  },
  {
    id: 8,
    title: "問題 8 固定長期適合率の計算",
    year: "令和3年 第10問(1)",
    type: "計算問題",
    context: "提示された貸借対照表（2020年度末）データより、「固定長期適合率」として最も適切な値を求めよ。",
    hasTables: true,
    tables: (
      <div className="my-3 max-w-sm text-xs md:text-sm border border-gray-200 bg-white rounded overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-100 font-bold"><tr><th colSpan="2" className="p-2 text-center">2020年度末 要約BSデータ</th></tr></thead>
          <tbody>
            <tr className="border-b"><td className="p-2">流動資産</td><td className="p-2 text-right">40,000 千円</td></tr>
            <tr className="border-b"><td className="p-2">固定資産</td><td className="p-2 text-right font-bold">110,000 千円</td></tr>
            <tr className="border-b"><td className="p-2">流動負債</td><td className="p-2 text-right">50,000 千円</td></tr>
            <tr className="border-b"><td className="p-2">固定負債</td><td className="p-2 text-right font-bold">34,000 千円</td></tr>
            <tr className="bg-gray-50"><td className="p-2 font-bold">純資産（株主資本）</td><td className="p-2 text-right font-bold">66,000 千円</td></tr>
          </tbody>
        </table>
      </div>
    ),
    options: [
      { id: "1", text: "60%" },
      { id: "2", text: "110%" },
      { id: "3", text: "150%" },
      { id: "4", text: "167%" }
    ],
    answer: "2",
    explanation: (
      <div className="space-y-1 text-xs md:text-sm">
        <p><strong>公式:</strong> 固定資産 ÷ (自己資本 ＋ 固定負債) × 100</p>
        <p>計算: 110,000 ÷ (66,000 ＋ 34,000) × 100 ＝ 110,000 ÷ 100,000 × 100 ＝ <strong>110%</strong></p>
      </div>
    )
  },
  {
    id: 9,
    title: "問題 9 インタレスト・カバレッジ・レシオ",
    year: "令和3年 第10問(2)",
    type: "計算問題",
    context: "問題8と同じ財務諸表（2020年度：営業利益10,000千円、受取利息4,000千円、支払利息1,000千円）より、「インタレスト・カバレッジ・レシオ」の適切な数値を計算しなさい。",
    hasTables: false,
    options: [
      { id: "1", text: "4倍" },
      { id: "2", text: "11倍" },
      { id: "3", text: "12倍" },
      { id: "4", text: "14倍" }
    ],
    answer: "4",
    explanation: (
      <div className="space-y-1 text-xs md:text-sm">
        <p><strong>公式:</strong> (営業利益 ＋ 受取利息 ＋ 受取配当金) ÷ (支払利息 ＋ 割引料)</p>
        <p>計算: (10,000 ＋ 4,000 ＋ 0) ÷ (1,000 ＋ 0) ＝ 14,000 ÷ 1,000 ＝ <strong>14倍</strong></p>
      </div>
    )
  },
  {
    id: 10,
    title: "問題 10 インタレスト・カバレッジ・レシオ2",
    year: "平成27年 第11問",
    type: "計算問題",
    context: "提示された財務データ（平成X5年度：営業利益20,000千円、受取家賃9,500千円、支払利息1,500千円）における、インタレスト・カバレッジ・レシオの正確な回答を選択してください。",
    hasTables: false,
    options: [
      { id: "1", text: "13.3％" },
      { id: "2", text: "20.2％" },
      { id: "3", text: "13.3倍" },
      { id: "4", text: "20.2倍" }
    ],
    answer: "3",
    explanation: (
      <div className="space-y-1 text-xs md:text-sm">
        <p><strong>計算式適用:</strong> 営業利益 20,000 ÷ 支払利息 1,500 ＝ 13.33...倍</p>
        <p className="text-xs text-red-600">※受取家賃は「受取利息・配当金」ではないため分子に加算しません。また単位は「倍」です。％のトラップに注意！</p>
      </div>
    )
  },
  {
    id: 11,
    title: "問題 11 生産性分析（労働生産性）",
    year: "平成24年 第10問（設問1）",
    type: "生産性分析",
    context: "付加価値率に前期・当期で変化がなく、平均従業員数が前期30人→当期32人に推移した。比較PLより売上高が前期1,000百万円→当期1,200百万円に成長したとき、生産性の指標動向として適切なものはどれか。",
    hasTables: false,
    options: [
      { id: "1", text: "従業員1人当たり売上高が上昇し、付加価値労働生産性が上昇した。" },
      { id: "2", text: "従業員1人当たり売上高が上昇し、付加価値労働生産性が低下した。" },
      { id: "3", text: "従業員1人当たり売上高が低下し、付加価値労働生産性が上昇した。" },
      { id: "4", text: "従業員1人当たり売上高が低下し, 付加価値労働生産性が低下した。" }
    ],
    answer: "1",
    explanation: (
      <div className="space-y-1 text-xs md:text-sm">
        <p>・前期の1人当たり売上高：1,000 ÷ 30 ＝ 33.3百万円</p>
        <p>・当期の1人当たり売上高：1,200 ÷ 32 ＝ 37.5百万円 <span className="text-green-600">(上昇)</span></p>
        <p>付加価値労働生産性 ＝ 付加価値率 × 従業員1人当たり売上高。比率不変・1人当り売上上昇のため、労働生産性も<strong>上昇</strong>します。</p>
      </div>
    )
  },
  {
    id: 12,
    title: "問題 12 成長性分析（成長率期間比較）",
    year: "平成24年 第10問（設問2）",
    type: "成長性分析",
    context: "前々期の売上高950百万円、経常利益133百万円。前期売上1,000百万円、経常130百万円。当期売上1,200百万円、経常120百万円である場合の、それぞれの成長性変化を判定せよ。",
    hasTables: false,
    options: [
      { id: "1", text: "売上高と経常利益の成長性が上昇した。" },
      { id: "2", text: "売上高と経常利益の成長性が低下した。" },
      { id: "3", text: "売上高の成長性は上昇し、経常利益の成長性は低下した。" },
      { id: "4", text: "売上高の成長性は低下し、経常利益の成長性は上昇した。" }
    ],
    answer: "3",
    explanation: (
      <div className="space-y-1 text-xs md:text-sm">
        <p>・売上高成長率：[前→期] 50÷950＝5.3% ⇒ [期→当] 200÷1,000＝20.0% <span className="text-green-600">(上昇)</span></p>
        <p>・経常利益成長率：[前→期] -3÷133＝-2.3% ⇒ [期→当] -10÷130＝-7.7% <span className="text-red-500">(低下)</span></p>
      </div>
    )
  },
  {
    id: 13,
    title: "問題 13 損益分岐点分析（CVPの基本性質）",
    year: "令和3年 第12問",
    type: "CVP分析",
    context: "損益分岐点分析（CVP）に関する記述として、概念・公式上最も適切な性質を示す選択肢はどれか。",
    hasTables: false,
    options: [
      { id: "1", text: "安全余裕率は、損益分岐点比率の逆数である。" },
      { id: "2", text: "損益分岐点売上高は、固定費を変動費率で除して求められる。" },
      { id: "3", text: "損益分岐点比率は小さいほど赤字になるリスクが低下するため好ましい。" },
      { id: "4", text: "目標利益達成のための売上高は、損益分岐点売上高に目標利益を加算して求められる。" }
    ],
    answer: "3",
    explanation: (
      <div className="space-y-1 text-xs md:text-sm">
        <p>損益分岐点比率は、実際の売上に対する分岐点位置の割合なので、<strong>値が小さいほど損益安全クッションが厚く、赤字リスクが低い</strong>ため適切です（ウが正解）。</p>
        <p className="text-gray-500 text-xs">※安全余裕率＝1－損益分岐点比率の関係です。逆数ではありません。</p>
      </div>
    )
  },
  {
    id: 14,
    title: "問題 14 直接原価計算による営業利益",
    year: "令和4年 第12問（設問1）",
    type: "計算問題",
    context: "下記の原価等資料（単価1,000円、販売量800個など）に基づき、直接原価計算上の営業利益を求めよ。",
    hasTables: true,
    tables: <TableR4P12 />,
    options: [
      { id: "1", text: "30,000円" },
      { id: "2", text: "0円" },
      { id: "3", text: "70,000円" },
      { id: "4", text: "110,000円" }
    ],
    answer: "3",
    explanation: (
      <div className="space-y-1 text-xs md:text-sm">
        <p>・売上高 ＝ 1,000円 × 800個 ＝ 800,000円</p>
        <p>・総変動費 ＝ (240+160+100+100) × 800 ＝ 480,000円</p>
        <p>・総固定費 ＝ 200,000 ＋ 50,000 ＝ 250,000円</p>
        <p className="font-bold text-blue-700">営業利益 ＝ 800,000 － 480,000 － 250,000 ＝ 70,000円</p>
      </div>
    )
  },
  {
    id: 15,
    title: "問題 15 損益分岐点売上高の算出",
    year: "令和4年 第12問（設問2）",
    type: "計算問題",
    context: "下記の原価等資料に基づいて、この工場の「損益分岐点売上高」を算出しなさい。",
    hasTables: true,
    tables: <TableR4P12 />,
    options: [
      { id: "1", text: "400,000円" },
      { id: "2", text: "500,000円" },
      { id: "3", text: "625,000円" },
      { id: "4", text: "800,000円" }
    ],
    answer: "3",
    explanation: (
      <div className="space-y-1 text-xs md:text-sm">
        <p>・変動費率 ＝ 480,000 ÷ 800,000 ＝ 60% (0.6)</p>
        <p>・損益分岐点売上高 ＝ 固定費 250,000 ÷ (1 － 0.6) ＝ 250,000 ÷ 0.4 ＝ <strong>625,000円</strong></p>
      </div>
    )
  },
  {
    id: 16,
    title: "問題 16 安全余裕率の計算（複合情報）",
    year: "平成25年 第8問",
    type: "計算問題",
    context: "A社の売上高20,000千円、費用は以下の通りであった（一般管理費はすべて固定費）。この時の安全余裕率を求めよ。\n\n・変動製造費用：5,000千円\n・固定製造費用：9,000千円\n・変動販売費：3,000千円\n・固定販売費：800千円\n・一般管理費：1,000千円",
    hasTables: false,
    options: [
      { id: "1", text: "10.0 ％" },
      { id: "2", text: "10.9 ％" },
      { id: "3", text: "25.0 ％" },
      { id: "4", text: "28.0 ％" }
    ],
    answer: "1",
    explanation: (
      <div className="space-y-1 text-xs md:text-sm">
        <p>1. 総変動費 ＝ 5,000 ＋ 3,000 ＝ 8,000千円 ⇒ 変動費率 ＝ 8,000 ÷ 20,000 ＝ 0.4</p>
        <p>2. 総固定費 ＝ 9,000 ＋ 800 ＋ 1,000 ＝ 10,800千円</p>
        <p>3. 分岐点売上 ＝ 10,800 ÷ (1 － 0.4) ＝ 18,000千円</p>
        <p>4. 安全余裕率 ＝ (20,000 － 18,000) ÷ 20,000 × 100 ＝ <strong>10.0%</strong></p>
      </div>
    )
  },
  {
    id: 17,
    title: "問題 17 今期の損益分岐点売上高",
    year: "平成27年 第10問（設問1）",
    type: "計算問題",
    context: "下記の要約損益計算書に基づいて、今期の損益分岐点売上高として最も適切なものを求めよ。",
    hasTables: true,
    tables: <TableH27P10 />,
    options: [
      { id: "1", text: "12,000 千円" },
      { id: "2", text: "16,400 千円" },
      { id: "3", text: "18,000 千円" },
      { id: "4", text: "20,000 千円" }
    ],
    answer: "4",
    explanation: (
      <div className="space-y-1 text-xs md:text-sm">
        <p>・今期の変動費率 ＝ 15,400 ÷ 28,000 ＝ 0.55</p>
        <p>・分岐点売上高 ＝ 9,000 ÷ (1 － 0.55) ＝ 9,000 ÷ 0.45 ＝ <strong>20,000千円</strong></p>
      </div>
    )
  },
  {
    id: 18,
    title: "問題 18 損益分岐点比率の要因分析",
    year: "平成27年 第10問（設問2）",
    type: "CVP分析",
    context: "下記の要約損益計算書における前期と今期のデータ比較から、収益性（損益分岐点比率）に関する記述として最も適切な説明を選べ。",
    hasTables: true,
    tables: <TableH27P10 />,
    options: [
      { id: "1", text: "損益分岐点比率が前期よりも悪化したのは、固定費の増加による。" },
      { id: "2", text: "損益分岐点比率が前期よりも悪化したのは、変動費率の低下による。" },
      { id: "3", text: "損益分岐点比率が前期よりも改善されたのは、固定費の増加による。" },
      { id: "4", text: "損益分岐点比率が前期よりも改善されたのは、変動費率の低下による。" }
    ],
    answer: "4",
    explanation: (
      <div className="space-y-1 text-xs md:text-sm">
        <p>前期の分岐点比率は75.0%、今期は71.4%に低下しているため【改善】。その主要因は、前期の変動費率0.60から今期0.55へと<strong>変動費率が低下したこと</strong>によります。</p>
      </div>
    )
  },
  {
    id: 19,
    title: "問題 19 当期の損益分岐点売上高（選択利用）",
    year: "令和2年 第21問",
    type: "計算問題",
    context: "G社の要約PLデータ（当期売上2,400万円、変動費960万円、固定費1,200万円）より当期の損益分岐点売上高を算出せよ。",
    hasTables: true,
    tables: (
      <div className="my-3 text-xs md:text-sm">
        <table className="w-full text-left border border-gray-200 bg-white">
          <thead><tr className="bg-gray-100 font-bold border-b"><th className="p-2" colSpan="2">当期 損益計算書要約（単位：万円）</th></tr></thead>
          <tbody>
            <tr className="border-b"><td className="p-2 bg-gray-50">売上高</td><td className="p-2 text-right">2,400</td></tr>
            <tr className="border-b"><td className="p-2 bg-gray-50">変動費</td><td className="p-2 text-right">960</td></tr>
            <tr className="border-b"><td className="p-2 bg-gray-50">固定費</td><td className="p-2 text-right">1,200</td></tr>
            <tr className="bg-slate-50 font-bold"><td className="p-2">営業利益</td><td className="p-2 text-right">240</td></tr>
          </tbody>
        </table>
      </div>
    ),
    options: [
      { id: "1", text: "1,600万円" },
      { id: "2", text: "1,800万円" },
      { id: "3", text: "2,000万円" },
      { id: "4", text: "3,000万円" }
    ],
    answer: "3",
    explanation: (
      <div className="space-y-1 text-xs md:text-sm">
        <p>・当期変動費率 ＝ 960 ÷ 2,400 ＝ 40%</p>
        <p>・損益分岐点売上高 ＝ 1,200 ÷ (1 － 0.40) ＝ 1,200 ÷ 0.6 ＝ <strong>2,000万円</strong></p>
      </div>
    )
  },
  {
    id: 20,
    title: "問題 20 目標営業利益達成のための目標売上高",
    year: "平成30年 第11問（設問1）",
    type: "計算問題",
    context: "現行の当期損益計算書（売上240,000千円、固定費104,000千円、変動費96,000千円、変動費率40%）。次期の目標営業利益を55,000千円に設定した場合、達成に必要な目標売上高を算出しなさい。",
    hasTables: true,
    tables: (
      <div className="my-3 text-xs md:text-sm border rounded overflow-hidden bg-white">
        <table className="w-full text-left">
          <thead className="bg-gray-100 font-bold"><tr><th className="p-2" colSpan="2">当期損益計算書（参考）</th></tr></thead>
          <tbody>
            <tr className="border-b"><td className="p-2 bg-gray-50">売上高</td><td className="p-2">240,000 千円 （単価200円 × 1,200千個）</td></tr>
            <tr className="border-b"><td className="p-2 bg-gray-50">変動費</td><td className="p-2">96,000 千円 （1個あたり80円 × 1,200千個）</td></tr>
            <tr className="border-b"><td className="p-2 font-bold">貢献利益</td><td className="p-2 font-bold">144,000 千円</td></tr>
            <tr className="border-b"><td className="p-2 bg-gray-50">固定費</td><td className="p-2">104,000 千円</td></tr>
            <tr className="bg-slate-50 font-bold"><td className="p-2">営業利益</td><td className="p-2">40,000 千円</td></tr>
          </tbody>
        </table>
      </div>
    ),
    options: [
      { id: "1", text: "255,000千円" },
      { id: "2", text: "265,000千円" },
      { id: "3", text: "280,000千円" },
      { id: "4", text: "330,000千円" }
    ],
    answer: "2",
    explanation: (
      <div className="space-y-1 text-xs md:text-sm">
        <p><strong>目標売上高公式:</strong> (固定費 ＋ 目標利益) ÷ (1 － 変動費率)</p>
        <p>計算: (104,000 ＋ 55,000) ÷ (1 － 0.40) ＝ 159,000 ÷ 0.6 ＝ <strong>265,000千円</strong></p>
      </div>
    )
  },
  {
    id: 21,
    title: "問題 21 利益計画と多要素シミュレーション",
    year: "平成30年 第11問（設問2）",
    type: "シミュレーション",
    context: "当期データ（単価200円、1個当たり変動費80円、固定費104,000千円）から、次期計画で固定費を2,000千円削減し、販売価格を190円に引き下げる案を検討している。数量が1,400千個へ増加すると予測される場合、次期予想営業利益を求めよ。",
    hasTables: false,
    options: [
      { id: "1", text: "52,000千円" },
      { id: "2", text: "57,600千円" },
      { id: "3", text: "68,000千円" },
      { id: "4", text: "72,800千円" }
    ],
    answer: "1",
    explanation: (
      <div className="space-y-1 text-xs md:text-sm">
        <p>・新売上高 ＝ 190円 × 1,400千個 ＝ 266,000千円</p>
        <p>・新変動費 ＝ 80円 × 1,400千個 ＝ 112,000千円</p>
        <p>・新固定費 ＝ 104,000 － 2,000 ＝ 102,000千円</p>
        <p className="font-bold text-blue-700">予想営業利益 ＝ 266,000 － (112,000 ＋ 102,000) ＝ 52,000千円</p>
        <p className="text-xs text-red-500">⚠注意: 単価下落のため、元の変動費率40%のまま計算するとミスリードされます（1個当り原価80円を固定値として扱います）。</p>
      </div>
    )
  }
];

export default function App() {
  // --- States ---
  const [userId, setUserId] = useState('');
  const [isAuth, setIsAuth] = useState(false);
  const [loading, setLoading] = useState(false);
  
  const [viewMode, setViewMode] = useState('menu'); // 'menu', 'quiz', 'history'
  const [selectedQuizMode, setSelectedQuizMode] = useState('all'); // 'all', 'wrong', 'review'
  
  const [filteredQuestions, setFilteredQuestions] = useState([]);
  const [currentQuizIdx, setCurrentQuizIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);

  // Sync Data Object
  const [userData, setUserData] = useState({
    wrongIds: [],
    reviewIds: [],
    historyLog: {}, // { qId: { state: 'correct'/'wrong', timestamp: 123 } }
    progressIndex: 0,
    progressMode: 'all'
  });
  
  const [resumePrompt, setResumePrompt] = useState(null);

  // --- Initial Sign in Trigger ---
  useEffect(() => {
    const initAuth = async () => {
      try {
        await signInAnonymously(auth);
        console.log("Firebase Anonymous Auth Success.");
      } catch (e) {
        console.error("Firebase auth critical error:", e);
      }
    };
    initAuth();
  }, []);

  // --- Load User Profile from Firestore ---
  const loadUserData = async (targetId) => {
    if (!targetId.trim()) return;
    setLoading(true);
    console.log(`Loading data for identifier: ${targetId}`);
    try {
      const docRef = doc(db, APP_ID, targetId.trim());
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        const data = docSnap.data();
        setUserData({
          wrongIds: data.wrongIds || [],
          reviewIds: data.reviewIds || [],
          historyLog: data.historyLog || {},
          progressIndex: data.progressIndex || 0,
          progressMode: data.progressMode || 'all'
        });
        console.log("Profile fetched completely:", data);
        
        if (data.progressIndex > 0) {
          setResumePrompt({
            index: data.progressIndex,
            mode: data.progressMode || 'all'
          });
        }
      } else {
        console.log("No existing profile found. Initiating placeholder template.");
        const emptyState = { wrongIds: [], reviewIds: [], historyLog: {}, progressIndex: 0, progressMode: 'all' };
        setUserData(emptyState);
      }
      setIsAuth(true);
    } catch (err) {
      console.error("Firestore retrieval error:", err);
    } finally {
      setLoading(false);
    }
  };

  // --- Save Application State to Cloud ---
  const pushStateToCloud = async (updatedState) => {
    if (!userId.trim()) return;
    try {
      const docRef = doc(db, APP_ID, userId.trim());
      await setDoc(docRef, updatedState, { merge: true });
      console.log("Cloud synchronized state update complete.");
    } catch (e) {
      console.error("Cloud synchronization critically failed:", e);
    }
  };

  // --- Quiz Initialization Logic ---
  const startQuizFlow = (mode, useResumeIdx = null) => {
    console.log(`Initializing quiz pipeline. Target Mode: ${mode}`);
    let list = [...QUESTIONS_DATA];
    if (mode === 'wrong') {
      list = QUESTIONS_DATA.filter(q => userData.wrongIds.includes(q.id));
    } else if (mode === 'review') {
      list = QUESTIONS_DATA.filter(q => userData.reviewIds.includes(q.id));
    }

    if (list.length === 0) {
      alert("該当する問題がありません。別モードを選択してください。");
      return;
    }

    setFilteredQuestions(list);
    setSelectedQuizMode(mode);
    
    const targetIdx = useResumeIdx !== null && useResumeIdx < list.length ? useResumeIdx : 0;
    setCurrentQuizIdx(targetIdx);
    setSelectedOpt(null);
    setIsAnswered(false);
    setViewMode('quiz');
  };

  // --- Answer Processing Action ---
  const handleOptionClick = async (optId) => {
    if (isAnswered) return;
    setSelectedOpt(optId);
    setIsAnswered(true);

    const activeQuestion = filteredQuestions[currentQuizIdx];
    const isCorrect = String(optId) === String(activeQuestion.answer);

    // Immutable state transform cloning
    let nextWrongIds = [...userData.wrongIds];
    if (isCorrect) {
      nextWrongIds = nextWrongIds.filter(id => id !== activeQuestion.id);
    } else {
      if (!nextWrongIds.includes(activeQuestion.id)) {
        nextWrongIds.push(activeQuestion.id);
      }
    }

    const nextHistoryLog = {
      ...userData.historyLog,
      [activeQuestion.id]: {
        state: isCorrect ? 'correct' : 'wrong',
        timestamp: Date.now()
      }
    };

    const nextProgressIdx = currentQuizIdx + 1;
    const isLastQuestion = nextProgressIdx >= filteredQuestions.length;
    const finalStoredProgressIdx = isLastQuestion ? 0 : nextProgressIdx;

    const updated = {
      ...userData,
      wrongIds: nextWrongIds,
      historyLog: nextHistoryLog,
      progressIndex: finalStoredProgressIdx,
      progressMode: selectedQuizMode
    };

    setUserData(updated);
    await pushStateToCloud(updated);
  };

  // --- Toggle Review Bookmark State ---
  const toggleReviewFlag = async (qId) => {
    let nextReviewFlags = [...userData.reviewIds];
    if (nextReviewFlags.includes(qId)) {
      nextReviewFlags = nextReviewFlags.filter(id => id !== qId);
    } else {
      nextReviewFlags.push(qId);
    }

    const updated = {
      ...userData,
      reviewIds: nextReviewFlags
    };
    setUserData(updated);
    await pushStateToCloud(updated);
  };

  // --- Navigation Controls ---
  const advanceQuizOrExit = async () => {
    const nextIdx = currentQuizIdx + 1;
    if (nextIdx < filteredQuestions.length) {
      setCurrentQuizIdx(nextIdx);
      setSelectedOpt(null);
      setIsAnswered(false);
    } else {
      console.log("Quiz completed. Resetting session parameters.");
      const updated = { ...userData, progressIndex: 0 };
      setUserData(updated);
      await pushStateToCloud(updated);
      setViewMode('menu');
    }
  };

  const manualInterruptSave = async () => {
    console.log(`Manual termination request. Saving track index: ${currentQuizIdx}`);
    const updated = {
      ...userData,
      progressIndex: currentQuizIdx,
      progressMode: selectedQuizMode
    };
    setUserData(updated);
    await pushStateToCloud(updated);
    setViewMode('menu');
  };

  // --- Metric Charts Compilation Data ---
  const computeChartData = () => {
    return QUESTIONS_DATA.map(q => {
      const log = userData.historyLog[q.id];
      return {
        name: `問${q.id}`,
        正解: log && log.state === 'correct' ? 1 : 0,
        不正解: log && log.state === 'wrong' ? 1 : 0,
        未解答: !log ? 1 : 0
      };
    });
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-slate-50 font-sans">
        <RefreshCw className="w-12 h-12 text-indigo-600 animate-spin mb-4" />
        <p className="text-slate-600 font-medium">クラウド同期データをロード中...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans antialiased">
      {/* Top Banner Header Nav */}
      <header className="bg-indigo-900 text-white shadow-md">
        <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Award className="w-6 h-6 text-yellow-400" />
            <span className="font-bold tracking-tight text-sm md:text-base">中小企業診断士 過去問選定演習 [経営分析]</span>
          </div>
          {isAuth && (
            <div className="flex items-center space-x-3 text-xs">
              <span className="bg-indigo-800 px-2 py-1 rounded text-slate-300">ID: {userId}</span>
              <button 
                onClick={() => { setViewMode('menu'); setResumePrompt(null); }} 
                className="hover:text-slate-300 flex items-center p-1"
              >
                <Home className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </header>

      <main className="max-w-4xl mx-auto p-4">
        {/* VIEW 1: GATEWAY / AUTHENTICATION INTERFACE */}
        {!isAuth ? (
          <div className="max-w-md mx-auto mt-12 bg-white rounded-xl shadow-xl border border-slate-200 overflow-hidden">
            <div className="bg-gradient-to-r from-indigo-800 to-indigo-950 p-6 text-white text-center">
              <h2 className="text-xl font-bold">学習同期システム</h2>
              <p className="text-xs text-indigo-200 mt-1">共通の合言葉を入力することで複数端末間で進捗・履歴が完全に同期されます</p>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">同期用のユーザーIDまたは合言葉</label>
                <input 
                  type="text" 
                  value={userId}
                  onChange={(e) => setUserId(e.target.value)}
                  placeholder="例: my-studypass-2026" 
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                />
              </div>
              <button
                onClick={() => loadUserData(userId)}
                disabled={!userId.trim()}
                className="w-full bg-indigo-600 text-white py-2.5 rounded-lg font-bold hover:bg-indigo-700 transition disabled:opacity-50 flex items-center justify-center space-x-2 text-sm shadow"
              >
                <Play className="w-4 h-4" />
                <span>学習を開始する</span>
              </button>
            </div>
          </div>
        ) : null}

        {isAuth && viewMode === 'menu' && (
          <div className="space-y-6">
            {/* Session Recovery Prompt Callout */}
            {resumePrompt && (
              <div className="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-300 rounded-xl p-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-sm animate-pulse">
                <div className="flex items-start space-x-3">
                  <AlertCircle className="w-5 h-5 text-amber-600 mt-0.5 shrink-0" />
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">前回の学習中断データが見つかりました</h4>
                    <p className="text-xs text-slate-600 mt-0.5">
                      モード: <span className="font-semibold text-indigo-700">{resumePrompt.mode === 'all' ? 'すべての問題' : resumePrompt.mode === 'wrong' ? '前回不正解' : '要復習'}</span> 
                      (インデックス: {resumePrompt.index + 1}問目から再開可能)
                    </p>
                  </div>
                </div>
                <div className="flex space-x-2 w-full md:w-auto shrink-0">
                  <button
                    onClick={() => {
                      const mode = resumePrompt.mode;
                      const idx = resumePrompt.index;
                      setResumePrompt(null);
                      startQuizFlow(mode, idx);
                    }}
                    className="flex-1 md:flex-none bg-amber-600 text-white px-3 py-1.5 rounded-lg text-xs font-bold hover:bg-amber-700 shadow-sm transition"
                  >
                    続きから再開
                  </button>
                  <button
                    onClick={async () => {
                      setResumePrompt(null);
                      const cleared = { ...userData, progressIndex: 0 };
                      setUserData(cleared);
                      await pushStateToCloud(cleared);
                    }}
                    className="flex-1 md:flex-none bg-white text-slate-600 border border-slate-300 px-3 py-1.5 rounded-lg text-xs font-medium hover:bg-slate-100 transition"
                  >
                    最初から
                  </button>
                </div>
              </div>
            )}

            {/* Main Selection Dashboard */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between">
                <div>
                  <div className="bg-blue-50 text-blue-700 font-bold text-xs px-2.5 py-1 rounded-full w-max">全問演習</div>
                  <h3 className="font-bold text-lg text-slate-900 mt-2">すべての問題</h3>
                  <p className="text-xs text-slate-500 mt-1">収録されている全21問の過去問題セットを最初からシームレスに走破します。</p>
                </div>
                <button 
                  onClick={() => startQuizFlow('all')}
                  className="mt-4 w-full bg-slate-900 hover:bg-slate-800 text-white py-2 rounded-lg text-xs font-bold transition flex items-center justify-center space-x-1"
                >
                  <span>選択する</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between">
                <div>
                  <div className="bg-red-50 text-red-700 font-bold text-xs px-2.5 py-1 rounded-full w-max">弱点克服</div>
                  <h3 className="font-bold text-lg text-slate-900 mt-2">前回不正解の問題</h3>
                  <p className="text-xs text-slate-500 mt-1">過去に間違えた問題のみをソート。現在の該当件数: <span className="font-bold text-red-600">{userData.wrongIds.length}問</span></p>
                </div>
                <button 
                  onClick={() => startQuizFlow('wrong')}
                  disabled={userData.wrongIds.length === 0}
                  className="mt-4 w-full bg-red-600 hover:bg-red-700 text-white py-2 rounded-lg text-xs font-bold transition disabled:opacity-40 flex items-center justify-center space-x-1"
                >
                  <span>選択する</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between">
                <div>
                  <div className="bg-amber-50 text-amber-700 font-bold text-xs px-2.5 py-1 rounded-full w-max">集中マーク</div>
                  <h3 className="font-bold text-lg text-slate-900 mt-2">要復習の問題</h3>
                  <p className="text-xs text-slate-500 mt-1">重要ブックマークした固定問題を重点学習。現在の該当件数: <span className="font-bold text-amber-600">{userData.reviewIds.length}問</span></p>
                </div>
                <button 
                  onClick={() => startQuizFlow('review')}
                  disabled={userData.reviewIds.length === 0}
                  className="mt-4 w-full bg-amber-500 hover:bg-amber-600 text-white py-2 rounded-lg text-xs font-bold transition disabled:opacity-40 flex items-center justify-center space-x-1"
                >
                  <span>選択する</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Dashboard Visual Analytics Dashboard View */}
            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
              <div className="flex items-center justify-between mb-4 border-b border-slate-100 pb-3">
                <div className="flex items-center space-x-2">
                  <List className="w-5 h-5 text-indigo-600" />
                  <h3 className="font-bold text-base text-slate-900">リアルタイム進捗ステータス・アナリティクス</h3>
                </div>
                <button
                  onClick={() => setViewMode('history')}
                  className="text-xs text-indigo-600 font-semibold hover:underline"
                >
                  詳細ログ・履歴一覧を表示
                </button>
              </div>
              
              <div className="h-64 w-full text-xs">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={computeChartData()} margin={{ top: 10, right: 10, left: -20, bottom: 5 }}>
                    <XAxis dataKey="name" tickLine={false} />
                    <YAxis domain={[0, 1]} ticks={[0, 1]} />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="正解" stackId="a" fill="#16a34a" />
                    <Bar dataKey="不正解" stackId="a" fill="#dc2626" />
                    <Bar dataKey="未解答" stackId="a" fill="#cbd5e1" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )}

        {/* VIEW 2: ACTIVE QUIZ PROCESSING STATION */}
        {isAuth && viewMode === 'quiz' && filteredQuestions.length > 0 && (
          <div className="space-y-4">
            {/* Quiz Top Action Context Bar */}
            <div className="flex items-center justify-between bg-white px-4 py-2 rounded-xl border border-slate-200 shadow-sm text-xs">
              <span className="text-slate-500 font-medium">出題モード: <span className="text-indigo-600 font-bold">{selectedQuizMode === 'all' ? '全問' : selectedQuizMode === 'wrong' ? '誤答復習' : '要復習リスト'}</span></span>
              <span className="bg-slate-100 px-2.5 py-1 rounded-full font-bold text-slate-700">進捗: {currentQuizIdx + 1} / {filteredQuestions.length} 問目</span>
              <button 
                onClick={manualInterruptSave}
                className="text-slate-500 hover:text-red-600 font-semibold"
              >
                中断してメニューへ
              </button>
            </div>

            {/* Core Question Node Box */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-md p-5 md:p-6 space-y-4">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="bg-indigo-100 text-indigo-800 font-bold text-xs px-2 py-0.5 rounded">
                    {filteredQuestions[currentQuizIdx].year}
                  </span>
                  <span className="bg-slate-100 text-slate-600 text-xs px-2 py-0.5 rounded font-medium">
                    {filteredQuestions[currentQuizIdx].type}
                  </span>
                </div>
                <h2 className="text-base md:text-lg font-bold text-slate-900 mt-2">
                  {filteredQuestions[currentQuizIdx].title}
                </h2>
              </div>

              <p className="text-slate-700 text-xs md:text-sm leading-relaxed whitespace-pre-wrap bg-slate-50 p-3 rounded-lg border border-slate-100">
                {filteredQuestions[currentQuizIdx].context}
              </p>

              {/* Injected HTML Re-production Data tables */}
              {filteredQuestions[currentQuizIdx].hasTables && filteredQuestions[currentQuizIdx].tables}

              {/* Option Selector Stack */}
              <div className="space-y-2 mt-4">
                {filteredQuestions[currentQuizIdx].options.map((opt) => {
                  let optStyle = "border-slate-200 bg-white hover:bg-slate-50 text-slate-800";
                  if (isAnswered) {
                    const isCurrentOptCorrect = String(opt.id) === String(filteredQuestions[currentQuizIdx].answer);
                    if (isCurrentOptCorrect) {
                      optStyle = "border-green-500 bg-green-50 text-green-900 font-semibold";
                    } else if (String(selectedOpt) === String(opt.id)) {
                      optStyle = "border-red-500 bg-red-50 text-red-900";
                    } else {
                      optStyle = "border-slate-200 bg-slate-50 text-slate-400";
                    }
                  }

                  return (
                    <button
                      key={opt.id}
                      onClick={() => handleOptionClick(opt.id)}
                      disabled={isAnswered}
                      className={`w-full p-3.5 text-left text-xs md:text-sm rounded-xl border transition flex items-start space-x-3 shadow-sm ${optStyle}`}
                    >
                      <span className="bg-slate-100 text-slate-700 font-bold rounded-md w-5 h-5 flex items-center justify-center shrink-0 border border-slate-200 text-xs">
                        {opt.id}
                      </span>
                      <span className="leading-tight">{opt.text}</span>
                    </button>
                  );
                })}
              </div>

              {/* Dynamic Post-Answer Explanation Node Accordion */}
              {isAnswered && (
                <div className="mt-6 border-t border-slate-200 pt-5 space-y-4 bg-gradient-to-b from-white to-slate-50 -mx-5 -mb-5 p-5 rounded-b-xl">
                  <div className="flex items-center space-x-2">
                    {String(selectedOpt) === String(filteredQuestions[currentQuizIdx].answer) ? (
                      <div className="bg-green-100 text-green-700 px-3 py-1 rounded-full font-bold flex items-center text-xs space-x-1">
                        <Check className="w-3.5 h-3.5" />
                        <span>正解 正解オプション [{filteredQuestions[currentQuizIdx].answer}]</span>
                      </div>
                    ) : (
                      <div className="bg-red-100 text-red-700 px-3 py-1 rounded-full font-bold flex items-center text-xs space-x-1">
                        <X className="w-3.5 h-3.5" />
                        <span>不正解 正解オプション [{filteredQuestions[currentQuizIdx].answer}]</span>
                      </div>
                    )}

                    <button
                      onClick={() => toggleReviewFlag(filteredQuestions[currentQuizIdx].id)}
                      className={`ml-auto flex items-center space-x-1 px-3 py-1 rounded-full text-xs font-semibold transition ${
                        userData.reviewIds.includes(filteredQuestions[currentQuizIdx].id)
                          ? 'bg-amber-100 text-amber-700 border border-amber-300'
                          : 'bg-white text-slate-500 border border-slate-300 hover:bg-slate-100'
                      }`}
                    >
                      <Bookmark className="w-3.5 h-3.5" />
                      <span>{userData.reviewIds.includes(filteredQuestions[currentQuizIdx].id) ? '要復習マーク中' : '要復習にマーク'}</span>
                    </button>
                  </div>

                  <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-inner text-xs leading-relaxed">
                    <h4 className="font-bold text-slate-900 mb-1.5 text-xs md:text-sm">📝 解説ロジック：</h4>
                    {filteredQuestions[currentQuizIdx].explanation}
                  </div>

                  <button
                    onClick={advanceQuizOrExit}
                    className="w-full bg-slate-900 hover:bg-slate-800 text-white py-2.5 rounded-xl text-xs font-bold transition flex items-center justify-center space-x-1 shadow"
                  >
                    <span>{currentQuizIdx + 1 >= filteredQuestions.length ? 'リザルト・メニューに戻る' : '次の問題へ進む'}</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* VIEW 3: FULL COMPREHENSIVE LEARNING JOURNAL / DRILL LIST */}
        {isAuth && viewMode === 'history' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-base text-slate-900">解答履歴・網羅確認ステータス</h3>
              <button 
                onClick={() => setViewMode('menu')} 
                className="text-xs bg-slate-200 hover:bg-slate-300 text-slate-700 px-3 py-1.5 rounded-lg font-medium transition"
              >
                メニューへ戻る
              </button>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-100 text-slate-600 border-b border-slate-200 font-bold">
                    <th className="p-3">問題番号</th>
                    <th className="p-3">年度/設問</th>
                    <th className="p-3">前回のステータス</th>
                    <th className="p-3">要復習フラグ</th>
                  </tr>
                </thead>
                <tbody>
                  {QUESTIONS_DATA.map((q) => {
                    const status = userData.historyLog[q.id];
                    const isReview = userData.reviewIds.includes(q.id);
                    return (
                      <tr key={q.id} className="border-b border-slate-100 hover:bg-slate-50 transition">
                        <td className="p-3 font-semibold text-slate-900">{q.title}</td>
                        <td className="p-3 text-slate-500">{q.year}</td>
                        <td className="p-3">
                          {status ? (
                            status.state === 'correct' ? (
                              <span className="inline-flex items-center space-x-0.5 text-green-600 font-bold bg-green-50 px-2 py-0.5 rounded">
                                <Check className="w-3 h-3" /> <span>正解</span>
                              </span>
                            ) : (
                              <span className="inline-flex items-center space-x-0.5 text-red-600 font-bold bg-red-50 px-2 py-0.5 rounded">
                                <X className="w-3 h-3" /> <span>不正解</span>
                              </span>
                            )
                          ) : (
                            <span className="text-slate-400 italic">未着手</span>
                          )}
                        </td>
                        <td className="p-3">
                          {isReview ? (
                            <span className="inline-flex items-center space-x-0.5 text-amber-600 font-bold bg-amber-50 px-2 py-0.5 rounded">
                              <Bookmark className="w-3 h-3 fill-amber-500" /> <span>対象</span>
                            </span>
                          ) : (
                            <span className="text-slate-300">-</span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}