import Header from '../home/components/Header';
import Footer from '../home/components/Footer';

export default function ProgramsPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-b from-blue-50 to-white">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-black text-center mb-6 text-gray-900">
            プログラム一覧：全36週「勝ち方の定石」
          </h1>
          <p className="text-xl text-center text-gray-600 mb-12 max-w-5xl mx-auto leading-relaxed">
            ABSは、事業フェーズに合わせて進化する3つのステージ（全36週）を用意しています。<br />
            Stage 1で全員が「事業創造のOS」をインストール。Stage 2以降は、80%の共通カリキュラムと、あなたのゴールに最適化された20%の専門パス（Founder / Intrapreneur）を学びます。
          </p>
        </div>
      </section>

      {/* Stage 1: LAUNCH */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="bg-gradient-to-br from-blue-600 to-blue-800 text-white rounded-3xl p-8 md:p-12 shadow-xl mb-16">
            <div className="flex flex-col md:flex-row items-start gap-6 mb-8">
              <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center flex-shrink-0">
                <span className="text-white font-black text-3xl">1</span>
              </div>
              <div className="flex-1">
                <div className="text-sm font-bold text-blue-200 mb-2">Stage 1: LAUNCH (W1-12)</div>
                <h2 className="text-3xl md:text-4xl font-black mb-4">
                  12週間で、投資家/経営陣が「YES」と言う<br />
                  「検証済みの事業」を完成させる。
                </h2>
                <div className="text-lg font-bold mb-4 text-blue-100">━━ 全員共通：事業創造OSのインストール</div>
                <p className="text-blue-100 leading-relaxed mb-6">
                  <strong className="text-white">フェーズのゴール：</strong>「KFS（重要成功要因）」を定義し、「定量データ（Traction）」で検証されたMVP（最小実用製品）を完成させ、プレシードの資金/予算を獲得する。
                </p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
                <h3 className="font-bold text-white mb-3 flex items-center gap-2">
                  <i className="ri-user-line text-blue-200"></i>
                  このステージの対象者
                </h3>
                <ul className="space-y-2 text-sm text-blue-100">
                  <li className="flex items-start gap-2">
                    <i className="ri-checkbox-circle-fill text-blue-200 mt-0.5"></i>
                    <span><strong>【A】</strong>企業・組織で新規事業を創る方</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <i className="ri-checkbox-circle-fill text-blue-200 mt-0.5"></i>
                    <span><strong>【B】</strong>自分で事業を立ち上げる方</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <i className="ri-checkbox-circle-fill text-blue-200 mt-0.5"></i>
                    <span>アイデアはあるが、何から手をつけるべきか分からない方</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <i className="ri-checkbox-circle-fill text-blue-200 mt-0.5"></i>
                    <span>事業創造の「型」をゼロから体系的に学びたい全ての方</span>
                  </li>
                </ul>
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
                <h3 className="font-bold text-white mb-3 flex items-center gap-2">
                  <i className="ri-trophy-line text-yellow-300"></i>
                  このステージで手に入る3つの武器
                </h3>
                <ul className="space-y-2 text-sm text-blue-100">
                  <li className="flex items-start gap-2">
                    <i className="ri-star-fill text-yellow-300 mt-0.5"></i>
                    <span>ピッチデック（投資家/経営陣向け）</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <i className="ri-star-fill text-yellow-300 mt-0.5"></i>
                    <span>「顧客が欲しがる」証拠（トラクション）</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <i className="ri-star-fill text-yellow-300 mt-0.5"></i>
                    <span>触れる形のプロトタイプ（Figma）</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Weekly Curriculum Table */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
              <h3 className="font-bold text-white mb-4 text-lg">12週間の詳細カリキュラム</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-white/20">
                      <th className="text-left py-2 px-3 text-blue-200 font-semibold">Week</th>
                      <th className="text-left py-2 px-3 text-blue-200 font-semibold">主要トピック</th>
                      <th className="text-left py-2 px-3 text-blue-200 font-semibold">成果物</th>
                    </tr>
                  </thead>
                  <tbody className="text-blue-100">
                    <tr className="border-b border-white/10">
                      <td className="py-2 px-3 font-semibold">W1-3</td>
                      <td className="py-2 px-3">アイデア創出・ビジョン構築</td>
                      <td className="py-2 px-3">事業アイデア・ビジョンステートメント</td>
                    </tr>
                    <tr className="border-b border-white/10">
                      <td className="py-2 px-3 font-semibold">W4-6</td>
                      <td className="py-2 px-3">市場分析・顧客課題発見</td>
                      <td className="py-2 px-3">ターゲット顧客・課題仮説</td>
                    </tr>
                    <tr className="border-b border-white/10">
                      <td className="py-2 px-3 font-semibold">W7-9</td>
                      <td className="py-2 px-3">戦略策定・KFS定義</td>
                      <td className="py-2 px-3">事業戦略・重要成功要因</td>
                    </tr>
                    <tr className="border-b border-white/10">
                      <td className="py-2 px-3 font-semibold">W10-12</td>
                      <td className="py-2 px-3">MVP開発・トラクション測定</td>
                      <td className="py-2 px-3">プロトタイプ・ピッチデック</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stage 2: ACCELERATION */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="bg-gradient-to-br from-green-600 to-green-800 text-white rounded-3xl p-8 md:p-12 shadow-xl mb-16">
            <div className="flex flex-col md:flex-row items-start gap-6 mb-8">
              <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center flex-shrink-0">
                <span className="text-white font-black text-3xl">2</span>
              </div>
              <div className="flex-1">
                <div className="text-sm font-bold text-green-200 mb-2">Stage 2: ACCELERATION (W13-24)</div>
                <h2 className="text-3xl md:text-4xl font-black mb-4">
                  12週間で、「事業」を「儲かる仕組み（PMF）」に変える。
                </h2>
                <div className="text-lg font-bold mb-4 text-green-100">━━ 80%共通 + 20%パス分岐</div>
                <p className="text-green-100 leading-relaxed mb-6">
                  <strong className="text-white">フェーズのゴール：</strong>PMF（プロダクトマーケットフィット）を測定し、「LTV/CAC &gt; 3」のユニットエコノミクスを確立。シード期の資金/予算を獲得する。
                </p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
                <h3 className="font-bold text-white mb-3 flex items-center gap-2">
                  <i className="ri-user-line text-green-200"></i>
                  このステージの対象者
                </h3>
                <ul className="space-y-2 text-sm text-green-100">
                  <li className="flex items-start gap-2">
                    <i className="ri-checkbox-circle-fill text-green-200 mt-0.5"></i>
                    <span>Stage 1: Launchを修了した方</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <i className="ri-checkbox-circle-fill text-green-200 mt-0.5"></i>
                    <span>すでに検証済みMVP（プロトタイプ）を保有している方</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <i className="ri-checkbox-circle-fill text-green-200 mt-0.5"></i>
                    <span><strong>【A】</strong>本格的な事業化（予算獲得）を目指す、企業内起業家</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <i className="ri-checkbox-circle-fill text-green-200 mt-0.5"></i>
                    <span><strong>【B】</strong>シード期の資金調達を目指す、創業者</span>
                  </li>
                </ul>
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
                <h3 className="font-bold text-white mb-3 flex items-center gap-2">
                  <i className="ri-trophy-line text-yellow-300"></i>
                  このステージで手に入る3つの武器
                </h3>
                <ul className="space-y-2 text-sm text-green-100">
                  <li className="flex items-start gap-2">
                    <i className="ri-star-fill text-yellow-300 mt-0.5"></i>
                    <span>PMF（AARRR）ダッシュボード（事業が機能している証拠）</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <i className="ri-star-fill text-yellow-300 mt-0.5"></i>
                    <span>LTV/CAC &gt; 3 の経済性モデル（事業が儲かる証拠）</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <i className="ri-star-fill text-yellow-300 mt-0.5"></i>
                    <span>シード調達 / 本格予算獲得ピッチデック</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* 80% Common Curriculum */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 mb-6">
              <h3 className="font-bold text-white mb-4 text-lg">80%共通カリキュラム（主なトピック）</h3>
              <div className="grid md:grid-cols-2 gap-4 text-sm text-green-100">
                <div className="space-y-2">
                  <div className="flex items-start gap-2">
                    <span className="font-semibold text-green-200">W14:</span>
                    <span>Product Market Fit (PMF): AARRRモデル、メトリクス定義</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="font-semibold text-green-200">W15:</span>
                    <span>Unit Economics & Pricing: LTV/CAC試算、プライシング戦略</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="font-semibold text-green-200">W16:</span>
                    <span>Growth Engine & Funnel: グロースエンジン設計、SEO</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="font-semibold text-green-200">W18:</span>
                    <span>Branding & Community: PR戦略、コミュニティ、CS</span>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-start gap-2">
                    <span className="font-semibold text-green-200">W19:</span>
                    <span>Operation Design: オペレーション設計、KPI/OKR</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="font-semibold text-green-200">W21:</span>
                    <span>Legal & HR (基礎): 契約、バックオフィス</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="font-semibold text-green-200">W22:</span>
                    <span>Finance 1 (事業計画): PL計画、CF管理</span>
                  </div>
                </div>
              </div>
            </div>

            {/* 20% Specialized Paths */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
              <h3 className="font-bold text-white mb-4 text-lg">20%専門パス分岐（W23-24）</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-orange-600/30 rounded-xl p-4">
                  <h4 className="font-bold text-white mb-3 flex items-center gap-2">
                    <i className="ri-rocket-line text-orange-300"></i>
                    Founder Path (創業者パス)
                  </h4>
                  <div className="space-y-2 text-sm text-green-100">
                    <div><strong className="text-white">W23:</strong> Finance 2 (資本政策): バリュエーション、資本政策シミュレーション、SO（ストックオプション）基礎</div>
                    <div><strong className="text-white">W24:</strong> Funding & Pitch: 投資家（VC, エンジェル）向けピッチデック、タームシート解説、DD（デューデリ）対応準備</div>
                  </div>
                </div>
                <div className="bg-blue-600/30 rounded-xl p-4">
                  <h4 className="font-bold text-white mb-3 flex items-center gap-2">
                    <i className="ri-building-line text-blue-300"></i>
                    Intrapreneur Path (企業内起業家パス)
                  </h4>
                  <div className="space-y-2 text-sm text-green-100">
                    <div><strong className="text-white">W23:</strong> Finance 2 (社内財務): 社内稟議用の財務計画（ROI試算）、ステークホルダー調整、アライセンス戦略</div>
                    <div><strong className="text-white">W24:</strong> Pitch: 経営陣向けピッチ、事業計画書（予算獲得）、中期経営計画との連携</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stage 3: SCALE */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="bg-gradient-to-br from-purple-600 to-purple-800 text-white rounded-3xl p-8 md:p-12 shadow-xl mb-16">
            <div className="flex flex-col md:flex-row items-start gap-6 mb-8">
              <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center flex-shrink-0">
                <span className="text-white font-black text-3xl">3</span>
              </div>
              <div className="flex-1">
                <div className="text-sm font-bold text-purple-200 mb-2">Stage 3: SCALE (W25-36)</div>
                <h2 className="text-3xl md:text-4xl font-black mb-4">
                  12週間で、「仕組み」を「スケールする組織」に変える。
                </h2>
                <div className="text-lg font-bold mb-4 text-purple-100">━━ 80%共通 + 20%パス分岐</div>
                <p className="text-purple-100 leading-relaxed mb-6">
                  <strong className="text-white">フェーズのゴール：</strong>シリーズA/アーリー期の事業拡大に向け、再現性のあるグロースと組織体制を構築する。
                </p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
                <h3 className="font-bold text-white mb-3 flex items-center gap-2">
                  <i className="ri-user-line text-purple-200"></i>
                  このステージの対象者
                </h3>
                <ul className="space-y-2 text-sm text-purple-100">
                  <li className="flex items-start gap-2">
                    <i className="ri-checkbox-circle-fill text-purple-200 mt-0.5"></i>
                    <span>Stage 2: Accelerationを修了した方</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <i className="ri-checkbox-circle-fill text-purple-200 mt-0.5"></i>
                    <span>すでにPMFを達成し、事業と組織を「10→100」にスケールさせたい方</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <i className="ri-checkbox-circle-fill text-purple-200 mt-0.5"></i>
                    <span><strong>【A】</strong>新規事業部門の責任者、またはその候補者</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <i className="ri-checkbox-circle-fill text-purple-200 mt-0.5"></i>
                    <span><strong>【B】</strong>シリーズA以降の資金調達を目指す、CEO/CFO</span>
                  </li>
                </ul>
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
                <h3 className="font-bold text-white mb-3 flex items-center gap-2">
                  <i className="ri-trophy-line text-yellow-300"></i>
                  このステージで手に入る3つの武器
                </h3>
                <ul className="space-y-2 text-sm text-purple-100">
                  <li className="flex items-start gap-2">
                    <i className="ri-star-fill text-yellow-300 mt-0.5"></i>
                    <span>シリーズA / 中期経営計画ピッチデック</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <i className="ri-star-fill text-yellow-300 mt-0.5"></i>
                    <span>スケール可能な「オペレーション・プレイブック」（採用・KPI・SOP）</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <i className="ri-star-fill text-yellow-300 mt-0.5"></i>
                    <span>精緻化された財務モデルとガバナンスプラン</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* 80% Common Curriculum */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 mb-6">
              <h3 className="font-bold text-white mb-4 text-lg">80%共通カリキュラム（主なトピック）</h3>
              <div className="grid md:grid-cols-2 gap-4 text-sm text-purple-100">
                <div className="space-y-2">
                  <div className="flex items-start gap-2">
                    <span className="font-semibold text-purple-200">W25:</span>
                    <span>Growth Hacking: A/Bテスト、リファラル設計、チャーン改善</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="font-semibold text-purple-200">W27:</span>
                    <span>Advanced Sales & CS: セールス組織化、CSタッチモデル</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="font-semibold text-purple-200">W29:</span>
                    <span>Product & Dev Ops: プロダクトロードマップ、開発組織</span>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-start gap-2">
                    <span className="font-semibold text-purple-200">W31:</span>
                    <span>Mid-term Strategy: 中期経営計画、SWOT、ブルーオーシャン</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="font-semibold text-purple-200">W32:</span>
                    <span>New Product / Market: 新規事業開発、グローバル展開</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="font-semibold text-purple-200">W33:</span>
                    <span>Governance & IR: 取締役会、内部統制</span>
                  </div>
                </div>
              </div>
            </div>

            {/* 20% Specialized Paths */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
              <h3 className="font-bold text-white mb-4 text-lg">20%専門パス分岐（W34-36）</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-orange-600/30 rounded-xl p-4">
                  <h4 className="font-bold text-white mb-3 flex items-center gap-2">
                    <i className="ri-rocket-line text-orange-300"></i>
                    Founder Path (創業者パス)
                  </h4>
                  <div className="space-y-2 text-sm text-purple-100">
                    <div><strong className="text-white">W34:</strong> Advanced Finance: DCF法、マルチプル法、財務モデル</div>
                    <div><strong className="text-white">W35:</strong> Advanced Funding: シリーズA資本政策、タームシート（優先株）詳細、投資契約、財務/法務DD（デューデリ）対応</div>
                    <div><strong className="text-white">W36:</strong> Pitch & IPO/M&A: シリーズAピッチ、IPO/M&A戦略</div>
                  </div>
                </div>
                <div className="bg-blue-600/30 rounded-xl p-4">
                  <h4 className="font-bold text-white mb-3 flex items-center gap-2">
                    <i className="ri-building-line text-blue-300"></i>
                    Intrapreneur Path (企業内起業家パス)
                  </h4>
                  <div className="space-y-2 text-sm text-purple-100">
                    <div><strong className="text-white">W34:</strong> Advanced Finance: 予実管理、管理会計、CFOの役割</div>
                    <div><strong className="text-white">W35:</strong> Alliance & M&A: 業務提携・アライアンス契約、PMI（M&A後の統合プロセス）、知財戦略（応用）</div>
                    <div><strong className="text-white">W36:</strong> Pitch & Exit: <strong>事業部門化（スピンアウト/スピンイン）</strong>戦略、最終事業レビュー</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-black mb-8 text-gray-900">
            あなたに最適なパスを見つけよう
          </h2>
          <p className="text-xl text-gray-600 mb-12 leading-relaxed">
            全36週間のプログラムで、あなたの事業を「アイデア」から「上場可能な組織」まで成長させます。
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-blue-600 text-white rounded-xl font-bold text-lg hover:bg-blue-700 transition-all shadow-lg whitespace-nowrap">
              無料個別相談で、自分に合うパスを確認する
              <i className="ri-arrow-right-line ml-2"></i>
            </button>
            <button className="px-8 py-4 border-2 border-blue-600 text-blue-600 rounded-xl font-bold text-lg hover:bg-blue-50 transition-all whitespace-nowrap">
              資料をダウンロードする（全36週の詳細カリキュラム）
              <i className="ri-download-line ml-2"></i>
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}