
import { useState } from 'react';
import Header from '../home/components/Header';
import UrgencyBar from '../home/components/UrgencyBar';
import Footer from '../home/components/Footer';

interface FAQItem {
  question: string;
  answer: string | string[];
  category: string;
}

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqData: FAQItem[] = [
    {
      category: 'プログラム・受講について',
      question: '他の起業塾・ビジネススクールとの最大の違いは何ですか？',
      answer: [
        'ABSだけ：16社上場の「勝ち方の定石」を学べる',
        '一般的なMBAでは、理論中心で「過去の成功例」をケーススタディで学びます。ABSの強みは、ミクシィ、弁護士ドットコムなど、実際に上場した創業者が「どう判断したか」という「現在進行形の成功の型」を、戦略（企業参謀メソッド）として学べることです。失敗パターンも網羅しているため、無駄な試行錯誤を回避できます。',
        'ABSだけ：「創業者」と「企業内起業家」の融合',
        '一般的なスクールでは、受講生は同質（全員起業家、または全員会社員）です。ABSの強みは、大企業の新規事業担当とスタートアップCEOが「同じ教室」で学び、卒業後にアライアンスを組むことです。この「異種交配」が、[大企業のリソース] × [スタートアップのスピード] という、他にない価値を生み出します。',
        'ABSだけ：12週間で「データ検証済みMVP」が完成',
        '一般的な起業塾では、アイデア出しで終わるか、実行は「卒業後の宿題」になりがちです。ABSの強みは、Stage 1: Launchの12週間で顧客インタビュー → MVP開発 → CVR測定までを強制的に完了させることです。卒業時、あなたは投資家や経営陣に「これが顧客が欲しがっている証拠（データ）です」と、自信を持って提示できます。'
      ]
    },
    {
      category: 'プログラム・受講について',
      question: '費用はどのくらいかかりますか?',
      answer: '詳細な費用については、資料をダウンロードいただくか、無料個別相談にてご説明させていただきます。あなたの未来への投資として、ご納得いただける価格設定となっております。'
    },
    {
      category: 'プログラム・受講について',
      question: '私は企業内での新規事業担当ですが、"起業家"向けスクールについていけますか？',
      answer: 'もちろんです。ABSは「事業創造」を学ぶ場であり、受講生の多くが企業内新規事業担当者様です。「80%の共通OS」に加え、Stage 2からは社内承認やステークホルダー調整に特化した「Intrapreneur Path」をご用意しており、安心して学べます。'
    },
    {
      category: 'プログラム・受講について',
      question: '働きながらでも受講できますか？',
      answer: 'はい。本プログラムはオンライン形式のため、自分のペースで学習可能です。多くの方が働きながら受講しています。ただし、本気で事業を創るため、週10-15時間程度の学習・作業時間の確保を推奨しています。'
    },
    {
      category: 'プログラム・受講について',
      question: 'アイデアが固まっていなくても参加できますか?',
      answer: 'もちろんです。「Stage 1: Launch」のWeek 1-3は「アイデア創出」フェーズです。あなたの原体験（Why）や、自社のアセットから、あなた独自の事業アイデアを見つけるところからスタートします。'
    },
    {
      category: 'プログラム・受講について',
      question: '私は自分で起業を目指していますが、企業研修のような内容になりませんか？',
      answer: 'ご安心ください。Stage 2からは「Founder Path（創業者パス）」に分岐します。これは16社の上場実績を持つABSの核となるプログラムであり、資本政策、VCとの交渉、投資家向けピッチ、IPO/M&A戦略など、創業者に特化した実践的な内容を学びます。'
    },
    {
      category: 'プログラム・受講について',
      question: 'プログラミングの知識は必要ですか？',
      answer: '不要です。本プログラムでは、Figmaなどのノーコードツールや、AI開発支援（Vibe Coding）を活用してMVPを構築するため、非エンジニアの方でも全く問題ありません。'
    },
    {
      category: 'プログラム・受講について',
      question: 'オンラインとオフライン、どちらで受講できますか?',
      answer: '基本的にはオンラインで完結するため、全国どこからでも参加可能です。加えて、重要なマイルストーン（キックオフ、最終ピッチなど）では、対面でのセッションも予定しており、ネットワーキングの機会も提供します。'
    },
    {
      category: 'プログラム・受講について',
      question: 'チーム編成はどのように行われますか?',
      answer: 'プログラムの初期段階で、参加者同士のマッチングの機会を設けます。ビジョンやスキルセットを考慮して、最適なチーム編成をサポートします。もちろん、個人での参加・事業構築も可能です。'
    },
    {
      category: 'プログラム・受講について',
      question: '卒業後のサポートはありますか？',
      answer: 'はい。「ABSのフォロー体制」ページに記載の通り、資金調達支援（Founder Path）、アライアンス支援（Intrapreneur Path）、そして卒業生コミュニティへのアクセスなど、手厚いフォロー体制があります。'
    },
    {
      category: '費用・制度について',
      question: '受講料の分割払いはできますか？',
      answer: '申し訳ありませんが、原則として一括でのお支払いをお願いしております。（※詳細はご相談ください）'
    },
    {
      category: '費用・制度について',
      question: '途中で辞めた場合は返金してもらえますか？',
      answer: '申し訳ありませんが、受講開始後の返金は原則として応じかねます。'
    },
    {
      category: '費用・制度について',
      question: '厚生労働省の教育訓練給付制度の対象講座ですか？',
      answer: '本講座は制度の対象外となります。'
    },
    {
      category: '費用・制度について',
      question: '領収書の発行は可能ですか？',
      answer: 'はい、可能です。お申し込み時にお申し付けください。'
    }
  ];

  const programFAQs = faqData.filter(faq => faq.category === 'プログラム・受講について');
  const costFAQs = faqData.filter(faq => faq.category === '費用・制度について');

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const renderAnswer = (answer: string | string[]) => {
    if (Array.isArray(answer)) {
      return (
        <div className="space-y-3">
          {answer.map((paragraph, idx) => (
            <p key={idx} className={paragraph.startsWith('ABS') ? 'font-semibold text-blue-700' : ''}>
              {paragraph}
            </p>
          ))}
        </div>
      );
    }
    return <p>{answer}</p>;
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <UrgencyBar />
      <Header />

      <main className="max-w-5xl mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">よくあるご質問</h1>
          <p className="text-xl text-gray-600">FAQ</p>
        </div>

        <section className="mb-16">
          <div className="bg-blue-600 text-white px-6 py-4 rounded-t-xl">
            <h2 className="text-2xl font-bold flex items-center gap-3">
              <span className="w-10 h-10 flex items-center justify-center">
                <i className="ri-book-open-line text-3xl"></i>
              </span>
              プログラム・受講について
            </h2>
          </div>
          <div className="bg-white rounded-b-xl shadow-lg overflow-hidden">
            {programFAQs.map((faq, index) => (
              <div key={index} className="border-b border-gray-200 last:border-b-0">
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full px-6 py-5 flex items-start gap-4 hover:bg-blue-50 transition-colors text-left cursor-pointer"
                >
                  <span className="flex-shrink-0 w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold">
                    Q{index + 1}
                  </span>
                  <span className="flex-1 font-semibold text-gray-900 text-lg">{faq.question}</span>
                  <span className="flex-shrink-0 w-8 h-8 flex items-center justify-center">
                    <i className={`ri-arrow-${openIndex === index ? 'up' : 'down'}-s-line text-2xl text-gray-400`}></i>
                  </span>
                </button>
                {openIndex === index && (
                  <div className="px-6 pb-6 pl-[72px]">
                    <div className="bg-gray-50 rounded-lg p-6 text-gray-700 leading-relaxed">
                      {renderAnswer(faq.answer)}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        <section className="mb-16">
          <div className="bg-orange-600 text-white px-6 py-4 rounded-t-xl">
            <h2 className="text-2xl font-bold flex items-center gap-3">
              <span className="w-10 h-10 flex items-center justify-center">
                <i className="ri-money-dollar-circle-line text-3xl"></i>
              </span>
              費用・制度について
            </h2>
          </div>
          <div className="bg-white rounded-b-xl shadow-lg overflow-hidden">
            {costFAQs.map((faq, index) => {
              const globalIndex = programFAQs.length + index;
              return (
                <div key={globalIndex} className="border-b border-gray-200 last:border-b-0">
                  <button
                    onClick={() => toggleFAQ(globalIndex)}
                    className="w-full px-6 py-5 flex items-start gap-4 hover:bg-orange-50 transition-colors text-left cursor-pointer"
                  >
                    <span className="flex-shrink-0 w-8 h-8 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center font-bold">
                      Q{index + 11}
                    </span>
                    <span className="flex-1 font-semibold text-gray-900 text-lg">{faq.question}</span>
                    <span className="flex-shrink-0 w-8 h-8 flex items-center justify-center">
                      <i className={`ri-arrow-${openIndex === globalIndex ? 'up' : 'down'}-s-line text-2xl text-gray-400`}></i>
                    </span>
                  </button>
                  {openIndex === globalIndex && (
                    <div className="px-6 pb-6 pl-[72px]">
                      <div className="bg-gray-50 rounded-lg p-6 text-gray-700 leading-relaxed">
                        {renderAnswer(faq.answer)}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        <section className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-2xl p-12 text-center text-white shadow-2xl">
          <h2 className="text-3xl font-bold mb-4">まだ疑問が解決しませんか？</h2>
          <p className="text-xl mb-8 text-blue-100">専門アドバイザーが、あなたの疑問に直接お答えします</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-white text-blue-600 rounded-lg font-bold text-lg hover:bg-blue-50 transition-all shadow-lg whitespace-nowrap">
              無料個別相談に申し込む
            </button>
            <button className="px-8 py-4 bg-blue-700 text-white rounded-lg font-bold text-lg hover:bg-blue-800 transition-all border-2 border-white whitespace-nowrap">
              資料をダウンロードする
            </button>
          </div>
          <p className="text-sm text-blue-200 mt-6">所要時間60分・オンライン可・無理な勧誘なし</p>
        </section>
      </main>

      <Footer />
    </div>
  );
}
