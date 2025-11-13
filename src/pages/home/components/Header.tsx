
import { useState } from 'react';
import { Link } from 'react-router-dom';
import ConsultationModal from '../../../components/feature/ConsultationModal';

export default function Header() {
  const [isConsultationModalOpen, setIsConsultationModalOpen] = useState(false);

  return (
    <>
      <header className="bg-white shadow-sm sticky top-0 z-40">
        {/* Main Navigation */}
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center cursor-pointer hover:opacity-80 transition-opacity">
              <span className="text-2xl font-bold text-blue-600" style={{ fontFamily: '"Pacifico", serif' }}>
                ABS
              </span>
              <span className="ml-2 text-lg font-semibold text-gray-900">アタッカーズビジネススクール</span>
            </Link>

            {/* Navigation Links */}
            <div className="hidden md:flex items-center space-x-8">
              <Link to="/programs" className="text-gray-700 hover:text-blue-600 font-medium transition-colors cursor-pointer">
                プログラム一覧
              </Link>
              <Link to="/achievements" className="text-gray-700 hover:text-blue-600 font-medium transition-colors cursor-pointer">
                ABSの実績
              </Link>
              <Link to="/support" className="text-gray-700 hover:text-blue-600 font-medium transition-colors cursor-pointer">
                フォロー体制
              </Link>
              <Link to="/faq" className="text-gray-700 hover:text-blue-600 font-medium transition-colors cursor-pointer">
                よくある質問
              </Link>
            </div>

            {/* CTA Buttons */}
            <div className="flex items-center space-x-4">
              <button className="px-4 py-2 border border-blue-600 text-blue-600 rounded-lg font-semibold hover:bg-blue-50 transition-all whitespace-nowrap cursor-pointer">
                資料ダウンロード
              </button>
              <button 
                onClick={() => setIsConsultationModalOpen(true)}
                className="px-5 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-all whitespace-nowrap shadow-md cursor-pointer"
              >
                無料個別相談
              </button>
            </div>
          </div>
        </nav>
      </header>

      {/* Consultation Modal */}
      <ConsultationModal 
        isOpen={isConsultationModalOpen} 
        onClose={() => setIsConsultationModalOpen(false)} 
      />
    </>
  );
}