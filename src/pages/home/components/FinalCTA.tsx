export default function FinalCTA() {
  return (
    <section className="py-20 bg-gradient-to-br from-gray-900 via-blue-900 to-indigo-900 text-white relative overflow-hidden">
      <div 
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `url('https://readdy.ai/api/search-image?query=Abstract%20futuristic%20technology%20background%20with%20glowing%20network%20connections%20and%20digital%20innovation%20elements%2C%20representing%20business%20growth%20and%20entrepreneurship%20success%2C%20modern%20minimalist%20design%20with%20deep%20blue%20and%20purple%20gradient%20colors%20creating%20inspiring%20atmosphere%20of%20achievement%20and%20transformation&width=1920&height=1080&seq=final-cta-bg-001&orientation=landscape')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      />
      
      <div className="relative max-w-5xl mx-auto px-4 text-center">
        <h2 className="text-4xl md:text-6xl font-black mb-6 leading-tight">
          さあ、次はあなたの番だ。
        </h2>

        <div className="max-w-3xl mx-auto mb-12">
          <p className="text-xl md:text-2xl mb-6 leading-relaxed text-blue-100">
            AIが世界を再定義するこの時代に、<br />
            傍観者でいるか、それとも創造者となるか。
          </p>
          <p className="text-lg md:text-xl mb-8 leading-relaxed">
            その選択が、あなたの未来を決めます。
          </p>

          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 mb-8">
            <p className="text-2xl font-bold mb-4 text-yellow-400">
              29年の歴史が証明する、圧倒的な成果。
            </p>
            <p className="text-lg leading-relaxed">
              16社上場、810社の事業創出、6,400名の卒業生。<br />
              <strong className="text-white text-xl">あなたのビジョンを、ABSで形にしよう。</strong>
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-6">
          <button className="px-10 py-5 bg-yellow-400 text-gray-900 rounded-xl font-bold text-xl hover:bg-yellow-300 transition-all shadow-2xl hover:shadow-3xl transform hover:scale-105 whitespace-nowrap">
            <i className="ri-calendar-check-line mr-2"></i>
            無料個別相談に申し込む
          </button>
          <button className="px-10 py-5 bg-white/20 backdrop-blur-sm text-white border-2 border-white rounded-xl font-bold text-xl hover:bg-white/30 transition-all whitespace-nowrap">
            <i className="ri-download-line mr-2"></i>
            資料をダウンロード
          </button>
        </div>

        <div className="space-y-2 text-sm text-blue-200">
          <p>あなたに最適なパスを診断 / 残席5名</p>
          <p>全36週の詳細カリキュラム＋卒業生の声</p>
          <p className="text-xs mt-4">所要時間60分・オンライン可・無理な勧誘なし</p>
        </div>
      </div>
    </section>
  );
}
