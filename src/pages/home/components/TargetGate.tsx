export default function TargetGate() {
  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-black text-center mb-4 text-gray-900">
          あなたはどちらですか?
        </h2>
        <p className="text-xl text-center text-gray-600 mb-12">
          最適なプログラムをご提案します
        </p>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          <div className="bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-all p-8 border-2 border-blue-100 hover:border-blue-400 cursor-pointer group">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                <i className="ri-building-line text-3xl text-white"></i>
              </div>
              <h3 className="text-2xl font-bold text-gray-900">
                企業・組織で<br />新規事業を創りたい
              </h3>
            </div>

            <ul className="space-y-3 mb-8">
              <li className="flex items-start gap-3">
                <i className="ri-checkbox-circle-fill text-blue-600 text-xl mt-1"></i>
                <span className="text-gray-700">社内新規事業担当</span>
              </li>
              <li className="flex items-start gap-3">
                <i className="ri-checkbox-circle-fill text-blue-600 text-xl mt-1"></i>
                <span className="text-gray-700">経営企画・R&amp;D</span>
              </li>
              <li className="flex items-start gap-3">
                <i className="ri-checkbox-circle-fill text-blue-600 text-xl mt-1"></i>
                <span className="text-gray-700">DX推進・事業開発</span>
              </li>
            </ul>

            <div className="bg-blue-50 rounded-xl p-4 mb-6">
              <p className="text-sm text-gray-700 font-semibold flex items-start gap-2">
                <i className="ri-arrow-right-circle-fill text-blue-600 text-lg mt-0.5"></i>
                <span>経営陣を説得し、予算を獲得したい</span>
              </p>
            </div>

            <button className="w-full py-4 bg-blue-600 text-white rounded-xl font-bold text-lg hover:bg-blue-700 transition-all shadow-md hover:shadow-lg whitespace-nowrap">
              企業内起業家パスの詳細へ
              <i className="ri-arrow-right-line ml-2"></i>
            </button>
          </div>

          <div className="bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-all p-8 border-2 border-orange-100 hover:border-orange-400 cursor-pointer group">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 bg-orange-600 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                <i className="ri-rocket-line text-3xl text-white"></i>
              </div>
              <h3 className="text-2xl font-bold text-gray-900">
                自分の力で<br />事業を立ち上げたい
              </h3>
            </div>

            <ul className="space-y-3 mb-8">
              <li className="flex items-start gap-3">
                <i className="ri-checkbox-circle-fill text-orange-600 text-xl mt-1"></i>
                <span className="text-gray-700">起業準備中</span>
              </li>
              <li className="flex items-start gap-3">
                <i className="ri-checkbox-circle-fill text-orange-600 text-xl mt-1"></i>
                <span className="text-gray-700">資金調達を目指す</span>
              </li>
              <li className="flex items-start gap-3">
                <i className="ri-checkbox-circle-fill text-orange-600 text-xl mt-1"></i>
                <span className="text-gray-700">上場を視野に入れる</span>
              </li>
            </ul>

            <div className="bg-orange-50 rounded-xl p-4 mb-6">
              <p className="text-sm text-gray-700 font-semibold flex items-start gap-2">
                <i className="ri-arrow-right-circle-fill text-orange-600 text-lg mt-0.5"></i>
                <span>投資家から資金を調達したい</span>
              </p>
            </div>

            <button className="w-full py-4 bg-orange-600 text-white rounded-xl font-bold text-lg hover:bg-orange-700 transition-all shadow-md hover:shadow-lg whitespace-nowrap">
              創業者パスの詳細へ
              <i className="ri-arrow-right-line ml-2"></i>
            </button>
          </div>
        </div>

        <p className="text-center text-gray-600 mt-8 text-sm">
          ※どちらも最初の12週間は共通カリキュラムです
        </p>
      </div>
    </section>
  );
}
