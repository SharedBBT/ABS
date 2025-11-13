import Header from '../home/components/Header';
import Footer from '../home/components/Footer';

export default function AchievementsPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-b from-blue-50 to-white">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl md:text-6xl font-black text-center mb-6 text-gray-900">
            なぜ、ABSから16社も上場したのか？
          </h1>
          <p className="text-xl md:text-2xl text-center text-gray-600 mb-8">
            圧倒的な実績が、すべてを物語る。
          </p>
          <div className="max-w-4xl mx-auto text-lg text-gray-700 text-center">
            アタッカーズビジネススクール（ABS）は、1996年に世界的経営コンサルタント・大前研一により設立されました。29年の歴史の中で積み上げた実績は、他の追随を許しません。
          </div>
        </div>
      </section>

      {/* Achievements Stats */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center gap-3 mb-12">
            <span className="text-3xl">✨</span>
            <h2 className="text-3xl md:text-4xl font-black text-gray-900">
              驚異の輩出実績
            </h2>
          </div>

          <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
            <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white p-6">
              <h3 className="text-2xl font-bold text-center">実績項目（2024年10月末現在）</h3>
            </div>
            
            <div className="p-8">
              <div className="grid md:grid-cols-3 gap-8">
                <div className="text-center p-6 bg-gradient-to-b from-blue-50 to-blue-100 rounded-2xl">
                  <div className="text-4xl md:text-5xl font-black text-blue-600 mb-2">
                    6,405名
                  </div>
                  <div className="text-gray-700 font-semibold">以上</div>
                  <div className="text-gray-900 font-bold mt-2">卒業生数</div>
                </div>
                
                <div className="text-center p-6 bg-gradient-to-b from-green-50 to-green-100 rounded-2xl">
                  <div className="text-4xl md:text-5xl font-black text-green-600 mb-2">
                    810社
                  </div>
                  <div className="text-gray-700 font-semibold">以上</div>
                  <div className="text-gray-900 font-bold mt-2">事業創出社数<br />（起業/社内事業）</div>
                </div>
                
                <div className="text-center p-6 bg-gradient-to-b from-orange-50 to-orange-100 rounded-2xl">
                  <div className="text-4xl md:text-5xl font-black text-orange-600 mb-2">
                    16社
                  </div>
                  <div className="text-gray-700 font-semibold">（東証グロース・マザーズ含む）</div>
                  <div className="text-gray-900 font-bold mt-2">上場企業数</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Listed Companies */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center gap-3 mb-12">
            <span className="text-3xl">📈</span>
            <h2 className="text-3xl md:text-4xl font-black text-gray-900">
              上場企業創業者たちの輝かしい軌跡
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* mixi */}
            <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-full h-48 bg-gradient-to-br from-orange-400 to-red-500 rounded-xl mb-4 flex items-center justify-center">
                <img 
                  src="https://readdy.ai/api/search-image?query=modern%20corporate%20executive%20portrait%20professional%20business%20person%20in%20suit%20confident%20leadership%20style%20clean%20white%20background%20professional%20headshot&width=300&height=200&seq=mixi_founder&orientation=portrait" 
                  alt="笠原健治氏"
                  className="w-full h-full object-cover object-top rounded-xl"
                />
              </div>
              <h3 className="font-bold text-lg text-gray-900 mb-2">株式会社ミクシィ（mixi）創業者</h3>
              <p className="text-blue-600 font-semibold mb-2">笠原 健治 氏</p>
              <p className="text-sm text-gray-600">（第10期卒業生）</p>
            </div>

            {/* 弁護士ドットコム */}
            <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-full h-48 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-xl mb-4 flex items-center justify-center">
                <img 
                  src="https://readdy.ai/api/search-image?query=professional%20Japanese%20business%20executive%20portrait%20in%20dark%20suit%20confident%20professional%20lawyer%20entrepreneur%20clean%20background%20corporate%20headshot&width=300&height=200&seq=bengoshi_founder&orientation=portrait" 
                  alt="元榮太一郎氏"
                  className="w-full h-full object-cover object-top rounded-xl"
                />
              </div>
              <h3 className="font-bold text-lg text-gray-900 mb-2">弁護士ドットコム株式会社創業者</h3>
              <p className="text-blue-600 font-semibold mb-2">元榮 太一郎 氏</p>
              <p className="text-sm text-gray-600">（第19期卒業生）</p>
            </div>

            {/* @cosme */}
            <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-full h-48 bg-gradient-to-br from-pink-400 to-purple-500 rounded-xl mb-4 flex items-center justify-center">
                <img 
                  src="https://readdy.ai/api/search-image?query=confident%20Japanese%20business%20founder%20executive%20portrait%20professional%20suit%20corporate%20leadership%20style%20clean%20white%20background%20successful%20entrepreneur&width=300&height=200&seq=istyle_founder&orientation=portrait" 
                  alt="吉松徹郎氏"
                  className="w-full h-full object-cover object-top rounded-xl"
                />
              </div>
              <h3 className="font-bold text-lg text-gray-900 mb-2">株式会社アイスタイル（@cosme）創業者</h3>
              <p className="text-blue-600 font-semibold mb-2">吉松 徹郎 氏</p>
              <p className="text-sm text-gray-600">（第1期卒業生）</p>
            </div>

            {/* クラウドワークス */}
            <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-full h-48 bg-gradient-to-br from-green-400 to-teal-500 rounded-xl mb-4 flex items-center justify-center">
                <img 
                  src="https://readdy.ai/api/search-image?query=professional%20Japanese%20tech%20CEO%20business%20executive%20portrait%20confident%20leadership%20modern%20entrepreneur%20in%20business%20suit%20clean%20background%20corporate%20style&width=300&height=200&seq=crowdworks_ceo&orientation=portrait" 
                  alt="吉田浩一郎氏"
                  className="w-full h-full object-cover object-top rounded-xl"
                />
              </div>
              <h3 className="font-bold text-lg text-gray-900 mb-2">株式会社クラウドワークス代表取締役社長 兼 CEO</h3>
              <p className="text-blue-600 font-semibold mb-2">吉田 浩一郎 氏</p>
              <p className="text-sm text-gray-600">（第18期卒業生）</p>
            </div>

            {/* ケンコーコム */}
            <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-full h-48 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-xl mb-4 flex items-center justify-center">
                <img 
                  src="https://readdy.ai/api/search-image?query=Japanese%20business%20pioneer%20executive%20portrait%20professional%20entrepreneur%20in%20suit%20confident%20leadership%20healthcare%20industry%20founder%20clean%20background%20corporate%20style&width=300&height=200&seq=kenkocom_founder&orientation=portrait" 
                  alt="後藤玄利氏"
                  className="w-full h-full object-cover object-top rounded-xl"
                />
              </div>
              <h3 className="font-bold text-lg text-gray-900 mb-2">株式会社ケンコーコム創業者</h3>
              <p className="text-blue-600 font-semibold mb-2">後藤 玄利 氏</p>
              <p className="text-sm text-gray-600">（第1期卒業生）</p>
            </div>

            {/* Retty */}
            <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-full h-48 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-xl mb-4 flex items-center justify-center">
                <img 
                  src="https://readdy.ai/api/search-image?query=young%20Japanese%20tech%20startup%20CEO%20business%20executive%20portrait%20confident%20modern%20entrepreneur%20in%20business%20attire%20clean%20background%20professional%20corporate%20style&width=300&height=200&seq=retty_ceo&orientation=portrait" 
                  alt="武田和也氏"
                  className="w-full h-full object-cover object-top rounded-xl"
                />
              </div>
              <h3 className="font-bold text-lg text-gray-900 mb-2">Retty株式会社代表取締役CEO</h3>
              <p className="text-blue-600 font-semibold mb-2">武田 和也 氏</p>
              <p className="text-sm text-gray-600">（第24期卒業生）</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center gap-3 mb-12">
            <span className="text-3xl">🎓</span>
            <h2 className="text-3xl md:text-4xl font-black text-gray-900">
              卒業生の声
            </h2>
          </div>

          <div className="space-y-12">
            {/* 吉田氏の声 */}
            <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12">
              <div className="flex flex-col md:flex-row gap-8 items-start">
                <div className="flex-shrink-0">
                  <div className="w-32 h-32 bg-gradient-to-br from-green-400 to-teal-500 rounded-2xl flex items-center justify-center mb-4">
                    <img 
                      src="https://readdy.ai/api/search-image?query=professional%20Japanese%20tech%20CEO%20portrait%20confident%20business%20executive%20in%20suit%20modern%20leadership%20style%20clean%20white%20background%20corporate%20headshot%20successful%20entrepreneur&width=150&height=150&seq=yoshida_testimonial&orientation=squarish" 
                      alt="吉田浩一郎氏"
                      className="w-full h-full object-cover object-top rounded-2xl"
                    />
                  </div>
                  <div className="text-center">
                    <h3 className="font-bold text-lg text-gray-900">吉田 浩一郎 氏</h3>
                    <p className="text-sm text-gray-600">株式会社クラウドワークス</p>
                    <p className="text-sm text-gray-600">社長兼CEO（第18期卒業生）</p>
                  </div>
                </div>
                <div className="flex-1">
                  <div className="bg-gradient-to-r from-green-50 to-teal-50 rounded-2xl p-6 border-l-4 border-green-500">
                    <p className="text-gray-800 text-lg leading-relaxed">
                      「ABSで学んだ『経営者の視点』が、創業期の混乱を乗り越える羅針盤となった。事業の核となるKFS（重要成功要因）を徹底的に考え抜いた経験が、今も生きている。」
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* 武田氏の声 */}
            <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12">
              <div className="flex flex-col md:flex-row gap-8 items-start">
                <div className="flex-shrink-0">
                  <div className="w-32 h-32 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-2xl flex items-center justify-center mb-4">
                    <img 
                      src="https://readdy.ai/api/search-image?query=young%20confident%20Japanese%20startup%20CEO%20portrait%20professional%20business%20executive%20modern%20entrepreneur%20in%20business%20suit%20clean%20background%20corporate%20leadership%20style&width=150&height=150&seq=takeda_testimonial&orientation=squarish" 
                      alt="武田和也氏"
                      className="w-full h-full object-cover object-top rounded-2xl"
                    />
                  </div>
                  <div className="text-center">
                    <h3 className="font-bold text-lg text-gray-900">武田 和也 氏</h3>
                    <p className="text-sm text-gray-600">Retty株式会社</p>
                    <p className="text-sm text-gray-600">代表取締役CEO（第24期卒業生）</p>
                  </div>
                </div>
                <div className="flex-1">
                  <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-2xl p-6 border-l-4 border-orange-500">
                    <p className="text-gray-800 text-lg leading-relaxed">
                      「大事なのは、一歩を踏み出すこと。仮に小さく踏み出した一歩が間違えても、最終ゴールが見えていれば、軌道修正できますが、一歩を踏み出さなかったら何も見えてこないため、最初の一歩が肝心です。」
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* 清水氏の声 */}
            <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12">
              <div className="flex flex-col md:flex-row gap-8 items-start">
                <div className="flex-shrink-0">
                  <div className="w-32 h-32 bg-gradient-to-br from-purple-400 to-indigo-500 rounded-2xl flex items-center justify-center mb-4">
                    <img 
                      src="https://readdy.ai/api/search-image?query=experienced%20Japanese%20business%20leader%20executive%20portrait%20professional%20CEO%20in%20suit%20confident%20mature%20entrepreneur%20clean%20white%20background%20corporate%20leadership%20style&width=150&height=150&seq=shimizu_testimonial&orientation=squarish" 
                      alt="清水祐孝氏"
                      className="w-full h-full object-cover object-top rounded-2xl"
                    />
                  </div>
                  <div className="text-center">
                    <h3 className="font-bold text-lg text-gray-900">清水 祐孝 氏</h3>
                    <p className="text-sm text-gray-600">株式会社鎌倉新書</p>
                    <p className="text-sm text-gray-600">代表取締役会長CEO</p>
                  </div>
                </div>
                <div className="flex-1">
                  <div className="bg-gradient-to-r from-purple-50 to-indigo-50 rounded-2xl p-6 border-l-4 border-purple-500">
                    <p className="text-gray-800 text-lg leading-relaxed">
                      「ABSの学びで役立ったこと...80年と短い人生の中でも自分の時間を大幅に節約して成功、あるいは、自分の目指すところに近づいていくことができるという意味で、すごく重要なことだと思います。ABSで学んだことが今も生きており、ABSのおかげで今があるというのが正直なところです。失敗を恐れず新しいことにチャレンジをする起業家になって欲しい。」
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* 後藤氏の声 */}
            <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12">
              <div className="flex flex-col md:flex-row gap-8 items-start">
                <div className="flex-shrink-0">
                  <div className="w-32 h-32 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-2xl flex items-center justify-center mb-4">
                    <img 
                      src="https://readdy.ai/api/search-image?query=Japanese%20business%20pioneer%20executive%20portrait%20professional%20entrepreneur%20in%20suit%20confident%20healthcare%20industry%20leader%20clean%20background%20mature%20successful%20founder&width=150&height=150&seq=goto_testimonial&orientation=squarish" 
                      alt="後藤玄利氏"
                      className="w-full h-full object-cover object-top rounded-2xl"
                    />
                  </div>
                  <div className="text-center">
                    <h3 className="font-bold text-lg text-gray-900">後藤 玄利 氏</h3>
                    <p className="text-sm text-gray-600">ケンコーコム株式会社</p>
                    <p className="text-sm text-gray-600">創業者（第1期卒業生）</p>
                  </div>
                </div>
                <div className="flex-1">
                  <div className="bg-gradient-to-r from-cyan-50 to-blue-50 rounded-2xl p-6 border-l-4 border-blue-500">
                    <p className="text-gray-800 text-lg leading-relaxed">
                      「あらゆるVC等がEコマースに懐疑的になっている際、大前さんだけはEコマースの将来を信じていただき、最初で唯一のエンジェルになっていただきました。これもABSで大前さんとの縁ができたおかげです。起業してみようかなと思っている人は、一歩を踏み出してみてください。大変しんどいことが続くと思いますが、よりよい未来を作ろうと挑戦していると、変化の中に多くの楽しみが見つかります。」
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-blue-800">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-black text-white mb-6">
            次はあなたが、この実績の一部になる番です。
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            29年の歴史と16社の上場実績が証明する、事業創造の真髄を学びませんか？
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <button className="px-8 py-3 bg-white text-blue-600 rounded-lg font-bold hover:bg-gray-100 transition-all whitespace-nowrap shadow-lg">
              無料個別相談に申し込む
            </button>
            <button className="px-8 py-3 border-2 border-white text-white rounded-lg font-bold hover:bg-white hover:text-blue-600 transition-all whitespace-nowrap">
              資料をダウンロードする
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}