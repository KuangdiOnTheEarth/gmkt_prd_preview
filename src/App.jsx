import React, { useState } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import HeroBanner from './components/HeroBanner';
import AdCreationSection from './components/AdCreationSection';
import AdToolsSection from './components/AdToolsSection';
import PromotionBanner from './components/PromotionBanner';
import ResourcesSection from './components/ResourcesSection';
import ContactSection from './components/ContactSection';
import CampaignManagement from './components/CampaignManagement';
import CampaignReport from './components/CampaignReport';
import AdgroupManagement from './components/AdgroupManagement';
import ManualManagement from './components/ManualManagement';
import SemiManualManagement from './components/SemiManualManagement';
import AutoManagement from './components/AutoManagement';
import AdRegistrationSelection from './components/AdRegistrationSelection';
import CampaignCreation from './components/CampaignCreation';
import AdgroupCreation from './components/AdgroupCreation';
import BulkCreation from './components/BulkCreation';
import LanguageToggle from './components/LanguageToggle';
import { translations } from './utils/translations';

function App() {
  const [language, setLanguage] = useState('ko');
  const [currentPage, setCurrentPage] = useState('home');
  const [showOverlay, setShowOverlay] = useState(false);
  const [selectedCampaign, setSelectedCampaign] = useState(null);
  const [selectedGroup, setSelectedGroup] = useState(null);
  const [currentAccount, setCurrentAccount] = useState('in_operation_seller');
  const [campaignCreationData, setCampaignCreationData] = useState(null);
  const t = { ...translations[language], language };

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'ko' ? 'en' : 'ko');
  };

  const handlePageChange = (page, campaignData = null, groupData = null) => {
    setCurrentPage(page);
    if (campaignData) {
      setSelectedCampaign(campaignData);
      // 如果是从Campaign Creation页面传来的数据，保存到campaignCreationData
      if (page === 'adgroupCreation') {
        setCampaignCreationData(campaignData);
      }
    }
    if (groupData) {
      setSelectedGroup(groupData);
    }
  };

  const handleAccountChange = (accountKey) => {
    setCurrentAccount(accountKey);
    // 切换账户时回到首页
    setCurrentPage('home');
  };

  const toggleOverlay = () => {
    setShowOverlay(!showOverlay);
  };

  // 设置全局页面切换函数
  React.useEffect(() => {
    window.onPageChange = handlePageChange;
    return () => {
      window.onPageChange = null;
    };
  }, []);

  // 获取当前页面的UI标签配置
  const getCurrentPageTags = () => {
    if (currentPage === 'campaign') {
      return [
        { id: '1-a', text: '1-a', top: '80px', left: '30px' },
        { id: '1-b', text: '1-b', top: '80px', left: '350px' },
        { id: '1-c', text: '1-c', top: '200px', left: '30px' },
        { id: '2-a', text: '2-a', top: '80px', left: '710px' },
        { id: '2-b', text: '2-b', top: '80px', left: '1050px' },
        { id: '2-b-i', text: '2-b-i', top: '120px', left: '1320px' },
        { id: '2-b-ii', text: '2-b-ii', top: '170px', left: '1050px' },
        { id: '2-b-iii', text: '2-b-iii', top: '400px', left: '1090px' },
        { id: '3', text: '3', top: '320px', left: '30px' },
        { id: '4', text: '4', top: '490px', left: '30px' }
      ];
    } else if (currentPage === 'campaignReport') {
      return [
        { id: 'r-1', text: 'R-1', top: '100px', left: '50px' },
        { id: 'r-2', text: 'R-2', top: '200px', left: '200px' },
        { id: 'r-3', text: 'R-3', top: '300px', left: '400px' },
        { id: 'r-4', text: 'R-4', top: '400px', left: '600px' }
      ];
    }
    // 其他页面返回空数组，显示空蒙版
    return [];
  };

  const renderMainContent = () => {
    if (currentPage === 'campaign') {
      return <CampaignManagement t={t} onCampaignClick={handlePageChange} />;
    } else if (currentPage === 'campaignReport') {
      return <CampaignReport t={t} />;
    } else if (currentPage === 'adgroup') {
      return <AdgroupManagement t={t} campaignName={selectedCampaign?.name} onGroupClick={handlePageChange} />;
    } else if (currentPage === 'manual') {
      return <ManualManagement t={t} campaignName={selectedCampaign?.name} groupName={selectedGroup?.name} />;
    } else if (currentPage === 'semiManual') {
      return <SemiManualManagement t={t} campaignName={selectedCampaign?.name} groupName={selectedGroup?.name} />;
    } else if (currentPage === 'auto') {
      return <AutoManagement t={t} campaignName={selectedCampaign?.name} groupName={selectedGroup?.name} />;
    } else if (currentPage === 'adRegistration') {
      return <AdRegistrationSelection t={t} onPageChange={handlePageChange} />;
    } else if (currentPage === 'campaignCreation') {
      return <CampaignCreation t={t} savedData={campaignCreationData} />;
    } else if (currentPage === 'adgroupCreation') {
      return <AdgroupCreation t={t} campaignData={campaignCreationData} />;
    } else if (currentPage === 'bulkCreation') {
      return <BulkCreation t={t} />;
    }
    
    // 根据当前账户类型显示不同的首页内容
    if (currentAccount === 'new_seller') {
      return (
        <>
          <HeroBanner t={t} />
          <AdCreationSection t={t} />
          <AdToolsSection t={t} />
          <PromotionBanner t={t} />
          <ResourcesSection t={t} />
          <ContactSection t={t} />
        </>
      );
    } else if (currentAccount === 'in_operation_seller') {
      // in_operation_seller 专用首页布局
      return (
        <div className="p-6 bg-gray-50 min-h-screen">
          {/* 1. 顶部提示横幅 */}
          <div className="bg-blue-50 border-l-4 border-blue-400 p-4 mb-6 rounded-r-lg">
            <div className="flex items-center">
              <span className="text-blue-600 mr-2">💡</span>
              <span className="text-blue-800 text-sm">
                {t.language === 'en' 
                  ? 'Check out the latest advertising features and optimization suggestions.' 
                  : '최신 광고 기능과 최적화 제안사항을 확인해보세요.'
                }
              </span>
            </div>
          </div>

          {/* 2. 캠페인 상태 */}
          <div className="grid grid-cols-2 gap-6 mb-6">
            {/* 2-1 캠페인 상태 카드 */}
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <h3 className="text-lg font-bold text-gray-800 mb-4">
                {t.language === 'en' ? 'Campaign Status' : '캠페인 상태'}
              </h3>
              <div className="grid grid-cols-4 gap-4">
                <div className="text-center">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-2 mx-auto">
                    <span className="text-blue-600 font-bold">1</span>
                  </div>
                  <div className="text-xs text-gray-600">{t.language === 'en' ? 'Active' : '활성'}</div>
                  <div className="text-sm font-bold">{t.language === 'en' ? '1 campaign' : '1개'}</div>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center mb-2 mx-auto">
                    <span className="text-gray-600 font-bold">0</span>
                  </div>
                  <div className="text-xs text-gray-600">{t.language === 'en' ? 'Paused' : '일시정지'}</div>
                  <div className="text-sm font-bold">{t.language === 'en' ? '0 campaigns' : '0개'}</div>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center mb-2 mx-auto">
                    <span className="text-gray-600 font-bold">0</span>
                  </div>
                  <div className="text-xs text-gray-600">{t.language === 'en' ? 'Ended' : '종료됨'}</div>
                  <div className="text-sm font-bold">{t.language === 'en' ? '0 campaigns' : '0개'}</div>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-2 mx-auto">
                    <span className="text-red-600 font-bold">0</span>
                  </div>
                  <div className="text-xs text-gray-600">{t.language === 'en' ? 'Issues' : '문제발생'}</div>
                  <div className="text-sm font-bold">{t.language === 'en' ? '0 campaigns' : '0개'}</div>
                </div>
              </div>
            </div>

            {/* 2-2 광고 예산 */}
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <h3 className="text-lg font-bold text-gray-800 mb-4">
                {t.language === 'en' ? 'Ad Budget' : '광고 예산'}
              </h3>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 mb-2">200,000{t.won || '원'}</div>
                <div className="text-sm text-gray-600 mb-4">
                  {t.language === 'en' ? 'Available Budget' : '사용 가능한 예산'}
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3 mb-4">
                  <div className="bg-gradient-to-r from-teal-400 to-yellow-400 h-3 rounded-full" style={{width: '60%'}}></div>
                </div>
                <div className="grid grid-cols-2 gap-4 text-xs">
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-teal-400 rounded-full mr-2"></div>
                    <span>{t.language === 'en' ? 'Used: 112,000' : '사용됨: 112,000원'}</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-yellow-400 rounded-full mr-2"></div>
                    <span>{t.language === 'en' ? 'Remaining: 88,000' : '잔여: 88,000원'}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 3. 광고 성과 */}
          <div className="grid grid-cols-2 gap-6 mb-6">
            {/* 3-1 광고비 60,000원 낭비 */}
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-gray-800">
                  {t.language === 'en' ? 'Budget Optimization' : '광고비 최적화'}
                </h3>
                <span className="text-xs text-gray-500">
                  {t.language === 'en' ? 'Last 7 days' : '최근 7일'}
                </span>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-orange-600 mb-2">
                  {t.language === 'en' ? '60,000 KRW' : '광고비가 60,000원'}
                </div>
                <div className="text-sm text-gray-600 mb-4">
                  {t.language === 'en' ? 'could be optimized' : '낭비되고 있어요.'}
                </div>
                <div className="text-xs text-gray-500 mb-4">
                  {t.language === 'en' ? 'Optimize with AI suggestions' : '인공지능 최적화 제안으로 개선하세요'}
                </div>
                <div className="text-4xl mb-2">💡</div>
              </div>
            </div>

            {/* 3-2 광고 노출 위치 안내 */}
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <h3 className="text-lg font-bold text-gray-800 mb-4">
                {t.language === 'en' ? 'Ad Placement Guide' : '광고 노출 위치 안내'}
              </h3>
              <div className="grid grid-cols-3 gap-2 mb-4">
                <div className="bg-blue-100 p-2 rounded text-center">
                  <div className="text-xs text-blue-800">{t.language === 'en' ? 'Search' : '검색 결과'}</div>
                </div>
                <div className="bg-blue-100 p-2 rounded text-center">
                  <div className="text-xs text-blue-800">{t.language === 'en' ? 'Category' : '카테고리'}</div>
                </div>
                <div className="bg-blue-100 p-2 rounded text-center">
                  <div className="text-xs text-blue-800">{t.language === 'en' ? 'Product' : '상품 상세'}</div>
                </div>
              </div>
              <div className="text-xs text-gray-600 text-center">
                {t.language === 'en' 
                  ? 'Your ads are displayed in optimal positions' 
                  : '귀하의 광고가 최적의 위치에 노출되고 있습니다'
                }
              </div>
            </div>
          </div>

          {/* 4. 지표 */}
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 mb-6">
            <h3 className="text-lg font-bold text-gray-800 mb-4">
              {t.language === 'en' ? 'Performance Indicators' : '지표'}
            </h3>
            <div className="grid grid-cols-5 gap-6">
              <div className="text-center">
                <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center mb-2 mx-auto">
                  <span className="text-gray-600">📊</span>
                </div>
                <div className="text-xs text-gray-600 mb-1">{t.language === 'en' ? 'Impressions' : '노출'}</div>
                <div className="text-lg font-bold">38{t.language === 'en' ? '' : '회'}</div>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center mb-2 mx-auto">
                  <span className="text-gray-600">👆</span>
                </div>
                <div className="text-xs text-gray-600 mb-1">{t.language === 'en' ? 'CPC' : 'CPC'}</div>
                <div className="text-lg font-bold text-red-500">210</div>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center mb-2 mx-auto">
                  <span className="text-gray-600">💰</span>
                </div>
                <div className="text-xs text-gray-600 mb-1">{t.language === 'en' ? 'GMV' : 'GMV'}</div>
                <div className="text-lg font-bold text-red-500">21000</div>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center mb-2 mx-auto">
                  <span className="text-gray-600">💸</span>
                </div>
                <div className="text-xs text-gray-600 mb-1">{t.language === 'en' ? 'Cost' : '비용'}</div>
                <div className="text-lg font-bold text-red-500">10000</div>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center mb-2 mx-auto">
                  <span className="text-gray-600">📈</span>
                </div>
                <div className="text-xs text-gray-600 mb-1">{t.language === 'en' ? 'ROAS' : 'ROAS'}</div>
                <div className="text-lg font-bold text-red-500">200%</div>
              </div>
            </div>
            
            {/* 성과 차트 */}
            <div className="mt-6">
              <div className="h-32 bg-gray-50 rounded-lg flex items-center justify-center relative">
                <svg className="w-full h-full" viewBox="0 0 400 120">
                  <polyline
                    fill="none"
                    stroke="#3b82f6"
                    strokeWidth="2"
                    points="20,100 60,80 100,60 140,70 180,50 220,40 260,45 300,35 340,30 380,25"
                  />
                  {[20,60,100,140,180,220,260,300,340,380].map((x, index) => {
                    const yValues = [100,80,60,70,50,40,45,35,30,25];
                    return (
                      <circle key={index} cx={x} cy={yValues[index]} r="3" fill="#3b82f6" />
                    );
                  })}
                </svg>
                <div className="absolute bottom-2 left-4 text-xs text-gray-500">
                  {t.language === 'en' ? 'Weekly trend: 69,800 KRW' : '주간 추이: 69,800원'}
                </div>
              </div>
            </div>
          </div>

          {/* 5. 바로가기 */}
          <div className="grid grid-cols-3 gap-6 mb-6">
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 text-center cursor-pointer hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-3 mx-auto">
                <span className="text-purple-600">📊</span>
              </div>
              <h4 className="font-medium text-gray-800 mb-2">
                {t.language === 'en' ? 'Ad Analytics' : '광고 분석하기'}
              </h4>
              <p className="text-xs text-gray-600">
                {t.language === 'en' ? 'Analyze performance data' : '나만의 데이터로 차별화 분석'}
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 text-center cursor-pointer hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-3 mx-auto">
                <span className="text-blue-600">📈</span>
              </div>
              <h4 className="font-medium text-gray-800 mb-2">
                {t.language === 'en' ? 'Optimization' : '유튜브'}
              </h4>
              <p className="text-xs text-gray-600">
                {t.language === 'en' ? 'Optimize ad performance' : '나만의 데이터로 차별화 분석'}
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 text-center cursor-pointer hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-3 mx-auto">
                <span className="text-green-600">📋</span>
              </div>
              <h4 className="font-medium text-gray-800 mb-2">
                {t.language === 'en' ? 'Activity Guide' : '활동 가이드'}
              </h4>
              <p className="text-xs text-gray-600">
                {t.language === 'en' ? 'Learn best practices' : '나만의 데이터로 차별화 분석'}
              </p>
            </div>
          </div>

          {/* 6. 다양한 사이트에 내 상품이 노출되는 */}
          <div className="bg-gradient-to-r from-teal-400 to-green-400 text-white p-6 rounded-lg mb-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold mb-2">
                  {t.language === 'en' 
                    ? 'Your products are displayed on various sites' 
                    : '다양한 사이트에 내 상품이 노출되는'
                  }
                </h3>
                <p className="text-sm opacity-90">
                  {t.language === 'en' 
                    ? 'Maximize your reach with multi-platform advertising' 
                    : '가치있는 매체에서의 이용해 보세요!'
                  }
                </p>
              </div>
              <div className="text-6xl">🌐</div>
            </div>
          </div>

          {/* 7. 판매자님의 시간을 아끼기 위해 */}
          <div className="bg-gray-800 text-white p-6 rounded-lg">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <h3 className="text-xl font-bold mb-2">
                  {t.language === 'en' 
                    ? 'To save your time' 
                    : '판매자님의 시간을 아끼기 위해'
                  }
                </h3>
                <p className="text-gray-300 mb-4">
                  {t.language === 'en' 
                    ? 'What should we change?' 
                    : '무엇을 바꿔야 할까요?'
                  }
                </p>
              </div>
              <div className="flex-1 max-w-md mx-4">
                <textarea 
                  className="w-full h-20 p-3 rounded-lg bg-white text-gray-800 resize-none text-sm"
                  placeholder={t.language === 'en' 
                    ? 'Please share your feedback or suggestions for improvement...' 
                    : '광고 상품에 대한 문의사항이나 개선사항이 있으시면 언제든지 말씀해 주세요...'
                  }
                />
              </div>
              <button className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-medium transition-colors">
                {t.language === 'en' ? 'Submit Feedback' : '의견 문의하기'}
              </button>
            </div>
          </div>
        </div>
      );
    } else {
      // stopped_seller 专用首页布局
      return (
        <div className="p-6 bg-gray-50 min-h-screen">
          {/* 1. 顶部粉色横幅 */}
          <div className="bg-gradient-to-r from-pink-400 to-pink-500 text-white p-6 rounded-lg mb-6 relative overflow-hidden">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="text-4xl mr-4">🎁</div>
                <div>
                  <h2 className="text-xl font-bold mb-1">
                    {t.language === 'en' 
                      ? 'Special benefits are waiting for sellers who have stopped advertising!' 
                      : '다시 온 판매자들을 위해 준비한 혜택이 있는데'
                    }
                  </h2>
                  <p className="text-lg">
                    {t.language === 'en' 
                      ? 'Start advertising again!' 
                      : '다시 광고를 등록해봐!'
                    }
                  </p>
                </div>
              </div>
              <button className="bg-white bg-opacity-20 hover:bg-opacity-30 text-white px-6 py-3 rounded-lg font-medium transition-colors">
                {t.language === 'en' ? 'Check Benefits >' : '혜택확인 바로가기 >'}
              </button>
            </div>
            {/* 装饰元素 */}
            <div className="absolute top-4 right-8 w-3 h-3 bg-yellow-300 rounded-full"></div>
            <div className="absolute bottom-4 left-8 w-2 h-2 bg-blue-300 rounded-full"></div>
          </div>

          {/* 2. 蓝色ROAS提升横幅 */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-6 rounded-lg mb-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold mb-2">
                  {t.language === 'en' 
                    ? 'If you restart advertising now' 
                    : '과거 고료을 캠페인을 유지했다면'
                  }
                </h3>
                <div className="text-3xl font-bold">
                  {t.language === 'en' ? 'ROAS could increase by 200%!' : 'ROAS가 200%까지 상승했겠네요!'}
                </div>
                <p className="text-sm opacity-90 mt-2">
                  {t.language === 'en' 
                    ? 'Restart advertising and see the difference in sales.' 
                    : '광고를 다시 시작하고 판매 기회를 놓여 보세요.'
                  }
                </p>
              </div>
              <button className="bg-white text-blue-600 px-6 py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors">
                {t.language === 'en' ? 'Restart Ads' : '광고 재시작'}
              </button>
            </div>
          </div>

          {/* 3. 캠페인 상태 */}
          <div className="grid grid-cols-2 gap-6 mb-6">
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <h3 className="text-lg font-bold text-gray-800 mb-4">
                {t.language === 'en' ? 'Campaign Status' : '캠페인 상태'}
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center">
                  <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center mb-2 mx-auto">
                    <span className="text-gray-600 font-bold">3</span>
                  </div>
                  <div className="text-xs text-gray-600">{t.language === 'en' ? 'Stopped' : '정지됨'}</div>
                  <div className="text-sm font-bold text-red-500">3{t.language === 'en' ? ' campaigns' : '개'}</div>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center mb-2 mx-auto">
                    <span className="text-gray-600 font-bold">0</span>
                  </div>
                  <div className="text-xs text-gray-600">{t.language === 'en' ? 'Paused' : '일시정지'}</div>
                  <div className="text-sm font-bold">0{t.language === 'en' ? ' campaigns' : '개'}</div>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center mb-2 mx-auto">
                    <span className="text-gray-600 font-bold">2</span>
                  </div>
                  <div className="text-xs text-gray-600">{t.language === 'en' ? 'Budget Exhausted' : '예산소진'}</div>
                  <div className="text-sm font-bold text-orange-500">2{t.language === 'en' ? ' campaigns' : '개'}</div>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-2 mx-auto">
                    <span className="text-red-600 font-bold">1</span>
                  </div>
                  <div className="text-xs text-gray-600">{t.language === 'en' ? 'Issues' : '문제발생'}</div>
                  <div className="text-sm font-bold text-red-500">1{t.language === 'en' ? ' campaign' : '개'}</div>
                </div>
              </div>
            </div>

            {/* 4. 광고 예산 */}
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <h3 className="text-lg font-bold text-gray-800 mb-4">
                {t.language === 'en' ? 'Ad Budget' : '광고 예산'}
              </h3>
              <div className="text-center mb-4">
                <div className="text-3xl font-bold text-blue-600 mb-2">200,000{t.won || '원'}</div>
                <div className="text-sm text-gray-600 mb-4">
                  {t.language === 'en' ? 'Total Budget' : '총 예산'}
                </div>
              </div>
              
              {/* 预算分配条 */}
              <div className="space-y-2 mb-4">
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-teal-400 rounded-full mr-2"></div>
                    <span>{t.language === 'en' ? 'Search Ads' : '검색광고'}</span>
                  </div>
                  <span>112,000{t.won || '원'}</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-yellow-400 rounded-full mr-2"></div>
                    <span>{t.language === 'en' ? 'Category Ads' : '카테고리광고'}</span>
                  </div>
                  <span>36,000{t.won || '원'}</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-orange-400 rounded-full mr-2"></div>
                    <span>{t.language === 'en' ? 'Display Ads' : '디스플레이'}</span>
                  </div>
                  <span>8,000{t.won || '원'}</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-red-400 rounded-full mr-2"></div>
                    <span>{t.language === 'en' ? 'Others' : '기타'}</span>
                  </div>
                  <span>44,000{t.won || '원'}</span>
                </div>
              </div>
              
              <button className="w-full bg-blue-500 text-white py-2 rounded-lg text-sm hover:bg-blue-600 transition-colors">
                {t.language === 'en' ? 'Add Budget >' : '예산 충전하기 >'}
              </button>
            </div>
          </div>

          {/* 5. 매출 상승 시기별 알림 */}
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 mb-6">
            <h3 className="text-lg font-bold text-gray-800 mb-4">
              {t.language === 'en' ? 'Sales Growth Notifications by Period' : '매출 상승 시기별 알림'}
            </h3>
            
            <div className="grid grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-sm text-gray-600 mb-2">
                  {t.language === 'en' ? 'Mobile/Tablet Category' : '모바일/태블릿 카테고리'}
                </div>
                <div className="text-2xl font-bold text-teal-500 mb-2">79%</div>
                <div className="text-xs text-gray-500">
                  {t.language === 'en' ? 'A seller achieved 79% sales growth' : 'A 판매자가 실제 매출이 79%'}
                </div>
                <div className="text-xs text-teal-500 font-medium">
                  {t.language === 'en' ? 'increased' : '상승했어요'}
                </div>
                
                {/* 柱状图 */}
                <div className="mt-4 flex items-end justify-center space-x-2 h-20">
                  <div className="w-8 h-12 bg-gray-200 rounded-t"></div>
                  <div className="w-8 h-16 bg-teal-400 rounded-t"></div>
                </div>
                <div className="text-xs text-gray-500 mt-1">
                  {t.language === 'en' ? 'Before → After' : '이전 → 이후'}
                </div>
              </div>

              <div className="text-center">
                <div className="text-sm text-gray-600 mb-2">
                  {t.language === 'en' ? 'Electronics Category' : '전자식품 카테고리'}
                </div>
                <div className="text-2xl font-bold text-purple-500 mb-2">76%</div>
                <div className="text-xs text-gray-500">
                  {t.language === 'en' ? 'B seller achieved 76% sales growth' : 'B 판매자가 실제 매출이 76%'}
                </div>
                <div className="text-xs text-purple-500 font-medium">
                  {t.language === 'en' ? 'increased' : '상승했어요'}
                </div>
                
                {/* 柱状图 */}
                <div className="mt-4 flex items-end justify-center space-x-2 h-20">
                  <div className="w-8 h-10 bg-gray-200 rounded-t"></div>
                  <div className="w-8 h-16 bg-purple-500 rounded-t"></div>
                </div>
                <div className="text-xs text-gray-500 mt-1">
                  {t.language === 'en' ? 'Before → After' : '이전 → 이후'}
                </div>
              </div>

              <div className="text-center">
                <div className="text-sm text-gray-600 mb-2">
                  {t.language === 'en' ? 'Lifestyle Category' : '생활용품 카테고리'}
                </div>
                <div className="text-2xl font-bold text-pink-500 mb-2">52%</div>
                <div className="text-xs text-gray-500">
                  {t.language === 'en' ? 'C seller achieved 52% sales growth' : 'C 판매자가 실제 매출이 52%'}
                </div>
                <div className="text-xs text-pink-500 font-medium">
                  {t.language === 'en' ? 'increased' : '상승했어요'}
                </div>
                
                {/* 柱状图 */}
                <div className="mt-4 flex items-end justify-center space-x-2 h-20">
                  <div className="w-8 h-8 bg-gray-200 rounded-t"></div>
                  <div className="w-8 h-12 bg-pink-500 rounded-t"></div>
                </div>
                <div className="text-xs text-gray-500 mt-1">
                  {t.language === 'en' ? 'Before → After' : '이전 → 이후'}
                </div>
              </div>
            </div>
          </div>

          {/* 6. 공지사항 및 바로가기 */}
          <div className="grid grid-cols-2 gap-6 mb-6">
            {/* 6-1 공지사항 */}
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-gray-800">
                  {t.language === 'en' ? 'Announcements' : '공지사항'}
                </h3>
                <span className="text-xs text-gray-500">
                  {t.language === 'en' ? 'Latest 4 items' : '최근 4건'}
                </span>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center">
                  <span className="bg-red-500 text-white text-xs px-2 py-1 rounded mr-3">HOT</span>
                  <span className="text-sm text-gray-700 flex-1">
                    {t.language === 'en' ? 'New seller support program announcement' : '신규 판매자 지원 프로그램 안내'}
                  </span>
                  <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                </div>
                <div className="flex items-center">
                  <span className="bg-blue-500 text-white text-xs px-2 py-1 rounded mr-3">NEW</span>
                  <span className="text-sm text-gray-700 flex-1">
                    {t.language === 'en' ? 'Service improvement notice for 2022 3rd quarter' : '(서비스개선공지) 2022.3분기 내역 바뀌었습니다.'}
                  </span>
                </div>
                <div className="flex items-center">
                  <span className="bg-gray-500 text-white text-xs px-2 py-1 rounded mr-3">INFO</span>
                  <span className="text-sm text-gray-700 flex-1">
                    {t.language === 'en' ? 'System maintenance notice' : '시스템 점검 안내'}
                  </span>
                </div>
                <div className="flex items-center">
                  <span className="bg-green-500 text-white text-xs px-2 py-1 rounded mr-3">TIP</span>
                  <span className="text-sm text-gray-700 flex-1">
                    {t.language === 'en' ? 'Smart bidding strategy guide' : '스마트입찰 전략 가이드'}
                  </span>
                </div>
              </div>
            </div>

            {/* 6-2 바로가기 */}
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <h3 className="text-lg font-bold text-gray-800 mb-4">
                {t.language === 'en' ? 'Quick Access' : '바로가기'}
              </h3>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center cursor-pointer hover:bg-gray-50 p-4 rounded-lg transition-colors">
                  <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-3 mx-auto">
                    <span className="text-purple-600">📊</span>
                  </div>
                  <h4 className="font-medium text-gray-800 mb-2">
                    {t.language === 'en' ? 'Ad Analytics' : '광고 분석하기'}
                  </h4>
                  <p className="text-xs text-gray-600">
                    {t.language === 'en' ? 'Analyze with your own data' : '나만의 데이터로 차별화 분석'}
                  </p>
                </div>
                
                <div className="text-center cursor-pointer hover:bg-gray-50 p-4 rounded-lg transition-colors">
                  <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-3 mx-auto">
                    <span className="text-red-600">📺</span>
                  </div>
                  <h4 className="font-medium text-gray-800 mb-2">
                    {t.language === 'en' ? 'YouTube' : '유튜브'}
                  </h4>
                  <p className="text-xs text-gray-600">
                    {t.language === 'en' ? 'Analyze with your own data' : '나만의 데이터로 차별화 분석'}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 7. 반馈收集区域 */}
          <div className="bg-gray-800 text-white p-6 rounded-lg">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <h3 className="text-xl font-bold mb-2">
                  {t.language === 'en' 
                    ? 'To save sellers time' 
                    : '판매자님의 시간을 아끼기 위해'
                  }
                </h3>
                <p className="text-gray-300 mb-4">
                  {t.language === 'en' 
                    ? 'What should we change?' 
                    : '무엇을 바꿔야 할까요?'
                  }
                </p>
              </div>
              <div className="flex-1 max-w-md mx-4">
                <textarea 
                  className="w-full h-20 p-3 rounded-lg bg-white text-gray-800 resize-none text-sm"
                  placeholder={t.language === 'en' 
                    ? 'If you have any questions or improvements about advertising products, please let us know anytime. We are waiting for your valuable opinions for better service.' 
                    : '광고 상품에 대한 문의사항이나 개선사항이 있으시면 언제든지 말씀해 주세요. 더 나은 서비스를 위해 소중한 의견을 기다리고 있습니다.'
                  }
                />
              </div>
              <button className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-medium transition-colors">
                {t.language === 'en' ? 'Submit Opinion' : '의견 문의하기'}
              </button>
            </div>
          </div>
        </div>
      );
    }
  };

  const currentTags = getCurrentPageTags();

  return (
    <div className="min-h-screen bg-gray-50 relative">
      <Header t={t} onPageChange={handlePageChange} />
      <div className="flex">
        <Sidebar t={t} onPageChange={handlePageChange} currentPage={currentPage} onAccountChange={handleAccountChange} currentAccount={currentAccount} />
        <main className="flex-1 ml-64">
          {renderMainContent()}
        </main>
      </div>
      
      {/* 全局UI标签蒙版 */}
      {showOverlay && (
        <div className="fixed inset-0 bg-black bg-opacity-20 z-40 pointer-events-none">
          {currentTags.map((tag) => (
            <div
              key={tag.id}
              className="absolute bg-green-600 text-white px-2 py-1 text-xs font-bold rounded shadow-lg"
              style={{ top: tag.top, left: tag.left }}
            >
              {tag.text}
            </div>
          ))}
          {currentTags.length === 0 && (
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-white text-lg opacity-60">
              {t.noUITags || '当前页面暂无UI标签'}
            </div>
          )}
        </div>
      )}

      {/* 全局悬浮按钮 - 移到底部 */}
      <button
        onClick={toggleOverlay}
        className="fixed bottom-20 right-6 z-50 bg-purple-500 hover:bg-purple-600 text-white w-12 h-12 rounded-full shadow-lg flex items-center justify-center transition-all duration-300 hover:scale-110"
        title={showOverlay ? t.hideUITags || "Hide UI Tags" : t.showUITags || "Show UI Tags"}
      >
        <span className="font-bold text-sm">
          {showOverlay ? '👁️' : '🏷️'}
        </span>
      </button>

      <LanguageToggle language={language} onToggle={toggleLanguage} />
    </div>
  );
}

export default App;
