import React from 'react';

function AdCreationSection({ t }) {
  return (
    <section className="p-6 m-6 bg-white rounded-lg shadow-sm">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">{t.adCreationTitle}</h2>
        <p className="text-gray-600">{t.adCreationSubtitle}</p>
      </div>
      
      <div className="flex items-center justify-between mb-8">
        <div className="text-center">
          <div className="text-sm text-gray-500 mb-4">우리회사</div>
          <div className="flex space-x-2 mb-4">
            <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white text-sm">2</div>
            <div className="w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center text-white text-sm">5</div>
            <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white text-sm">16</div>
            <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center text-white text-sm">4</div>
            <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center text-white text-sm">19</div>
            <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center text-gray-600 text-sm">+</div>
          </div>
          <div className="text-sm text-gray-500">경쟁업체</div>
        </div>
        
        <div className="flex-1 mx-8">
          <div className="bg-gray-100 p-6 rounded-lg text-center">
            <div className="w-12 h-12 bg-blue-500 rounded-full mx-auto mb-4 flex items-center justify-center">
              <span className="text-white text-lg">📈</span>
            </div>
            <div className="text-sm text-gray-600 mb-2">대표업체 광고현황</div>
            <div className="text-xs text-gray-500">광고를 통해 매출이 상승하고 있어요</div>
          </div>
        </div>
        
        <div className="text-right">
          <div className="text-sm text-gray-500 mb-2">어제 · 20년 · 지난 구매</div>
          <button className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition-colors">
            {t.startNow}
          </button>
        </div>
      </div>
      
      <div className="grid grid-cols-3 gap-6">
        <div className="text-center">
          <h3 className="font-bold text-gray-800 mb-2">{t.myData}</h3>
          <p className="text-sm text-gray-600">{t.myDataDesc}</p>
        </div>
        <div className="text-center">
          <h3 className="font-bold text-gray-800 mb-2">{t.myPerformance}</h3>
          <p className="text-sm text-gray-600">{t.myPerformanceDesc}</p>
        </div>
        <div className="text-center">
          <h3 className="font-bold text-gray-800 mb-2">{t.integratedReport}</h3>
          <p className="text-sm text-gray-600">{t.integratedReportDesc}</p>
        </div>
      </div>
    </section>
  );
}

export default AdCreationSection;
