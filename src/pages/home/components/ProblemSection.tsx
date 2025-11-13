export default function ProblemSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-black text-center mb-4 text-gray-900">
          こんな「壁」にぶつかっていませんか?
        </h2>
        <p className="text-xl text-center text-gray-600 mb-16">
          多くの挑戦者が直面する課題を、ABSが解決します
        </p>

        <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-3xl p-8 shadow-lg">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center">
                <i className="ri-building-line text-2xl text-white"></i>
              </div>
              <h3 className="text-2xl font-bold text-gray-900">企業内新規事業担当者の悩み</h3>
            </div>

            <div className="bg-white rounded-2xl p-6 mb-6 shadow-md">
              <p className="text-lg text-gray-800 font-semibold mb-4 leading-relaxed">
                「アイデアはある、市場調査もしてみた、でも、<strong className="text-blue-600">経営陣が首を縦に振らない</strong>…」
              </p>
            </div>

            <ul className="space-y-4">
              <li className="flex items-start gap-3 bg-white rounded-xl p-4 shadow-sm">
                <i className="ri-close-circle-fill text-red-500 text-xl mt-1"></i>
                <span className="text-gray-700">社内に前例がないため、稟議が通らない…</span>
              </li>
              <li className="flex items-start gap-3 bg-white rounded-xl p-4 shadow-sm">
                <i className="ri-close-circle-fill text-red-500 text-xl mt-1"></i>
                <span className="text-gray-700">ROI（投資対効果）の試算を求められるが、方法が分からない…</span>
              </li>
              <li className="flex items-start gap-3 bg-white rounded-xl p-4 shadow-sm">
                <i className="ri-close-circle-fill text-red-500 text-xl mt-1"></i>
                <span className="text-gray-700">「アイデアが小さいなあ」と言われる…</span>
              </li>
              <li className="flex items-start gap-3 bg-white rounded-xl p-4 shadow-sm">
                <i className="ri-close-circle-fill text-red-500 text-xl mt-1"></i>
                <span className="text-gray-700">事業計画書の「説得力」が根本的に足りないと感じる…</span>
              </li>
            </ul>

            <div className="mt-8 bg-blue-600 text-white rounded-2xl p-6">
              <p className="flex items-start gap-3">
                <i className="ri-lightbulb-flash-fill text-2xl text-yellow-400 mt-1"></i>
                <span className="font-semibold">
                  ABSなら、経営陣が納得する<strong>「データに基づく事業計画」</strong>の作り方を学べます。
                </span>
              </p>
            </div>
          </div>

          <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-3xl p-8 shadow-lg">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-orange-600 rounded-xl flex items-center justify-center">
                <i className="ri-rocket-line text-2xl text-white"></i>
              </div>
              <h3 className="text-2xl font-bold text-gray-900">起業家・起業準備中の方の悩み</h3>
            </div>

            <div className="bg-white rounded-2xl p-6 mb-6 shadow-md">
              <p className="text-lg text-gray-800 font-semibold mb-4 leading-relaxed">
                「情熱もアイデアもある。でも、<strong className="text-orange-600">投資家が話を聞いてくれない</strong>…」
              </p>
            </div>

            <ul className="space-y-4">
              <li className="flex items-start gap-3 bg-white rounded-xl p-4 shadow-sm">
                <i className="ri-close-circle-fill text-red-500 text-xl mt-1"></i>
                <span className="text-gray-700">ピッチで「で、いくら儲かるの?」と聞かれ、答えに詰まる…</span>
              </li>
              <li className="flex items-start gap-3 bg-white rounded-xl p-4 shadow-sm">
                <i className="ri-close-circle-fill text-red-500 text-xl mt-1"></i>
                <span className="text-gray-700">競合分析が甘く、「なぜあなたが勝てるのか?」を説明できない…</span>
              </li>
              <li className="flex items-start gap-3 bg-white rounded-xl p-4 shadow-sm">
                <i className="ri-close-circle-fill text-red-500 text-xl mt-1"></i>
                <span className="text-gray-700">資本政策が分からず、創業者の持株比率で失敗しそう…</span>
              </li>
              <li className="flex items-start gap-3 bg-white rounded-xl p-4 shadow-sm">
                <i className="ri-close-circle-fill text-red-500 text-xl mt-1"></i>
                <span className="text-gray-700">「誰に相談すればいいのか」すら分からず、深夜まで一人で悩んでいる…</span>
              </li>
            </ul>

            <div className="mt-8 bg-orange-600 text-white rounded-2xl p-6">
              <p className="flex items-start gap-3">
                <i className="ri-lightbulb-flash-fill text-2xl text-yellow-400 mt-1"></i>
                <span className="font-semibold">
                  ABSなら、16社を上場させた<strong>「VCが投資したくなるプロトタイプ・MVP・事業計画」</strong>の作り方を学べます。
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
