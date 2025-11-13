export default function HeroSection() {
  return (
    <section className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 text-white overflow-hidden">
      <div 
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `url('https://readdy.ai/api/search-image?query=Modern%20business%20professionals%20collaborating%20in%20a%20bright%20innovative%20workspace%20with%20digital%20screens%20showing%20data%20analytics%20and%20strategic%20planning%2C%20professional%20photography%20style%20with%20clean%20minimalist%20aesthetic%2C%20soft%20natural%20lighting%20creating%20an%20inspiring%20atmosphere%20of%20innovation%20and%20success%2C%20background%20features%20subtle%20geometric%20patterns%20and%20technology%20elements%20blending%20seamlessly%2C%20color%20palette%20of%20deep%20blues%20and%20whites%20creating%20professional%20corporate%20environment&width=1920&height=1080&seq=hero-bg-001&orientation=landscape')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      />
      
      <div className="relative max-w-7xl mx-auto px-4 py-24 md:py-32">
        <div className="max-w-4xl">
          <h2 className="text-5xl md:text-7xl font-black leading-tight mb-6">
            <span className="block">16社の上場が証明。</span>
            <span className="block text-yellow-400">事業創造には</span>
            <span className="block">"勝ちかたの定石"がある。</span>
          </h2>

          <p className="text-xl md:text-2xl mb-4 leading-relaxed text-blue-100">
            企業で新規事業を創る方も、自分で事業を立ち上げる方も
          </p>
          <p className="text-lg md:text-xl mb-8 leading-relaxed text-blue-100">
            <strong className="text-white">29年の実績が証明する「戦略」の真髄を学び、AIで「スピード実行」</strong><br />
            大前研一が設立したABSの、完全新カリキュラムが始動。
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10 bg-white/10 backdrop-blur-sm rounded-2xl p-8">
            <div className="text-center">
              <div className="text-5xl font-black text-yellow-400 mb-2">810社</div>
              <div className="text-sm text-blue-100">卒業生起業数</div>
              <div className="text-xs text-blue-200 mt-1">企業内起業を加えると1,000事業以上</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-black text-yellow-400 mb-2">16社</div>
              <div className="text-sm text-blue-100">上場社数</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-black text-yellow-400 mb-2">6,405名</div>
              <div className="text-sm text-blue-100">卒業生ネットワーク</div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <button className="px-8 py-4 bg-yellow-400 text-gray-900 rounded-xl font-bold text-lg hover:bg-yellow-300 transition-all shadow-xl hover:shadow-2xl transform hover:scale-105 whitespace-nowrap">
              <i className="ri-calendar-check-line mr-2"></i>
              無料個別相談に申し込む
            </button>
            <button className="px-8 py-4 bg-white/20 backdrop-blur-sm text-white border-2 border-white rounded-xl font-bold text-lg hover:bg-white/30 transition-all whitespace-nowrap">
              <i className="ri-download-line mr-2"></i>
              資料をダウンロード
            </button>
          </div>
          <p className="text-sm text-blue-200 mt-4">
            専門アドバイザーがあなたに最適なパスを診断 | 全36週の詳細カリキュラム
          </p>
        </div>
      </div>
    </section>
  );
}
