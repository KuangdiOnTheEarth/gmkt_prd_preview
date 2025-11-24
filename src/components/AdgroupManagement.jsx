import React, { useEffect, useState } from 'react';

function AdgroupManagement({ t, campaignName, onGroupClick }) {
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

  // 根据Campaign名称生成对应的广告组前缀
  const getGroupPrefix = () => {
    if (campaignName === 'AA Campaign') return 'AA';
    if (campaignName === 'AM Campaign') return 'AM';
    if (campaignName === 'MM Campaign') return 'MM';
    return 'Group'; // 默认前缀
  };

  // 示例广告组数据
  const allAdgroups = [
    {
      id: 1,
      name: `${getGroupPrefix()} Group 1`,
      status: '운영',
      statusColor: 'green',
      budget: '9,022,516 / 10,000,000',
      impressions: '2,120,310',
      clicks: '38,231',
      ctr: '1.80%',
      cpc: '236',
      purchases: '92',
      sales: '28,150,250',
      roas: '312%',
      isActive: true
    },
    {
      id: 2,
      name: `${getGroupPrefix()} Group 2`,
      status: '운영',
      statusColor: 'green',
      budget: '1,203,012',
      impressions: '25,012',
      clicks: '25,012',
      ctr: '2.08%',
      cpc: '310',
      purchases: '40',
      sales: '9,226,927',
      roas: '119%',
      isActive: true
    },
    {
      id: 3,
      name: `${getGroupPrefix()} Group 3`,
      status: '운영',
      statusColor: 'green',
      budget: '10,000,000',
      impressions: '51,232',
      clicks: '782',
      ctr: '1.53%',
      cpc: '181',
      purchases: '2',
      sales: '724,695',
      roas: '512%',
      isActive: true
    },
    {
      id: 4,
      name: `${getGroupPrefix()} Group 4`,
      status: '운영',
      statusColor: 'green',
      budget: '725,566',
      impressions: '18,995',
      clicks: '18,995',
      ctr: '2.62%',
      cpc: '233',
      purchases: '66',
      sales: '11,898,128',
      roas: '268%',
      isActive: true
    }
  ];

  // 根据Campaign名称过滤广告组数据
  const adgroups = campaignName === 'AA Campaign' 
    ? allAdgroups.slice(0, 1) // 只显示第一个广告组
    : allAdgroups; // 显示所有广告组

  return (
    <div className="p-6 bg-gray-50 min-h-screen relative">
      {/* 面包屑导航 */}
      <div className="mb-4">
        <div className="flex items-center text-sm text-gray-600">
          <span>{t.allCampaignsNav || '모든 캠페인'}</span>
          <span className="mx-2">></span>
          <span className="text-green-600 font-medium">{campaignName || 'Test Campaign 1'}</span>
        </div>
      </div>

      {/* 第一行：两个模块并排显示 */}
      <div className="grid grid-cols-2 gap-6 mb-6">
        {/* 左侧：合并的顶部模块 */}
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="grid grid-cols-2 gap-6 mb-6">
          {/* 1-a 집행 중인 그룹 */}
          <div className="border-r border-gray-200 pr-6">
            <div className="bg-green-600 text-white text-xs px-2 py-1 rounded mb-2 inline-block">1-a</div>
            <h3 className="text-sm text-gray-600 mb-3">{t.activeGroupsCount || '집행 중인 그룹'}</h3>
            <div className="text-3xl font-bold text-gray-800 mb-2">{adgroups.length}{t.count || '개'}</div>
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

        {/* 右侧：캠페인 재입 사항 */}
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-base font-bold text-gray-800 mb-4">{t.campaignRequirements || '캠페인 재입 사항'}</h3>
          
          <div className="grid grid-cols-2 gap-4">
            {/* 2-a 광고 상품 점검하기 */}
            <div className="border border-gray-200 p-4 rounded-lg">
              <div className="bg-green-600 text-white text-xs px-2 py-1 rounded mb-2 inline-block">2-a</div>
              <h4 className="text-sm text-gray-600 mb-3">{t.adProductCheck || '광고 상품 점검하기'}</h4>
              <div className="flex items-center space-x-2 mb-3">
                <div className="w-8 h-8 bg-gray-800 rounded flex items-center justify-center">
                  <span className="text-white text-xs">📱</span>
                </div>
                <div className="text-xs">
                  <div className="text-red-500 font-medium">{t.productInfoCheck || '상품 정보 CHECK'}</div>
                  <div className="text-green-500 font-medium">{t.priceManagement || '가격 관리 GREAT'}</div>
                  <div className="text-blue-500 font-medium">{t.shippingManagement || '배송 관리 GOOD'}</div>
                </div>
              </div>
            </div>

            {/* 2-b 재입 점검하기 */}
            <div className="border border-gray-200 p-4 rounded-lg">
              <div className="bg-green-600 text-white text-xs px-2 py-1 rounded mb-2 inline-block">2-b</div>
              <h4 className="text-sm text-gray-600 mb-2">{t.requirementCheck || '재입 점검하기'}</h4>
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-800 mb-2">{t.unmetRequirements || 'N개 미충족'}</div>
                <button className="bg-teal-600 text-white px-4 py-2 rounded-lg text-xs hover:bg-teal-700 transition-colors w-full">
                  {t.confirmCheck || '확인하기'}
                </button>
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
          </div>
        </div>
        <div className="text-right mt-4">
          <button className="text-blue-500 text-sm hover:text-blue-700">
            {t.detailedPerformance || '더 자세한 성과보기'} >
          </button>
        </div>
      </div>

      {/* 4-d 검색 및 광고그룹 테이블 통합 모듈 */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        {/* 검색 및 필터 영역 */}
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="bg-green-600 text-white text-xs px-2 py-1 rounded">4-d</div>
              <div className="flex-1 max-w-md">
                <input
                  type="text"
                  placeholder={t.searchFilterPlaceholder || '캠페인명, 상품명, 키워드, 광고 ID 검색 혹은 필터링'}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                <span className="mr-2">⬇️</span>
              </button>
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-600">{t.addColumns || '열 추가'}</span>
                <select className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option>{t.purchaseConversionOthers || '구매전환 외'} ▼</option>
                </select>
              </div>
              <button className="bg-green-600 text-white px-4 py-2 rounded text-sm hover:bg-green-700 transition-colors">
                {t.addGroup || '그룹 추가'}
              </button>
            </div>
          </div>
        </div>

        {/* 4-c 광고그룹 테이블 */}
        <div className="bg-green-600 text-white text-xs px-2 py-1 rounded-t-lg inline-block ml-4 mt-2">4-c</div>
        <table className="w-full">
          <thead className="bg-gray-800 text-white">
            <tr>
              <th className="px-4 py-3 text-left">
                <input type="checkbox" className="mr-2" />
              </th>
              <th className="px-4 py-3 text-left">{t.onOffToggle || 'ON/OFF'}</th>
              <th className="px-4 py-3 text-left">{t.groupName || '그룹명'}</th>
              <th className="px-4 py-3 text-left">{t.statusColumn || '상태'} ▼</th>
              <th className="px-4 py-3 text-left">{t.budgetTotalBudget || '비용/총예산'}</th>
              <th className="px-4 py-3 text-left">{t.impressionsColumn || '노출'}</th>
              <th className="px-4 py-3 text-left">{t.clicksColumn || '클릭'}</th>
              <th className="px-4 py-3 text-left">{t.ctrColumn || 'CTR'}</th>
              <th className="px-4 py-3 text-left">{t.cpcColumn || 'CPC'}</th>
              <th className="px-4 py-3 text-left">{t.purchasesColumn || '구매'}</th>
              <th className="px-4 py-3 text-left">{t.salesColumn || '매출'}</th>
              <th className="px-4 py-3 text-left">{t.roasColumn || 'ROAS'}</th>
            </tr>
          </thead>
          <tbody>
            {adgroups.map((group) => (
              <tr 
                key={group.id} 
                className="border-b border-gray-200 hover:bg-gray-50 cursor-pointer"
                onClick={() => {
                  // 如果来源Campaign是MM Campaign，跳转到Manual Management页面
                  if (campaignName === 'MM Campaign' && onGroupClick) {
                    onGroupClick('manual', null, { name: group.name, id: group.id });
                  }
                  // 如果来源Campaign是AM Campaign，跳转到Semi-Manual Management页面
                  if (campaignName === 'AM Campaign' && onGroupClick) {
                    onGroupClick('semiManual', null, { name: group.name, id: group.id });
                  }
                  // 如果来源Campaign是AA Campaign，跳转到Auto Management页面
                  if (campaignName === 'AA Campaign' && onGroupClick) {
                    onGroupClick('auto', null, { name: group.name, id: group.id });
                  }
                }}
              >
                <td className="px-4 py-3" onClick={(e) => e.stopPropagation()}>
                  <input type="checkbox" />
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center">
                    <div className="relative">
                      <input 
                        type="checkbox" 
                        className="sr-only" 
                        checked={group.isActive}
                        readOnly
                      />
                      <div className={`w-12 h-6 rounded-full ${group.isActive ? 'bg-green-500' : 'bg-gray-300'} relative cursor-pointer`}>
                        <div className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform ${group.isActive ? 'translate-x-6' : ''}`}></div>
                      </div>
                    </div>
                    <span className="ml-2 text-xs font-medium">
                      {group.isActive ? 'ON' : 'OFF'}
                    </span>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center">
                    <span className="mr-2">⭐</span>
                    {group.name}
                  </div>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center">
                    <div className={`w-2 h-2 rounded-full mr-2 ${
                      group.statusColor === 'green' ? 'bg-green-500' : 'bg-gray-400'
                    }`}></div>
                    {t.operatingStatus || group.status}
                  </div>
                </td>
                <td className="px-4 py-3 text-sm">{group.budget}</td>
                <td className="px-4 py-3">{group.impressions}</td>
                <td className="px-4 py-3">{group.clicks}</td>
                <td className="px-4 py-3">{group.ctr}</td>
                <td className="px-4 py-3">{group.cpc}</td>
                <td className="px-4 py-3">{group.purchases}</td>
                <td className="px-4 py-3">{group.sales}</td>
                <td className="px-4 py-3 font-medium text-green-600">{group.roas}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default AdgroupManagement;
