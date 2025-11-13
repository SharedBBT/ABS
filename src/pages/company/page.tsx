
import Header from '../home/components/Header';
import UrgencyBar from '../home/components/UrgencyBar';
import Footer from '../home/components/Footer';

export default function CompanyPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white pb-20">
      <UrgencyBar />
      <Header />

      <main className="max-w-6xl mx-auto px-4 py-16">
        {/* Hero Section */}
        <div className="text-center mb-20">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            運営会社概要
          </h1>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            アタッカーズ・ビジネススクールを運営する株式会社Aoba-BBTについてご紹介します
          </p>
        </div>

        {/* Company Information */}
        <section className="mb-20">
          <div className="bg-white rounded-3xl shadow-xl p-12">
            <div className="grid md:grid-cols-2 gap-12">
              {/* Company Logo & Name */}
              <div className="text-center md:text-left">
                <div className="flex items-center justify-center md:justify-start gap-3 mb-6">
                  <div className="w-16 h-16 bg-blue-600 rounded-xl flex items-center justify-center">
                    <span className="text-white font-bold text-2xl">ABS</span>
                  </div>
                  <div>
                    <h2 className="text-3xl font-bold text-gray-900">株式会社Aoba-BBT</h2>
                    <p className="text-blue-600 font-semibold">Aoba-BBT Corporation</p>
                  </div>
                </div>
                <p className="text-lg text-gray-600 leading-relaxed">
                  1996年の設立以来、29年以上にわたり数多くの「アタッカー（挑戦者）」を輩出してきました。
                </p>
              </div>

              {/* Company Details */}
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <i className="ri-building-line text-xl"></i>
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-gray-900 mb-1">会社名</h3>
                    <p className="text-gray-600">株式会社Aoba-BBT</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <i className="ri-map-pin-line text-xl"></i>
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-gray-900 mb-1">所在地</h3>
                    <p className="text-gray-600">〒102-0085<br />東京都千代田区六番町1-7 Ohmae@workビル</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <i className="ri-user-star-line text-xl"></i>
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-gray-900 mb-1">代表取締役</h3>
                    <p className="text-gray-600">柴田 巌</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <i className="ri-calendar-line text-xl"></i>
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-gray-900 mb-1">設立</h3>
                    <p className="text-gray-600">1996年4月<br />
                      <span className="text-sm text-gray-500">（アタッカーズ・ビジネススクール（ABS）の設立年）</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Business Content */}
        <section className="mb-20">
          <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-3xl p-12 text-white shadow-2xl">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
                <i className="ri-briefcase-line text-3xl"></i>
              </div>
              <div>
                <h2 className="text-4xl font-bold mb-2">事業内容</h2>
                <p className="text-xl text-blue-100">挑戦者を育成し、新しい価値を創り出す</p>
              </div>
            </div>
            
            <div className="bg-white/10 rounded-2xl p-8">
              <p className="text-lg leading-relaxed mb-6">
                起業家・企業内新規事業開発者、経営者の育成を目的とした教育・指導・助言・支援事業。
              </p>
              <p className="text-lg leading-relaxed">
                アタッカーズ・ビジネススクールは1996年の誕生以来、29年以上にわたり数多くの「アタッカー（挑戦者）」を輩出してきました。これからも、時代の変化をチャンスと捉え、新しい価値を創り出す挑戦者を育成していきます。
              </p>
            </div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">私たちの使命</h2>
            <p className="text-xl text-gray-600">
              時代の変化をチャンスと捉え、新しい価値を創り出す挑戦者を育成する
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
              <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <i className="ri-lightbulb-line text-2xl"></i>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">革新的な教育</h3>
              <p className="text-gray-600 leading-relaxed">
                29年の実績に基づく、実践的で革新的な事業創造教育プログラムを提供します。
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
              <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <i className="ri-team-line text-2xl"></i>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">強固なネットワーク</h3>
              <p className="text-gray-600 leading-relaxed">
                6,400名を超える卒業生ネットワークを通じて、継続的な成長をサポートします。
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
              <div className="w-16 h-16 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <i className="ri-rocket-line text-2xl"></i>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">挑戦者の輩出</h3>
              <p className="text-gray-600 leading-relaxed">
                16社の上場企業を含む、810社以上の事業創出実績を持つ挑戦者を育成しています。
              </p>
            </div>
          </div>
        </section>

        {/* Contact Information */}
        <section className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-3xl p-12 text-center text-white shadow-2xl">
          <h2 className="text-4xl font-bold mb-6">お問い合わせ</h2>
          <p className="text-xl mb-8 text-gray-300">
            株式会社Aoba-BBTへのお問い合わせは、以下よりお気軽にご連絡ください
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