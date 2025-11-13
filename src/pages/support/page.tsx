import Header from '../home/components/Header';
import UrgencyBar from '../home/components/UrgencyBar';
import Footer from '../home/components/Footer';

export default function SupportPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <UrgencyBar />
      <Header />

      <main className="max-w-6xl mx-auto px-4 py-16">
        {/* Hero Section */}
        <div className="text-center mb-20">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            孤独な挑戦を、「組織戦」に変える。
          </h1>
          <p className="text-2xl text-blue-600 font-semibold mb-4">
            創業者と企業内起業家が融合する、ABSだけのフォロー体制
          </p>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            事業創造は「孤独な戦い」でした。ABSは、29年間で培った「実績」と「ネットワーク」という最強の資産を提供し、あなたの挑戦を「組織戦」へと変革します。
          </p>
        </div>

        {/* ABSファミリー Section */}
        <section className="mb-20">
          <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-3xl p-12 text-white shadow-2xl">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
                <i className="ri-team-line text-3xl"></i>
              </div>
              <div>
                <h2 className="text-4xl font-bold mb-2">6,400名（うち起業家810社）の「ABSファミリー」</h2>
                <p className="text-xl text-blue-100">最大の強みは、「創業者」と「企業内起業家」が混在するコミュニティ</p>
              </div>
            </div>
            
            <div className="bg-white/10 rounded-2xl p-8 mb-8">
              <p className="text-lg leading-relaxed mb-6">
                ABS最大の資産は、16社の上場創業者を含む「起業家」と、日本を代表する大企業の「新規事業担当者」が、共に「卒業生（ABSファミリー）」として在籍していることです。受講者は、卒業生のみの「ABSファミリー倶楽部」に無料で参加できるほか、その後も参加できます。
              </p>
              <p className="text-lg leading-relaxed">
                また、Aoba-BBTのアルムナイ組織である、Lifetime Empowerment Network（"LEN"）への入会を通じたネットワーキングも図れます。この独自の生態系が、他では不可能なシナジーを生み出します。
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-green-500/20 rounded-2xl p-6">
                <h3 className="text-2xl font-bold mb-4 flex items-center gap-3">
                  <i className="ri-building-line text-2xl"></i>
                  企業内起業家（Intrapreneur）のメリット
                </h3>
                <div className="bg-white/10 rounded-xl p-4 mb-4">
                  <p className="text-sm text-green-100 mb-2">大手製造業・卒業生</p>
                  <p className="font-semibold">「卒業生のSaaS企業と提携し、3ヶ月でPoCを完了。社内承認を獲得しました」</p>
                </div>
                <p className="text-blue-100">
                  卒業生のスタートアップと迅速にアライアンスを組む。社外の最新技術やスピード感を取り入れることができます。
                </p>
              </div>

              <div className="bg-purple-500/20 rounded-2xl p-6">
                <h3 className="text-2xl font-bold mb-4 flex items-center gap-3">
                  <i className="ri-rocket-line text-2xl"></i>
                  創業者（Founder）のメリット
                </h3>
                <div className="bg-white/10 rounded-xl p-4 mb-4">
                  <p className="text-sm text-purple-100 mb-2">スタートアップCEO・卒業生</p>
                  <p className="font-semibold">「ABSの先輩が紹介してくれた大手商社と繋がり、一気に販路が拡大しました」</p>
                </div>
                <p className="text-blue-100">
                  卒業生の大企業と繋がり、販路や実証実験（PoC）の機会を得る。大企業の「決裁者」と直接対話できます。
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* AIメンター Section */}
        <section className="mb-20">
          <div className="bg-gradient-to-r from-purple-600 to-purple-800 rounded-3xl p-12 text-white shadow-2xl">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
                <i className="ri-robot-line text-3xl"></i>
              </div>
              <div>
                <h2 className="text-4xl font-bold mb-2">AIメンター ＆ 新規事業プロフェッショナルによるメンタリング</h2>
              </div>
            </div>
            
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white/10 rounded-2xl p-6">
                <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center mb-4">
                  <i className="ri-brain-line text-2xl"></i>
                </div>
                <h3 className="text-xl font-bold mb-3">AIメンター</h3>
                <p className="text-purple-100">
                  あなたの思考を24時間深める「AIメンター」が、いつでもあなたの事業課題に対してアドバイスを提供します。
                </p>
              </div>

              <div className="bg-white/10 rounded-2xl p-6">
                <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center mb-4">
                  <i className="ri-user-star-line text-2xl"></i>
                </div>
                <h3 className="text-xl font-bold mb-3">プロメンター</h3>
                <p className="text-purple-100">
                  大前研一の思想を受け継ぐ「プロメンター」が、戦略的思考と実践的なアドバイスを提供します。
                </p>
              </div>

              <div className="bg-white/10 rounded-2xl p-6">
                <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center mb-4">
                  <i className="ri-trophy-line text-2xl"></i>
                </div>
                <h3 className="text-xl font-bold mb-3">起業家メンター</h3>
                <p className="text-purple-100">
                  実際に上場を果たした「起業家メンター」が、あなたの事業フェーズに応じてリアルな知見を提供します。
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 卒業後フォロー Section */}
        <section className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">卒業後も続く、手厚いフォロー体制</h2>
            <p className="text-xl text-gray-600">
              ABSは「卒業したら終わり」ではありません。あなたのパス（ゴール）に応じて、継続的なサポートを提供します。
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Founder Path */}
            <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
              <div className="bg-gradient-to-r from-blue-600 to-blue-800 p-8 text-white">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                    <i className="ri-rocket-line text-2xl"></i>
                  </div>
                  <h3 className="text-2xl font-bold">Founder Path向け</h3>
                </div>
              </div>
              <div className="p-8">
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <i className="ri-funds-line text-lg"></i>
                    </div>
                    <div>
                      <h4 className="font-bold text-lg mb-2">資金調達支援</h4>
                      <p className="text-gray-600">投資家向けピッチイベント、VCやエンジェル投資家の紹介。</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <i className="ri-line-chart-line text-lg"></i>
                    </div>
                    <div>
                      <h4 className="font-bold text-lg mb-2">上場（IPO）支援</h4>
                      <p className="text-gray-600">16社の上場実績に基づき、資本政策やガバナンス構築をサポート。</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Intrapreneur Path */}
            <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
              <div className="bg-gradient-to-r from-green-600 to-green-800 p-8 text-white">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                    <i className="ri-building-line text-2xl"></i>
                  </div>
                  <h3 className="text-2xl font-bold">Intrapreneur Path向け</h3>
                </div>
              </div>
              <div className="p-8">
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 bg-green-100 text-green-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <i className="ri-links-line text-lg"></i>
                    </div>
                    <div>
                      <h4 className="font-bold text-lg mb-2">アライアンス支援</h4>
                      <p className="text-gray-600">卒業生ネットワークを活用した、協業先のマッチング。</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 bg-green-100 text-green-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <i className="ri-chat-3-line text-lg"></i>
                    </div>
                    <div>
                      <h4 className="font-bold text-lg mb-2">継続メンタリング</h4>
                      <p className="text-gray-600">卒業後も、事業スケールに関する経営課題の壁打ちを提供。</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-3xl p-12 text-center text-white shadow-2xl">
          <h2 className="text-4xl font-bold mb-6">あなたも、ABSファミリーの一員になりませんか？</h2>
          <p className="text-xl mb-8 text-gray-300">
            29年の実績と6,400名のネットワークが、あなたの事業創造を全力でサポートします
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-blue-600 text-white rounded-lg font-bold text-lg hover:bg-blue-700 transition-all shadow-lg whitespace-nowrap">
              無料個別相談に申し込む
            </button>
            <button className="px-8 py-4 bg-white text-gray-900 rounded-lg font-bold text-lg hover:bg-gray-100 transition-all shadow-lg whitespace-nowrap">
              資料をダウンロードする
            </button>
          </div>
          <p className="text-sm text-gray-400 mt-6">所要時間60分・オンライン可・無理な勧誘なし</p>
        </section>
      </main>

      <Footer />
    </div>
  );
}