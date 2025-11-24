import React from 'react';

function ContactSection({ t }) {
  return (
    <section className="bg-gray-800 text-white p-8 m-6 rounded-lg">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold mb-2">{t.contactTitle}</h2>
          <p className="text-gray-300">{t.contactSubtitle}</p>
        </div>
        <div className="flex-1 max-w-md mx-8">
          <textarea 
            className="w-full h-24 p-4 rounded-lg bg-white text-gray-800 resize-none"
            placeholder="광고 상품에 대한 문의사항이나 개선사항이 있으시면 언제든지 말씀해 주세요. 더 나은 서비스를 위해 소중한 의견을 기다리고 있습니다."
          />
        </div>
        <button className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-3 rounded-lg font-medium transition-colors">
          {t.contactButton}
        </button>
      </div>
      
      {/* Footer promotion */}
      <div className="mt-8 pt-8 border-t border-gray-700 flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-300 mb-1">{t.footerPromo}</p>
          <p className="font-bold">{t.footerPromoDesc}</p>
        </div>
        <button className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg font-medium transition-colors">
          {t.startAd}
        </button>
      </div>
    </section>
  );
}

export default ContactSection;
