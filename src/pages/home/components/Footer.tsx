
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">ABS</span>
              </div>
              <div>
                <h3 className="text-white font-bold">アタッカーズ</h3>
                <p className="text-xs">ビジネススクール</p>
              </div>
            </div>
            <p className="text-sm leading-relaxed">
              大前研一が設立した、29年の実績を持つ事業創造プログラム
            </p>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">プログラム</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/programs" className="hover:text-white transition-colors cursor-pointer">Stage 1: LAUNCH</Link></li>
              <li><Link to="/programs" className="hover:text-white transition-colors cursor-pointer">Stage 2: ACCELERATION</Link></li>
              <li><Link to="/programs" className="hover:text-white transition-colors cursor-pointer">Stage 3: SCALE</Link></li>
              <li><Link to="/programs" className="hover:text-white transition-colors cursor-pointer">カリキュラム詳細</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">ABSについて</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/achievements" className="hover:text-white transition-colors cursor-pointer">実績・卒業生の声</Link></li>
              <li><Link to="/support" className="hover:text-white transition-colors cursor-pointer">フォロー体制</Link></li>
              <li><Link to="/faq" className="hover:text-white transition-colors cursor-pointer">よくある質問</Link></li>
              <li><Link to="/company" className="hover:text-white transition-colors cursor-pointer">運営会社</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">お問い合わせ</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white transition-colors cursor-pointer">無料個別相談</a></li>
              <li><a href="#" className="hover:text-white transition-colors cursor-pointer">資料ダウンロード</a></li>
              <li><a href="#" className="hover:text-white transition-colors cursor-pointer">お問い合わせフォーム</a></li>
            </ul>
            <div className="flex gap-3 mt-4">
              <a href="#" className="w-8 h-8 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-blue-600 transition-colors cursor-pointer">
                <i className="ri-twitter-x-line"></i>
              </a>
              <a href="#" className="w-8 h-8 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-blue-600 transition-colors cursor-pointer">
                <i className="ri-facebook-fill"></i>
              </a>
              <a href="#" className="w-8 h-8 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-blue-600 transition-colors cursor-pointer">
                <i className="ri-linkedin-fill"></i>
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
          <p>&copy; 2025 Attackers Business School. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors cursor-pointer">プライバシーポリシー</a>
            <a href="#" className="hover:text-white transition-colors cursor-pointer">利用規約</a>
            <a href="https://readdy.ai/?origin=logo" target="_blank" rel="nofollow noopener noreferrer" className="hover:text-white transition-colors cursor-pointer">Powered by Readdy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
