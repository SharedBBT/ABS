export default function ProgramOverview() {
  return (
    <section id="programs" className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-black text-center mb-4 text-gray-900">
          事業創造のコア「OS」と、<br className="md:hidden" />ゴールに応じた専門パス
        </h2>
        <p className="text-xl text-center text-gray-600 mb-16 max-w-4xl mx-auto leading-relaxed">
          ABSのカリキュラムは、創業者（Founder）と企業内起業家（Intrapreneur）が共に学ぶ<strong className="text-blue-600">「コアパス（80%）」</strong>と、それぞれのゴールに特化した<strong className="text-orange-600">「専門パス（20%）」</strong>で構成されています。
        </p>

        <div className="grid md:grid-cols-2 gap-8 mb-16 max-w-5xl mx-auto">
          <div className="bg-gradient-to-br from-blue-600 to-blue-800 text-white rounded-3xl p-8 shadow-xl">
            <div className="text-6xl font-black mb-4">80%</div>
            <h3 className="text-3xl font-bold mb-4">COMMON 共通OS</h3>
            <p className="text-blue-100 leading-relaxed mb-6">
              事業創造の「本質」は、立場に関わらず同じ。顧客の「本質的課題」を発見し、勝つための「戦略（KFS）」を定義し、MVPで「データ」を証明し、PMFを「数値化」する。
            </p>
            <p className="font-semibold text-lg">
              この事業創造の「OS」は、16社の上場実績に裏付けられた、すべての挑戦者に共通の「勝ち方の定石」です。
            </p>
          </div>

          <div className="bg-gradient-to-br from-orange-600 to-orange-800 text-white rounded-3xl p-8 shadow-xl">
            <div className="text-6xl font-black mb-4">20%</div>
            <h3 className="text-3xl font-bold mb-4">SPECIALIZED 専門パス</h3>
            <p className="text-orange-100 leading-relaxed mb-6">
              なぜ20%を分岐させるのか? それは、企業と企業内新規事業では最終的に獲得すべき<strong>「リソース」と、そのための「専門言語」</strong>が異なるからです。
            </p>
            <div className="space-y-4">
              <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4">
                <p className="font-bold mb-1">Founder Path</p>
                <p className="text-sm text-orange-100">外部資金（エクイティ）を獲得する</p>
              </div>
              <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4">
                <p className="font-bold mb-1">Intrapreneur Path</p>
                <p className="text-sm text-orange-100">内部資源（予算・人材）を獲得する</p>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-12">
          <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 border-2 border-blue-200">
            <div className="flex flex-col md:flex-row items-start gap-6 mb-8">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl flex items-center justify-center flex-shrink-0">
                <span className="text-white font-black text-3xl">1</span>
              </div>
              <div className="flex-1">
                <div className="text-sm font-bold text-blue-600 mb-2">Stage 1: LAUNCH (W1-12)</div>
                <h3 className="text-3xl font-black text-gray-900 mb-3">
                  12週間で、投資家/経営陣が「YES」と言う<br />
                  「検証済みの事業」を完成させる。
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  最初の12週間（約3ヶ月）で、ビジョン構築から戦略策定、MVP（最小実用製品）開発、そしてCVR（コンバージョン率）測定まで、事業創造の「OS」を全員にインストールします。
                </p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div className="bg-blue-50 rounded-2xl p-6">
                <h4 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <i className="ri-user-line text-blue-600"></i>
                  対象者
                </h4>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li className="flex items-start gap-2">
                    <i className="ri-checkbox-circle-fill text-blue-600 mt-0.5"></i>
                    <span>企業・組織で新規事業を創る方</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <i className="ri-checkbox-circle-fill text-blue-600 mt-0.5"></i>
                    <span>自分で事業を立ち上げる方</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <i className="ri-checkbox-circle-fill text-blue-600 mt-0.5"></i>
                    <span>アイデアはあるが、何から手をつけるべきか分からない方</span>
                  </li>
                </ul>
              </div>

              <div className="bg-yellow-50 rounded-2xl p-6">
                <h4 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <i className="ri-trophy-line text-yellow-600"></i>
                  手に入る3つの武器
                </h4>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li className="flex items-start gap-2">
                    <i className="ri-star-fill text-yellow-600 mt-0.5"></i>
                    <span>ピッチデック（投資家/経営陣向け）</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <i className="ri-star-fill text-yellow-600 mt-0.5"></i>
                    <span>「顧客が欲しがる」証拠（トラクション）</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <i className="ri-star-fill text-yellow-600 mt-0.5"></i>
                    <span>触れる形のプロトタイプ（Figma）</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 border-2 border-green-200">
            <div className="flex flex-col md:flex-row items-start gap-6 mb-8">
              <div className="w-20 h-20 bg-gradient-to-br from-green-600 to-green-800 rounded-2xl flex items-center justify-center flex-shrink-0">
                <span className="text-white font-black text-3xl">2</span>
              </div>
              <div className="flex-1">
                <div className="text-sm font-bold text-green-600 mb-2">Stage 2: ACCELERATION (W13-24)</div>
                <h3 className="text-3xl font-black text-gray-900 mb-3">
                  12週間で、「事業」を<br />
                  「儲かる仕組み（PMF）」に変える。
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  PMF（プロダクトマーケットフィット）の測定、LTV/CAC（ユニットエコノミクス）の計算、グロースハックなど、事業を科学的にスケールさせる「共通言語（80%）」を学びます。
                </p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div className="bg-green-50 rounded-2xl p-6">
                <h4 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <i className="ri-user-line text-green-600"></i>
                  対象者
                </h4>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li className="flex items-start gap-2">
                    <i className="ri-checkbox-circle-fill text-green-600 mt-0.5"></i>
                    <span>Stage 1を修了した方</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <i className="ri-checkbox-circle-fill text-green-600 mt-0.5"></i>
                    <span>すでに検証済みMVPを持ち、PMFを目指している方</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <i className="ri-checkbox-circle-fill text-green-600 mt-0.5"></i>
                    <span>シード期の資金/予算獲得を目指す方</span>
                  </li>
                </ul>
              </div>

              <div className="bg-yellow-50 rounded-2xl p-6">
                <h4 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <i className="ri-trophy-line text-yellow-600"></i>
                  手に入る3つの武器
                </h4>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li className="flex items-start gap-2">
                    <i className="ri-star-fill text-yellow-600 mt-0.5"></i>
                    <span>PMF（AARRR）ダッシュボード</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <i className="ri-star-fill text-yellow-600 mt-0.5"></i>
                    <span>LTV/CAC &gt; 3 の経済性モデル</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <i className="ri-star-fill text-yellow-600 mt-0.5"></i>
                    <span>シード調達 / 本格予算獲得ピッチデック</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 border-2 border-purple-200">
            <div className="flex flex-col md:flex-row items-start gap-6 mb-8">
              <div className="w-20 h-20 bg-gradient-to-br from-purple-600 to-purple-800 rounded-2xl flex items-center justify-center flex-shrink-0">
                <span className="text-white font-black text-3xl">3</span>
              </div>
              <div className="flex-1">
                <div className="text-sm font-bold text-purple-600 mb-2">Stage 3: SCALE (W25-36)</div>
                <h3 className="text-3xl font-black text-gray-900 mb-3">
                  12週間で、「仕組み」を<br />
                  「スケールする組織」に変える。
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  シリーズA以降のスケールに必要なオペレーション、KPI管理、チームビルディングなど「共通言語（80%）」を学びます。
                </p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div className="bg-purple-50 rounded-2xl p-6">
                <h4 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <i className="ri-user-line text-purple-600"></i>
                  対象者
                </h4>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li className="flex items-start gap-2">
                    <i className="ri-checkbox-circle-fill text-purple-600 mt-0.5"></i>
                    <span>Stage 2を修了した方</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <i className="ri-checkbox-circle-fill text-purple-600 mt-0.5"></i>
                    <span>すでにPMFを達成し、事業を「10→100」にスケールさせたい方</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <i className="ri-checkbox-circle-fill text-purple-600 mt-0.5"></i>
                    <span>シリーズA / アーリー期の資金調達や、事業部門化を目指す方</span>
                  </li>
                </ul>
              </div>

              <div className="bg-yellow-50 rounded-2xl p-6">
                <h4 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <i className="ri-trophy-line text-yellow-600"></i>
                  手に入る3つの武器
                </h4>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li className="flex items-start gap-2">
                    <i className="ri-star-fill text-yellow-600 mt-0.5"></i>
                    <span>シリーズA / 中期経営計画ピッチデック</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <i className="ri-star-fill text-yellow-600 mt-0.5"></i>
                    <span>スケール可能な「オペレーション・プレイブック」</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <i className="ri-star-fill text-yellow-600 mt-0.5"></i>
                    <span>精緻化された財務モデルとガバナンスプラン</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center mt-12">
          <button className="px-10 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-bold text-lg hover:shadow-xl transition-all shadow-lg whitespace-nowrap">
            全36週の詳細なカリキュラムを見る
            <i className="ri-arrow-right-line ml-2"></i>
          </button>
        </div>
      </div>
    </section>
  );
}
