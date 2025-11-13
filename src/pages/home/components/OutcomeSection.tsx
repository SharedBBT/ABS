export default function OutcomeSection() {
  return (
    <section id="outcome" className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-black text-center mb-4 text-gray-900">
          ABSが、あなたの「壁」を「武器」に変える。
        </h2>
        <p className="text-xl text-center text-gray-600 mb-16">
          プログラム修了後、あなたはこう変わっている
        </p>

        <div className="space-y-16">
          <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center">
                <span className="text-white font-black text-2xl">1</span>
              </div>
              <div>
                <h3 className="text-3xl font-black text-gray-900">Stage 1: LAUNCH 修了時</h3>
                <p className="text-gray-600">12週間後</p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-6">
                <div className="flex items-center gap-2 mb-4">
                  <i className="ri-building-line text-2xl text-blue-600"></i>
                  <h4 className="text-xl font-bold text-gray-900">企業内起業家</h4>
                </div>
                <div className="space-y-4">
                  <div className="bg-white rounded-xl p-4 border-l-4 border-red-400">
                    <p className="text-sm font-semibold text-gray-500 mb-2">Before</p>
                    <p className="text-gray-700">「また会議で却下された…どうすれば経営陣を説得できるんだろう」</p>
                  </div>
                  <div className="bg-white rounded-xl p-4 border-l-4 border-green-500">
                    <p className="text-sm font-semibold text-gray-500 mb-2">After</p>
                    <p className="text-gray-700">経営会議で<strong className="text-blue-600">「予算1億円（プレシード）」の承認を獲得</strong>。「データがあるので反論できない」と評価され、事業化の第一歩を踏み出せる。</p>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-2xl p-6">
                <div className="flex items-center gap-2 mb-4">
                  <i className="ri-rocket-line text-2xl text-orange-600"></i>
                  <h4 className="text-xl font-bold text-gray-900">創業者</h4>
                </div>
                <div className="space-y-4">
                  <div className="bg-white rounded-xl p-4 border-l-4 border-red-400">
                    <p className="text-sm font-semibold text-gray-500 mb-2">Before</p>
                    <p className="text-gray-700">「ピッチで10社に断られた…俺のアイデア、ダメなのか?」</p>
                  </div>
                  <div className="bg-white rounded-xl p-4 border-l-4 border-green-500">
                    <p className="text-sm font-semibold text-gray-500 mb-2">After</p>
                    <p className="text-gray-700">プレシードラウンドで<strong className="text-orange-600">5,000万円の調達に成功</strong>。「顧客の課題を深く理解している」とエンジェル投資家から評価される。</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-16 h-16 bg-green-600 rounded-2xl flex items-center justify-center">
                <span className="text-white font-black text-2xl">2</span>
              </div>
              <div>
                <h3 className="text-3xl font-black text-gray-900">Stage 2: ACCELERATION 修了時</h3>
                <p className="text-gray-600">24週間後</p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-6">
                <div className="flex items-center gap-2 mb-4">
                  <i className="ri-building-line text-2xl text-blue-600"></i>
                  <h4 className="text-xl font-bold text-gray-900">企業内起業家</h4>
                </div>
                <div className="space-y-4">
                  <div className="bg-white rounded-xl p-4 border-l-4 border-red-400">
                    <p className="text-sm font-semibold text-gray-500 mb-2">Before</p>
                    <p className="text-gray-700">「事業は立ち上がったが、赤字続きで『いつ辞めるんだ』と圧力を受けている」</p>
                  </div>
                  <div className="bg-white rounded-xl p-4 border-l-4 border-green-500">
                    <p className="text-sm font-semibold text-gray-500 mb-2">After</p>
                    <p className="text-gray-700"><strong className="text-blue-600">「LTV/CAC &gt; 3」の経済性を証明</strong>し、本格予算の獲得に成功。社内で「稼げる事業部」として認知され始める。</p>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-2xl p-6">
                <div className="flex items-center gap-2 mb-4">
                  <i className="ri-rocket-line text-2xl text-orange-600"></i>
                  <h4 className="text-xl font-bold text-gray-900">創業者</h4>
                </div>
                <div className="space-y-4">
                  <div className="bg-white rounded-xl p-4 border-l-4 border-red-400">
                    <p className="text-sm font-semibold text-gray-500 mb-2">Before</p>
                    <p className="text-gray-700">「ユーザーはいるが、PMF（プロダクトマーケットフィット）せず、資金が尽きそうだ」</p>
                  </div>
                  <div className="bg-white rounded-xl p-4 border-l-4 border-green-500">
                    <p className="text-sm font-semibold text-gray-500 mb-2">After</p>
                    <p className="text-gray-700">AARRR指標を改善し、<strong className="text-orange-600">PMFを達成。シードラウンドで2億円を調達</strong>し、本格的なグロースフェーズに移行する。</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-16 h-16 bg-purple-600 rounded-2xl flex items-center justify-center">
                <span className="text-white font-black text-2xl">3</span>
              </div>
              <div>
                <h3 className="text-3xl font-black text-gray-900">Stage 3: SCALE 修了時</h3>
                <p className="text-gray-600">36週間後</p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-6">
                <div className="flex items-center gap-2 mb-4">
                  <i className="ri-building-line text-2xl text-blue-600"></i>
                  <h4 className="text-xl font-bold text-gray-900">企業内起業家</h4>
                </div>
                <div className="space-y-4">
                  <div className="bg-white rounded-xl p-4 border-l-4 border-red-400">
                    <p className="text-sm font-semibold text-gray-500 mb-2">Before</p>
                    <p className="text-gray-700">「事業は好調だが、俗人化。自分が倒れたら終わる。どう組織化すれば…」</p>
                  </div>
                  <div className="bg-white rounded-xl p-4 border-l-4 border-green-500">
                    <p className="text-sm font-semibold text-gray-500 mb-2">After</p>
                    <p className="text-gray-700"><strong className="text-blue-600">事業部門化（スピンアウト）に成功</strong>。採用・KPI・オペレーションの「仕組み」を構築し、自走する組織のトップに就任する。</p>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-2xl p-6">
                <div className="flex items-center gap-2 mb-4">
                  <i className="ri-rocket-line text-2xl text-orange-600"></i>
                  <h4 className="text-xl font-bold text-gray-900">創業者</h4>
                </div>
                <div className="space-y-4">
                  <div className="bg-white rounded-xl p-4 border-l-4 border-red-400">
                    <p className="text-sm font-semibold text-gray-500 mb-2">Before</p>
                    <p className="text-gray-700">「社員は15人。だが、組織がぐちゃぐちゃで成長が鈍化。シリーズAの壁が越えられない」</p>
                  </div>
                  <div className="bg-white rounded-xl p-4 border-l-4 border-green-500">
                    <p className="text-sm font-semibold text-gray-500 mb-2">After</p>
                    <p className="text-gray-700"><strong className="text-orange-600">シリーズAで10億円を調達</strong>。精緻な財務モデルとガバナンスを構築し、IPO（上場）を現実的なマイルストーンとして語れるようになる。</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
