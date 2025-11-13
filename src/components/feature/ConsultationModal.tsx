
import { useState } from 'react';

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ConsultationModal({ isOpen, onClose }: ConsultationModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    furigana: '',
    email: '',
    phone: '',
    consultationType: '',
    currentStatus: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.furigana || !formData.email || !formData.consultationType || !formData.currentStatus) {
      alert('必須項目をすべて入力してください。');
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      const formDataToSend = new FormData();
      formDataToSend.append('name', formData.name);
      formDataToSend.append('furigana', formData.furigana);
      formDataToSend.append('email', formData.email);
      formDataToSend.append('phone', formData.phone);
      formDataToSend.append('consultationType', formData.consultationType);
      formDataToSend.append('currentStatus', formData.currentStatus);
      formDataToSend.append('message', formData.message);

      const response = await fetch('https://readdy.ai/api/form/d4almj5lcfgrhko4t4h0', {
        method: 'POST',
        body: formDataToSend
      });

      if (response.ok) {
        setSubmitStatus('success');
        setFormData({
          name: '',
          furigana: '',
          email: '',
          phone: '',
          consultationType: '',
          currentStatus: '',
          message: ''
        });
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          {/* Header */}
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900">無料個別相談 / 資料請求</h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <i className="ri-close-line text-2xl"></i>
            </button>
          </div>

          {/* Lead Text */}
          <div className="mb-6">
            <p className="text-gray-600 mb-4">
              「自分に合っているか不安…」「どちらのパスが最適か話を聞きたい…」<br />
              そんなあなたのために、無料個別相談会を実施しています。<br />
              あなたの状況（【A】企業内か、【B】独立起業か）に合わせて、最適な学習プランをご提案します。
            </p>
            
            {/* Urgency Bar */}
            <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 mb-6">
              <div className="flex items-center text-orange-700">
                <i className="ri-time-line mr-2"></i>
                <span className="font-semibold">次回開講まで残り45日（2026年1月スタート）| 定員20名 / 残席5名</span>
              </div>
            </div>
          </div>

          {/* Success Message */}
          {submitStatus === 'success' && (
            <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
              <div className="flex items-center text-green-700">
                <i className="ri-check-circle-line mr-2"></i>
                <span>お申し込みありがとうございます。担当者より3営業日以内にご連絡いたします。</span>
              </div>
            </div>
          )}

          {/* Error Message */}
          {submitStatus === 'error' && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
              <div className="flex items-center text-red-700">
                <i className="ri-error-warning-line mr-2"></i>
                <span>送信に失敗しました。しばらく時間をおいて再度お試しください。</span>
              </div>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} data-readdy-form id="consultation-form">
            <div className="space-y-4">
              {/* Name */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  お名前 <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                  placeholder="山田太郎"
                />
              </div>

              {/* Furigana */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  ふりがな <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="furigana"
                  value={formData.furigana}
                  onChange={handleInputChange}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                  placeholder="やまだたろう"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  メールアドレス <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                  placeholder="example@email.com"
                />
              </div>

              {/* Phone */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  電話番号
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                  placeholder="090-1234-5678"
                />
              </div>

              {/* Consultation Type */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  ご相談内容 <span className="text-red-500">*</span>
                </label>
                <div className="space-y-2">
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="consultationType"
                      value="無料個別相談を希望する（残席5名）"
                      checked={formData.consultationType === '無料個別相談を希望する（残席5名）'}
                      onChange={handleInputChange}
                      className="mr-2"
                    />
                    <span className="text-sm">無料個別相談を希望する（残席5名）</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="consultationType"
                      value="まずは資料をダウンロードしたい"
                      checked={formData.consultationType === 'まずは資料をダウンロードしたい'}
                      onChange={handleInputChange}
                      className="mr-2"
                    />
                    <span className="text-sm">まずは資料をダウンロードしたい</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="consultationType"
                      value="その他のお問い合わせ"
                      checked={formData.consultationType === 'その他のお問い合わせ'}
                      onChange={handleInputChange}
                      className="mr-2"
                    />
                    <span className="text-sm">その他のお問い合わせ</span>
                  </label>
                </div>
              </div>

              {/* Current Status */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  あなたの現在の状況 <span className="text-red-500">*</span>
                </label>
                <div className="space-y-2">
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="currentStatus"
                      value="【A】企業・組織で新規事業を創る"
                      checked={formData.currentStatus === '【A】企業・組織で新規事業を創る'}
                      onChange={handleInputChange}
                      className="mr-2"
                    />
                    <span className="text-sm">【A】企業・組織で新規事業を創る</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="currentStatus"
                      value="【B】自分で事業を立ち上げる"
                      checked={formData.currentStatus === '【B】自分で事業を立ち上げる'}
                      onChange={handleInputChange}
                      className="mr-2"
                    />
                    <span className="text-sm">【B】自分で事業を立ち上げる</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="currentStatus"
                      value="まだ決まっていない / 相談したい"
                      checked={formData.currentStatus === 'まだ決まっていない / 相談したい'}
                      onChange={handleInputChange}
                      className="mr-2"
                    />
                    <span className="text-sm">まだ決まっていない / 相談したい</span>
                  </label>
                </div>
              </div>

              {/* Message */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  ご質問・ご相談内容（任意）
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  rows={4}
                  maxLength={500}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm resize-none"
                  placeholder="ご質問やご相談内容をお聞かせください（500文字以内）"
                />
                <div className="text-right text-xs text-gray-500 mt-1">
                  {formData.message.length}/500文字
                </div>
              </div>

              {/* Submit Button */}
              <div className="pt-4">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
                >
                  {isSubmitting ? '送信中...' : 'プライバシーポリシーに同意して送信する'}
                </button>
                <p className="text-xs text-gray-500 text-center mt-2">
                  個別相談は60分・オンライン可・無理な勧誘なし
                </p>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
