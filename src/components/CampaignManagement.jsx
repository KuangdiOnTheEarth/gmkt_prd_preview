import React, { useState } from 'react';

function CampaignManagement({ t, onCampaignClick }) {
  // 日历弹窗状态
  const [showCalendar, setShowCalendar] = useState(false);
  const [dateRange, setDateRange] = useState({
    start: '2025-10-07',
    end: '2025-10-07'
  });
  const [selectedPeriodType, setSelectedPeriodType] = useState('today');

  // 获取显示文本
  const getDisplayText = () => {
    switch (selectedPeriodType) {
      case 'today':
        return t.today || '오늘';
      case 'last7Days':
        return t.last7Days || '최근 7일';
      case 'last30Days':
        return t.last30Days || '최근 30일';
      case 'custom':
        return t.language === 'en' ? 'Customized' : '사용자 지정';
      default:
        return t.today || '오늘';
    }
  };

  const campaigns = [
    {
      id: 1,
      name: 'MM Campaign',
      status: '활성중',
      statusColor: 'green',
      budget: '21,350,230 / 40,000,000',
      clicks: '4,100,120',
      impressions: '83,020',
      cpc: '257',
      purchases: '200',
      sales: '50,000,000',
      isActive: true
    },
    {
      id: 2,
      name: 'AM Campaign',
      status: '운영중지',
      statusColor: 'gray',
      budget: '0 / 15,000,000',
      clicks: '0',
      impressions: '0',
      cpc: '-',
      purchases: '0',
      sales: '-',
      isActive: false
    },
    {
      id: 3,
      name: 'AA Campaign',
      status: '운영중지',
      statusColor: 'gray',
      budget: '1,087,341 / 20,000,000',
      clicks: '312,117',
      impressions: '5,342',
      cpc: '204',
      purchases: '12',
      sales: '901,280',
      isActive: false
    }
  ];

  return (
    <div className="p-6 bg-gray-50 min-h-screen relative">
      {/* 页面标题 */}
      <h1 className="text-2xl font-bold text-gray-800 mb-6">{t.allCampaigns || '모든 캠페인'}</h1>

      {/* 第一行：两个模块并排显示 */}
      <div className="grid grid-cols-2 gap-6 mb-6">
        {/* 左侧：合并的顶部模块 - 左上、右上、底部布局 */}
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="grid grid-cols-2 gap-6 mb-6">
            {/* 左上区域 - 집행 중인 캠페인 */}
            <div className="border-r border-gray-200 pr-6">
              <h3 className="text-sm text-gray-600 mb-3">{t.activeCampaigns || '집행 중인 캠페인'}</h3>
              <div className="text-3xl font-bold text-gray-800 mb-2">1{t.count || '개'}</div>
            </div>

            {/* 右上区域 - 일 광고비 소진 현황 */}
            <div className="pl-6">
              <h3 className="text-sm text-gray-600 mb-3">{t.dailyAdSpend || '일 광고비 소진 현황'}</h3>
              <div className="flex items-center space-x-3 mb-2">
                <div className="w-24 h-6 bg-green-200 rounded-lg relative overflow-hidden">
                  <div className="absolute inset-0 bg-green-400 rounded-lg" style={{width: '30%'}}></div>
                </div>
                <div className="text-xl font-bold text-gray-800">30%</div>
              </div>
              <div className="text-xs text-gray-500">22,437,571{t.won || '원'} / 65,000,000{t.won || '원'}</div>
            </div>
          </div>

          {/* 底部区域 - 상품 운영 현황 */}
          <div className="border-t border-gray-200 pt-4">
            <h3 className="text-base font-bold text-gray-800 mb-3">{t.productOperationStatus || '상품 운영 현황'}</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center space-x-2">
                <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                  <span className="text-gray-600 text-sm">🔟</span>
                </div>
                <div>
                  <div className="text-xs text-gray-600">세고 10개 이하</div>
                  <div className="text-lg font-bold text-red-500">7{t.count || '건'}</div>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                  <span className="text-gray-600 text-sm">🛒</span>
                </div>
                <div>
                  <div className="text-xs text-gray-600">판매 종료 7일</div>
                  <div className="text-lg font-bold text-red-500">6{t.count || '건'}</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 右侧：合并的销售机会和预存金模块 */}
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-base font-bold text-gray-800 mb-4">{t.checkAdditionalSales || '추가 매출 기회를 확인해보세요'}</h3>
          
          <div className="grid grid-cols-2 gap-4">
            {/* 左侧 - N개 상품 매출 올리기 */}
            <div className="border border-gray-200 p-3 rounded-lg">
              <h4 className="text-xs text-gray-600 mb-3">{t.nProductSales || 'N개 상품 매출 올리기'}</h4>
              <div className="flex space-x-2 mb-3">
                <div className="w-12 h-12 bg-black rounded-lg border-2 border-blue-400 flex items-center justify-center overflow-hidden">
                  <img 
                    src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=48&h=48&fit=crop&crop=center" 
                    alt="Product 1" 
                    className="w-full h-full object-cover rounded"
                  />
                </div>
                <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center overflow-hidden">
                  <img 
                    src="https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=48&h=48&fit=crop&crop=center" 
                    alt="Product 2" 
                    className="w-full h-full object-cover rounded"
                  />
                </div>
                <div className="w-12 h-12 bg-teal-200 rounded-lg flex items-center justify-center overflow-hidden">
                  <img 
                    src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=48&h=48&fit=crop&crop=center" 
                    alt="Product 3" 
                    className="w-full h-full object-cover rounded"
                  />
                </div>
              </div>
            </div>

            {/* 右侧 - 사용 가능 예치금 */}
            <div className="border border-gray-200 p-3 rounded-lg">
              <h4 className="text-xs text-gray-600 mb-2">{t.availableDeposit || '사용 가능 예치금'}</h4>
              <div className="text-xl font-bold text-gray-800 mb-2">000,000,000{t.won || '원'}</div>
              <button className="bg-teal-600 text-white px-3 py-1 rounded-lg text-xs hover:bg-teal-700 transition-colors mb-2 w-full">
                {t.deposit || '충전하기'}
              </button>
              <div className="bg-orange-500 text-white text-xs px-2 py-1 rounded-lg text-center">
                {t.depositWarning || 'N월 내에 광고가 중단될 수 있어요.'}
              </div>
            </div>
          </div>
        </div>
      </div>

        {/* 광고 성과 요약 */}
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-gray-800">{t.adPerformanceSummary || '광고 성과 요약'}</h3>
            <div className="relative">
              <button 
                className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg bg-white hover:bg-gray-50 transition-colors text-sm text-gray-600"
                onClick={() => setShowCalendar(!showCalendar)}
              >
                <span>{getDisplayText()}</span>
                <span>|</span>
                <span>{dateRange.start} ~ {dateRange.end}</span>
                <span>📅</span>
              </button>

              {/* 日历下拉弹窗 */}
              {showCalendar && (
                <div className="absolute right-0 top-full mt-2 bg-white border border-gray-200 rounded-lg shadow-lg z-50 p-4 w-80">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="text-sm font-medium text-gray-700">{t.dateSelection || '날짜 선택'}</h4>
                    <button 
                      className="text-gray-400 hover:text-gray-600"
                      onClick={() => setShowCalendar(false)}
                    >
                      ✕
                    </button>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div>
                      <label className="block text-xs text-gray-600 mb-1">{t.startDate || '시작일'}</label>
                      <input 
                        type="date" 
                        className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                        value={dateRange.start}
                        onChange={(e) => {
                          setDateRange(prev => ({ ...prev, start: e.target.value }));
                          setSelectedPeriodType('custom');
                        }}
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-gray-600 mb-1">{t.endDate || '종료일'}</label>
                      <input 
                        type="date" 
                        className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                        value={dateRange.end}
                        onChange={(e) => {
                          setDateRange(prev => ({ ...prev, end: e.target.value }));
                          setSelectedPeriodType('custom');
                        }}
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex space-x-2">
                      <button 
                        className="px-3 py-1 text-xs bg-gray-100 text-gray-600 rounded hover:bg-gray-200 transition-colors"
                        onClick={() => {
                          const today = new Date().toISOString().split('T')[0];
                          setDateRange({ start: today, end: today });
                          setSelectedPeriodType('today');
                        }}
                      >
                        {t.today || '오늘'}
                      </button>
                      <button 
                        className="px-3 py-1 text-xs bg-gray-100 text-gray-600 rounded hover:bg-gray-200 transition-colors"
                        onClick={() => {
                          const today = new Date();
                          const weekAgo = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);
                          setDateRange({ 
                            start: weekAgo.toISOString().split('T')[0], 
                            end: today.toISOString().split('T')[0] 
                          });
                          setSelectedPeriodType('last7Days');
                        }}
                      >
                        {t.last7Days || '최근 7일'}
                      </button>
                      <button 
                        className="px-3 py-1 text-xs bg-gray-100 text-gray-600 rounded hover:bg-gray-200 transition-colors"
                        onClick={() => {
                          const today = new Date();
                          const monthAgo = new Date(today.getTime() - 30 * 24 * 60 * 60 * 1000);
                          setDateRange({ 
                            start: monthAgo.toISOString().split('T')[0], 
                            end: today.toISOString().split('T')[0] 
                          });
                          setSelectedPeriodType('last30Days');
                        }}
                      >
                        {t.last30Days || '최근 30일'}
                      </button>
                    </div>
                    <button 
                      className="px-4 py-2 bg-blue-500 text-white text-sm rounded hover:bg-blue-600 transition-colors"
                      onClick={() => setShowCalendar(false)}
                    >
                      {t.apply || '적용'}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        <div className="grid grid-cols-3 gap-8">
          <div className="text-center">
            <h4 className="text-sm text-gray-600 mb-2">{t.adROAS || '광고 수익률(ROAS)'}</h4>
            <div className="text-4xl font-bold">000%</div>
            <div className="text-sm text-blue-500">({t.comparedToPrevious || '동 기간 대비'} ▲ 12%)</div>
          </div>
          <div className="text-center">
            <h4 className="text-sm text-gray-600 mb-2">{t.adSpend || '광고로 인한 거래액'}</h4>
            <div className="text-4xl font-bold">00,000,000{t.won || '원'}</div>
            <div className="text-sm text-blue-500">({t.comparedToPrevious || '동 기간 대비'} ▲ 35%)</div>
          </div>
          <div className="text-center">
            <h4 className="text-sm text-gray-600 mb-2">{t.adPurchases || '광고로 인한 주문건수'}</h4>
            <div className="text-4xl font-bold">000{t.count || '건'}</div>
            <div className="text-sm text-blue-500">({t.comparedToPrevious || '동 기간 대비'} ▲ 23%)</div>
          </div>
        </div>
      </div>

      {/* 검색 및 캠페인 테이블 통합 모듈 */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        {/* 검색 및 필터 영역 */}
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <div className="flex-1 max-w-md">
              <input
                type="text"
                placeholder={t.searchPlaceholder || '캠페인명, 상품명, 키워드, 광고 ID 검색 혹은 필터링'}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="flex items-center space-x-4">
              <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                <span className="mr-2">⬇️</span>
              </button>
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-600">{t.rowCount || '열 추가'}</span>
                <select className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option>{t.purchaseCount || '구매전환 외 11개'} ▼</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* 캠페인 테이블 */}
        <table className="w-full">
          <thead className="bg-gray-800 text-white">
            <tr>
              <th className="px-4 py-3 text-left">ON/OFF</th>
              <th className="px-4 py-3 text-left">{t.campaignName || '캠페인 명'}</th>
              <th className="px-4 py-3 text-left">{t.status || '상태'} ▼</th>
              <th className="px-4 py-3 text-left">{t.budgetSpend || '광고비 / 총예산'}</th>
              <th className="px-4 py-3 text-left">{t.clicks || '노출'}</th>
              <th className="px-4 py-3 text-left">{t.impressions || '클릭'}</th>
              <th className="px-4 py-3 text-left">CPC</th>
              <th className="px-4 py-3 text-left">{t.purchases || '구매'}</th>
              <th className="px-4 py-3 text-left">{t.sales || '매출'}</th>
            </tr>
          </thead>
          <tbody>
            {campaigns.map((campaign) => (
              <tr 
                key={campaign.id} 
                className="border-b border-gray-200 hover:bg-gray-50 cursor-pointer"
                onClick={() => onCampaignClick && onCampaignClick('adgroup', { name: campaign.name, id: campaign.id })}
              >
                <td className="px-4 py-3">
                  <div className="flex items-center">
                    <input type="checkbox" className="mr-2" onClick={(e) => e.stopPropagation()} />
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      campaign.isActive 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-gray-100 text-gray-800'
                    }`}>
                      {campaign.isActive ? 'ON' : 'OFF'}
                    </span>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center">
                    <span className="mr-2">⭐</span>
                    {campaign.name}
                  </div>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center">
                    <div className={`w-2 h-2 rounded-full mr-2 ${
                      campaign.statusColor === 'green' ? 'bg-green-500' : 'bg-gray-400'
                    }`}></div>
                    {campaign.status}
                  </div>
                </td>
                <td className="px-4 py-3 text-sm">{campaign.budget}</td>
                <td className="px-4 py-3">{campaign.clicks}</td>
                <td className="px-4 py-3">{campaign.impressions}</td>
                <td className="px-4 py-3">{campaign.cpc}</td>
                <td className="px-4 py-3">{campaign.purchases}</td>
                <td className="px-4 py-3">{campaign.sales}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default CampaignManagement;
