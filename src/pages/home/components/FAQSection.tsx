import { useState } from 'react';

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: '費用はどのくらいかかりますか?',
      answer: '費用は、30万円（税込33万円）です。ここには、毎週のフィードバック（合計9回）、3週間ごとの成果物へのフィードバック（3回）、最終日のピッチデック参加とフィードバックが含まれます。あなたの未来への投資として、ご納得いただける価格設定となっております。'
    },
    {
      question: '私は企業内ですが、ついていけますか?',
      answer: 'もちろんです。受講生の多くが企業内新規事業担当者様です。「80%の共通OS」に加え、Stage 2からは社内承認やステークホルダー調整に特化した「Intrapreneur Path」をご用意しており、安心して学べます。'
    },
    {
      question: '働きながらでも受講できますか?',
      answer: 'はい。本プログラムはオンライン形式のため、自分のペースで学習可能です。多くの方が働きながら受講しています。ただし、本気で事業を創るため、週10-15時間程度の学習・作業時間の確保を推奨しています。'
    },
    {
      question: 'アイデアが固まっていなくても参加できますか?',
      answer: 'もちろんです。「Stage 1: Launch」のWeek 1-3は「アイデア創出」フェーズです。あなたの原体験（Why）や、自社のアセットから、あなた独自の事業アイデアを見つけるところからスタートします。'
    },
    {
      question: '他のスクールとの最大の違いは何ですか?',
      answer: '16社の上場実績に裏付けられた「普遍的な戦略（勝ち方の定石）」と、「創業者」と「企業内起業家」が協業する6,400名以上の「ABSファミリー」ネットワークです。詳しくはFAQページで解説しています。'
    }
  ];

  return (
    <section id="faq" className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-black text-center mb-4 text-gray-900">
          最後に、よくある疑問にお答えします。
        </h2>
        <p className="text-xl text-center text-gray-600 mb-12">
          FAQ
        </p>

        <div className="space-y-4 mb-12">
          {faqs.map((faq, index) => (
            <div 
              key={index}
              className="bg-white border-2 border-gray-200 rounded-2xl overflow-hidden hover:border-blue-400 transition-all"
            >
              <button
                className="w-full px-6 py-5 flex items-center justify-between text-left cursor-pointer"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span className="font-bold text-lg text-gray-900 pr-4">
                  Q{index + 1}. {faq.question}
                </span>
                <i className={`ri-arrow-${openIndex === index ? 'up' : 'down'}-s-line text-2xl text-blue-600 flex-shrink-0`}></i>
              </button>
              {openIndex === index && (
                <div className="px-6 pb-5 pt-2">
                  <div className="bg-blue-50 rounded-xl p-4">
                    <p className="text-gray-700 leading-relaxed">
                      <strong className="text-blue-600">A. </strong>{faq.answer}
                    </p>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="text-center">
          <button className="px-8 py-3 border-2 border-blue-600 text-blue-600 rounded-xl font-bold text-lg hover:bg-blue-50 transition-all whitespace-nowrap">
            すべてのFAQを見る
            <i className="ri-arrow-right-line ml-2"></i>
          </button>
        </div>
      </div>
    </section>
  );
}
