import React, { useState } from 'react';

function AdRegistrationSelection({ t, onPageChange }) {
  const [selectedOption, setSelectedOption] = useState(null);

  const handleOptionSelect = (option) => {
    setSelectedOption(option);
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      {/* 页面标题 */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-800 mb-2">{t.adRegistrationTitle || '광고 등록'}</h1>
        
        {/* 面包屑导航 */}
        <div className="flex items-center text-sm text-gray-600 mb-6">
          <span>{t.adRegistrationNav || '기업안내'}</span>
          <span className="mx-2">></span>
          <span className="text-blue-600">{t.adRegistrationMethodNav || '광고 유형 선택'}</span>
        </div>
      </div>

      {/* 注册方式选择区域 */}
      <div className="grid grid-cols-2 gap-8 mb-8">
        {/* 일반등록 */}
        <div className="relative">
          {/* 用户信息提示气泡 - 贴合在框上方 */}
          <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white px-4 py-2 rounded-lg text-sm whitespace-nowrap">
            <span>esm119님에게 추천드려요</span>
            {/* 气泡箭头 */}
            <div className="absolute top-full left-1/2 transform -translate-x-1/2">
              <div className="w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-800"></div>
            </div>
          </div>
          
          <div className={`bg-white rounded-lg shadow-sm border p-8 text-center cursor-pointer transition-all duration-200 ${
            selectedOption === 'general' 
              ? 'border-blue-500 bg-blue-50 shadow-md' 
              : 'border-gray-200 hover:border-blue-300 hover:shadow-md'
          }`}
          onClick={() => handleOptionSelect('general')}>
          <h2 className="text-xl font-bold text-gray-800 mb-2">
            {t.language === 'en' ? 'Standard Registration' : (t.generalRegistration || '일반등록')}
            <span className="text-blue-500 text-sm ml-2">ⓘ</span>
          </h2>
          <p className="text-gray-600 text-sm mb-8">
            {t.generalRegistrationDesc || '24시간 운영 관리가 불편한 상품이라면 광고 기능해요.'}
          </p>
          
          {/* 插图区域 */}
          <div className="mb-8 flex justify-center">
            <div className="relative w-64 h-48 bg-gradient-to-br from-blue-100 to-blue-200 rounded-lg flex items-center justify-center">
              {/* 装饰性图标 */}
              <div className="absolute top-4 left-4 w-8 h-8 bg-green-400 rounded-full"></div>
              <div className="absolute top-8 right-6 w-6 h-6 bg-blue-400 rounded-full"></div>
              <div className="absolute bottom-6 left-8 w-4 h-4 bg-yellow-400 rounded-full"></div>
              
              {/* 主要图标 */}
              <div className="bg-white rounded-lg p-4 shadow-md transform rotate-12">
                <div className="w-16 h-12 bg-blue-500 rounded flex items-center justify-center">
                  <span className="text-white text-lg">📄</span>
                </div>
              </div>
              <div className="bg-white rounded-lg p-4 shadow-md transform -rotate-6 ml-4">
                <div className="w-16 h-12 bg-orange-400 rounded flex items-center justify-center">
                  <span className="text-white text-lg">🍞</span>
                </div>
              </div>
            </div>
          </div>
          
          <button 
            className={`w-full max-w-xs py-3 px-6 rounded-lg border transition-colors ${
              selectedOption === 'general'
                ? 'bg-blue-500 text-white border-blue-500 hover:bg-blue-600'
                : 'bg-gray-100 text-gray-600 border-gray-300 hover:bg-gray-200'
            }`}
            onClick={(e) => {
              e.stopPropagation();
              handleOptionSelect('general');
            }}
          >
            {selectedOption === 'general' ? '✓ 선택됨' : (t.selectButton || '선택')}
          </button>
          </div>
        </div>

        {/* 대량등록 */}
        <div className={`bg-white rounded-lg shadow-sm border p-8 text-center cursor-pointer transition-all duration-200 ${
          selectedOption === 'bulk' 
            ? 'border-blue-500 bg-blue-50 shadow-md' 
            : 'border-gray-200 hover:border-blue-300 hover:shadow-md'
        }`}
        onClick={() => handleOptionSelect('bulk')}>
          <h2 className="text-xl font-bold text-gray-800 mb-2">
            {t.bulkRegistration || '대량등록'}
            <span className="text-blue-500 text-sm ml-2">ⓘ</span>
          </h2>
          <p className="text-gray-600 text-sm mb-8">
            {t.bulkRegistrationDesc || '24시간 운영 관리가 불편한 상품이라면 광고 기능해요.'}
          </p>
          
          {/* 插图区域 */}
          <div className="mb-8 flex justify-center">
            <div className="relative w-64 h-48 bg-gradient-to-br from-green-100 to-green-200 rounded-lg flex items-center justify-center">
              {/* 装饰性图标 */}
              <div className="absolute top-4 left-4 w-8 h-8 bg-green-400 rounded-full"></div>
              <div className="absolute top-8 right-6 w-6 h-6 bg-blue-400 rounded-full"></div>
              <div className="absolute bottom-6 left-8 w-4 h-4 bg-yellow-400 rounded-full"></div>
              
              {/* 主要图标 */}
              <div className="bg-white rounded-lg p-4 shadow-md transform rotate-12">
                <div className="w-16 h-12 bg-blue-500 rounded flex items-center justify-center">
                  <span className="text-white text-lg">📄</span>
                </div>
              </div>
              <div className="bg-white rounded-lg p-4 shadow-md transform -rotate-6 ml-4">
                <div className="w-16 h-12 bg-orange-400 rounded flex items-center justify-center">
                  <span className="text-white text-lg">🍞</span>
                </div>
              </div>
            </div>
          </div>
          
          <button 
            className={`w-full max-w-xs py-3 px-6 rounded-lg border transition-colors ${
              selectedOption === 'bulk'
                ? 'bg-blue-500 text-white border-blue-500 hover:bg-blue-600'
                : 'bg-gray-100 text-gray-600 border-gray-300 hover:bg-gray-200'
            }`}
            onClick={(e) => {
              e.stopPropagation();
              handleOptionSelect('bulk');
            }}
          >
            {selectedOption === 'bulk' ? '✓ 선택됨' : (t.selectButton || '선택')}
          </button>
        </div>
      </div>

      {/* 底部按钮 */}
      <div className="flex justify-center">
          <button 
            className={`w-full max-w-xs py-3 px-6 rounded-lg border transition-colors ${
              selectedOption
                ? 'bg-blue-500 hover:bg-blue-600 text-white cursor-pointer'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
            disabled={!selectedOption}
            onClick={() => {
              if (selectedOption && selectedOption === 'general' && onPageChange) {
                onPageChange('campaignCreation');
              } else if (selectedOption && selectedOption === 'bulk' && onPageChange) {
                onPageChange('bulkCreation');
              } else if (selectedOption) {
                alert(`${selectedOption === 'general' ? '일반등록' : '대량등록'} 방식이 선택되었습니다.`);
              }
            }}
          >
            {t.nextButton || '다음'}
          </button>
      </div>
    </div>
  );
}

export default AdRegistrationSelection;
