import React, { useEffect, useState } from 'react';

function ManualManagement({ t, campaignName, groupName }) {
  // 页面加载时滚动到顶部
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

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
  // 示例商品数据
  const products = [
    {
      id: 1,
      name: '상품 A',
      status: '운영중',
      statusColor: 'green',
      keyword: '키워드 A',
      maxBid: '최대 1,800원',
      impressions: '최대',
      clicks: '1,800원',
      ctr: '상향',
      cost: '',
      purchases: '',
      cpa: '',
      sales: '',
      roas: '',
      isActive: true
    },
    {
      id: 2,
      name: '상품 B',
      status: '운영중지',
      statusColor: 'gray',
      keyword: '키워드 B',
      maxBid: '키워드 B',
      impressions: '',
      clicks: '',
      ctr: '',
      cost: '',
      purchases: '',
      cpa: '',
      sales: '',
      roas: '',
      isActive: true
    },
    {
      id: 3,
      name: '상품 C',
      status: '운영중',
      statusColor: 'green',
      keyword: '키워드 C',
      maxBid: '키워드 C',
      impressions: '',
      clicks: '',
      ctr: '',
      cost: '',
      purchases: '',
      cpa: '',
      sales: '',
      roas: '',
      isActive: true
    },
    {
      id: 4,
      name: '상품 D',
      status: '운영중',
      statusColor: 'green',
      keyword: '키워드 D',
      maxBid: '키워드 D',
      impressions: '',
      clicks: '',
      ctr: '',
      cost: '',
      purchases: '',
      cpa: '',
      sales: '',
      roas: '',
      isActive: true
    }
  ];

  return (
    <div className="p-6 bg-gray-50 min-h-screen relative">
      {/* 面包屑导航 */}
      <div className="mb-4">
        <div className="flex items-center text-sm text-gray-600">
          <span>{t.allCampaignsNav || '모든 캠페인'}</span>
          <span className="mx-2">></span>
          <span>{campaignName || 'Test Campaign 1'}</span>
          <span className="mx-2">></span>
          <span className="text-green-600 font-medium">{groupName || 'Group 1'}</span>
        </div>
      </div>

      {/* 第一行：两个模块并排显示 */}
      <div className="grid grid-cols-2 gap-6 mb-6">
        {/* 左侧：合并的顶部模块 */}
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="grid grid-cols-2 gap-6 mb-6">
            {/* 1-a 집행 중인 상품 */}
            <div className="border-r border-gray-200 pr-6">
              <div className="bg-green-600 text-white text-xs px-2 py-1 rounded mb-2 inline-block">1-a</div>
              <h3 className="text-sm text-gray-600 mb-3">{t.activeProducts || '집행 중인 상품'}</h3>
              <div className="text-3xl font-bold text-gray-800 mb-2">4{t.count || '개'}</div>
            </div>

            {/* 1-b 일 광고비 소진 현황 */}
            <div className="pl-6">
              <div className="bg-green-600 text-white text-xs px-2 py-1 rounded mb-2 inline-block">1-b</div>
              <h3 className="text-sm text-gray-600 mb-3">{t.dailyAdSpendStatus || '일 광고비 소진 현황'}</h3>
              <div className="flex items-center space-x-3 mb-2">
                <div className="w-24 h-6 bg-green-200 rounded-lg relative overflow-hidden">
                  <div className="absolute inset-0 bg-green-400 rounded-lg" style={{width: '30%'}}></div>
                </div>
                <div className="text-xl font-bold text-gray-800">30%</div>
              </div>
              <div className="text-xs text-gray-500">22,437,571{t.won || '원'} / 65,000,000{t.won || '원'}</div>
            </div>
          </div>

          {/* 1-c 상품 운영 현황 */}
          <div className="border-t border-gray-200 pt-4">
            <div className="bg-green-600 text-white text-xs px-2 py-1 rounded mb-2 inline-block">1-c</div>
            <h3 className="text-base font-bold text-gray-800 mb-3">{t.productOperationStatusDetail || '상품 운영 현황'}</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center space-x-2">
                <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                  <span className="text-gray-600 text-sm">🔟</span>
                </div>
                <div>
                  <div className="text-xs text-gray-600">{t.lowStockProducts || '재고 10개 이하'}</div>
                  <div className="text-lg font-bold text-red-500">7{t.count || '건'}</div>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                  <span className="text-gray-600 text-sm">🛒</span>
                </div>
                <div>
                  <div className="text-xs text-gray-600">{t.salesEndingSoon || '판매 종료 7일'}</div>
                  <div className="text-lg font-bold text-red-500">6{t.count || '건'}</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 右侧：키워드 제안사항 */}
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="bg-green-600 text-white text-xs px-2 py-1 rounded mb-2 inline-block">2</div>
          <h3 className="text-base font-bold text-gray-800 mb-4">{t.keywordSuggestions || '키워드 제안사항'}</h3>
          
          {/* 手机图片和建议区域 */}
          <div className="flex items-start space-x-4">
            <div className="w-16 h-24 bg-gray-800 rounded-lg flex items-center justify-center overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=64&h=96&fit=crop&crop=center" 
                alt="Mobile App" 
                className="w-full h-full object-cover rounded-lg"
              />
            </div>
            <div className="flex-1">
              <div className="text-sm font-medium text-gray-800 mb-2">{t.whatKeyword || '어떤 키워드 어때요?'}</div>
              
              {/* 建议标签 */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="bg-green-600 text-white text-xs px-2 py-1 rounded">2-a</div>
                  <div className="text-xs text-gray-600">{t.suggestionType || '추천 키워드 유형'}</div>
                </div>
                
                <div className="grid grid-cols-3 gap-2 text-xs">
                  <div className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-center">
                    <div className="bg-green-600 text-white text-xs px-1 py-0.5 rounded mb-1 inline-block">2-b-i</div>
                    <div>{t.suggestion1 || '추천'}</div>
                  </div>
                  <div className="bg-gray-100 text-gray-800 px-2 py-1 rounded text-center">
                    <div className="bg-green-600 text-white text-xs px-1 py-0.5 rounded mb-1 inline-block">2-b-ii</div>
                    <div>{t.suggestion2 || '코루 콘텐'}</div>
                  </div>
                  <div className="bg-gray-100 text-gray-800 px-2 py-1 rounded text-center">
                    <div className="bg-green-600 text-white text-xs px-1 py-0.5 rounded mb-1 inline-block">2-b-iii</div>
                    <div>{t.suggestion3 || '관련 키워드'}</div>
                  </div>
                </div>
                
                {/* 具体建议 */}
                <div className="space-y-1 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-blue-600">{t.suggestion || '추천'}</span>
                    <span className="text-gray-600">{t.relatedKeyword || '코루 콘텐'}</span>
                    <span className="text-red-500">234,410 ▼</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-blue-600">{t.suggestion || '추천'}</span>
                    <span className="text-gray-600">PHA {t.suggestion || '추천'}</span>
                    <span className="text-green-500">123,023 ▲</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-blue-600">{t.suggestion || '추천'}</span>
                    <span className="text-gray-600">{t.related || '관련'}</span>
                    <span className="text-green-500">534,301 ▲</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3-a 광고 성과 요약 */}
      <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 mb-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center">
            <div className="bg-green-600 text-white text-xs px-2 py-1 rounded mr-2">3-a</div>
            <h3 className="text-lg font-bold text-gray-800">{t.adPerformanceSummaryDetail || '광고 성과 요약'}</h3>
          </div>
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
            <h4 className="text-sm text-gray-600 mb-2">{t.adRoas || '광고 수익률(ROAS)'}</h4>
            <div className="text-4xl font-bold">000%</div>
            <div className="text-sm text-blue-500">({t.samePeriodComparison || '동 기간 대비'} ▲ 12%)</div>
          </div>
          <div className="text-center">
            <h4 className="text-sm text-gray-600 mb-2">{t.adRevenue || '광고로 인한 거래액'}</h4>
            <div className="text-4xl font-bold">00,000,000{t.won || '원'}</div>
            <div className="text-sm text-blue-500">({t.samePeriodComparison || '동 기간 대비'} ▲ 35%)</div>
          </div>
          <div className="text-center">
            <h4 className="text-sm text-gray-600 mb-2">{t.adOrders || '광고로 인한 주문건수'}</h4>
            <div className="text-4xl font-bold">000{t.count || '건'}</div>
            <div className="text-sm text-blue-500">({t.samePeriodComparison || '동 기간 대비'} ▲ 23%)</div>
            <div className="text-right mt-2">
              <button className="text-blue-500 text-sm hover:text-blue-700">
                {t.detailedPerformance || '더 자세한 성과보기'} >
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 4-d 검색 및 상품 테이블 통합 모듈 */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        {/* 검색 및 필터 영역 */}
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="bg-green-600 text-white text-xs px-2 py-1 rounded">4-d</div>
              <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                {t.moveDown || '이동 하기'}
              </button>
              <div className="flex-1 max-w-md">
                <input
                  type="text"
                  placeholder={t.searchFilterPlaceholder || '캠페인명, 상품명, 키워드, 광고 ID 검색 혹은 필터링'}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-600">{t.addColumns || '열 추가'}</span>
                <select className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option>{t.purchaseConversionOthers || '구매전환 외 11개'} ▼</option>
                </select>
              </div>
              <button className="bg-green-600 text-white px-4 py-2 rounded text-sm hover:bg-green-700 transition-colors">
                <div className="bg-green-600 text-white text-xs px-2 py-1 rounded mr-1 inline-block">4-e</div>
                {t.addProduct || '상품 추가'}
              </button>
            </div>
          </div>
        </div>

        {/* 4-a, 4-b, 4-c 상품 테이블 */}
        <table className="w-full">
          <thead className="bg-gray-800 text-white">
            <tr>
              <th className="px-4 py-3 text-left">
                <input type="checkbox" className="mr-2" />
              </th>
              <th className="px-4 py-3 text-left">
                <div className="bg-green-600 text-white text-xs px-2 py-1 rounded mr-1 inline-block">4-a</div>
                {t.onOffToggle || 'ON/OFF'}
              </th>
              <th className="px-4 py-3 text-left">
                <div className="bg-green-600 text-white text-xs px-2 py-1 rounded mr-1 inline-block">4-b</div>
                {t.productName || '상품명'}
              </th>
              <th className="px-4 py-3 text-left">
                <div className="bg-green-600 text-white text-xs px-2 py-1 rounded mr-1 inline-block">4-c</div>
                {t.statusColumn || '상태'} ▼
              </th>
              <th className="px-4 py-3 text-left">{t.keywordColumn || '키워드'}</th>
              <th className="px-4 py-3 text-left">{t.maxBidColumn || '최대 입찰가'}</th>
              <th className="px-4 py-3 text-left">{t.impressionsColumn || '노출'}</th>
              <th className="px-4 py-3 text-left">{t.clicksColumn || '클릭'}</th>
              <th className="px-4 py-3 text-left">{t.ctrColumn || 'CTR'}</th>
              <th className="px-4 py-3 text-left">{t.costColumn || '비용'}</th>
              <th className="px-4 py-3 text-left">{t.purchasesColumn || '구매'}</th>
              <th className="px-4 py-3 text-left">{t.cpaColumn || '구매 CPA'}</th>
              <th className="px-4 py-3 text-left">{t.salesColumn || '매출'}</th>
              <th className="px-4 py-3 text-left">{t.roasColumn || 'ROAS'}</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.id} className="border-b border-gray-200 hover:bg-gray-50">
                <td className="px-4 py-3">
                  <input type="checkbox" />
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center">
                    <div className="relative">
                      <input 
                        type="checkbox" 
                        className="sr-only" 
                        checked={product.isActive}
                        readOnly
                      />
                      <div className={`w-12 h-6 rounded-full ${product.isActive ? 'bg-green-500' : 'bg-gray-300'} relative cursor-pointer`}>
                        <div className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform ${product.isActive ? 'translate-x-6' : ''}`}></div>
                      </div>
                    </div>
                    <span className="ml-2 text-xs font-medium">
                      {product.isActive ? 'ON' : 'OFF'}
                    </span>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center">
                    <span className="mr-2">📦</span>
                    {product.name}
                  </div>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center">
                    <div className={`w-2 h-2 rounded-full mr-2 ${
                      product.statusColor === 'green' ? 'bg-green-500' : 'bg-gray-400'
                    }`}></div>
                    {t.operatingStatus || product.status}
                  </div>
                </td>
                <td className="px-4 py-3 text-sm">{product.keyword}</td>
                <td className="px-4 py-3 text-sm">{product.maxBid}</td>
                <td className="px-4 py-3">{product.impressions}</td>
                <td className="px-4 py-3">{product.clicks}</td>
                <td className="px-4 py-3">{product.ctr}</td>
                <td className="px-4 py-3">{product.cost}</td>
                <td className="px-4 py-3">{product.purchases}</td>
                <td className="px-4 py-3">{product.cpa}</td>
                <td className="px-4 py-3">{product.sales}</td>
                <td className="px-4 py-3 font-medium text-green-600">{product.roas}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ManualManagement;
