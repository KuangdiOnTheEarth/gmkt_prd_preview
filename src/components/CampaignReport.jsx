import React, { useState } from 'react';

function CampaignReport({ t }) {
  const [activeTab, setActiveTab] = useState('요약리포트');
  const [selectedPeriod, setSelectedPeriod] = useState('1주일');
  const [selectedComparison, setSelectedComparison] = useState('1개월');
  const [showDownloadModal, setShowDownloadModal] = useState(false);
  const [showCalendar, setShowCalendar] = useState(false);
  const [dateRange, setDateRange] = useState({
    start: '2025-10-07',
    end: '2025-10-07'
  });
  const [selectedPeriodType, setSelectedPeriodType] = useState('today');
  const [showImpressionDropdown, setShowImpressionDropdown] = useState(false);
  const [selectedImpressions, setSelectedImpressions] = useState(['impressions', 'clicks', 'cvr', 'conversions', 'ctr', 'adCost', 'conversionAmount', 'roas']);
  const [selectedCampaignFilter, setSelectedCampaignFilter] = useState('');
  const [selectedGroupFilter, setSelectedGroupFilter] = useState('');
  const [highlightedTiles, setHighlightedTiles] = useState(['impressions', 'clicks']);
  const [showComparisonModal, setShowComparisonModal] = useState(false);
  const [selectedChartMetrics, setSelectedChartMetrics] = useState({
    impressions: true,
    clicks: true,
    conversions: false,
    conversionAmount: false,
    adCost: false,
    cpc: false,
    ctr: false,
    roas: false,
    cvr: false
  });
  const [selectedRows, setSelectedRows] = useState([]);
  const [downloadSettings, setDownloadSettings] = useState({
    fileType: 'excel',
    reportType: 'keyword',
    detailConditions: {
      campaignName: true,
      adGroup: true,
      keyword: true,
      week: false
    },
    campaignId: '',
    groupId: '',
    selectedColumns: {
      impressions: true,
      clicks: true,
      ctr: true,
      avgCpc: true,
      conversionPurchaseAmount: true,
      adSpend: true,
      conversionPurchaseCount: true,
      cvr: true,
      directConversionPurchaseAmount: true,
      directAdSpend: true,
      directCvr: true,
      directConversionPurchaseCount: true,
      directConversionRate: true
    },
    sortBy: 'week'
  });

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

  // 根据选择的Campaign获取对应的Group选项
  const getGroupOptions = () => {
    if (selectedCampaignFilter === 'MM Campaign') {
      return ['MM Group 1', 'MM Group 2', 'MM Group 3', 'MM Group 4'];
    } else if (selectedCampaignFilter === 'AM Campaign') {
      return ['AM Group 1', 'AM Group 2', 'AM Group 3', 'AM Group 4'];
    } else if (selectedCampaignFilter === 'AA Campaign') {
      return ['AA Group 1'];
    }
    return [];
  };

  // 当Campaign选择改变时，重置Group选择
  React.useEffect(() => {
    setSelectedGroupFilter('');
  }, [selectedCampaignFilter]);

  // 处理瓷砖点击事件
  const handleTileClick = (tileId) => {
    setHighlightedTiles(prev => {
      // 如果点击的瓷砖已经高亮，不做任何改变
      if (prev.includes(tileId)) {
        return prev;
      }
      
      // 创建新的高亮数组，记录点击顺序
      let newHighlighted = [...prev];
      
      // 如果已经有2个高亮瓷砖，移除最早点击的（第一个）
      if (newHighlighted.length >= 2) {
        newHighlighted.shift(); // 移除最早的瓷砖
      }
      
      // 将新点击的瓷砖添加到末尾
      newHighlighted.push(tileId);
      
      return newHighlighted;
    });
  };

  // 获取瓷砖背景颜色
  const getTileBackgroundColor = (tileId) => {
    const index = highlightedTiles.indexOf(tileId);
    if (index === 0) return 'bg-red-100'; // 第一个高亮瓷砖为浅红色
    if (index === 1) return 'bg-blue-100'; // 第二个高亮瓷砖为浅蓝色
    return 'bg-white'; // 默认白色
  };

  // 排序状态 - 默认按ROAS降序排列
  const [campaignSortConfig, setCampaignSortConfig] = useState({ key: 'roas', direction: 'desc' });
  const [groupSortConfig, setGroupSortConfig] = useState({ key: 'roas', direction: 'desc' });

  // 示例数据
  const summaryData = {
    impressions: { value: 1600, change: '+5.2%', trend: 'up' },
    clicks: { value: 160, change: '+3.1%', trend: 'up' },
    conversions: { value: 16, change: '+12.5%', trend: 'up' },
    conversionValue: { value: 16, change: '+8.7%', trend: 'up' },
    ctr: { value: '10%', change: '+2.1%', trend: 'up' }
  };

  const campaignDataRaw = [
    {
      rank: 1,
      name: '[8501] 자동 나이키 크록 플로우즈',
      impressions: 1564,
      clicks: 554,
      adSpend: '182,820',
      conversionValue: '1,828,200',
      roas: '1000%'
    },
    {
      rank: 2,
      name: '[8501] 2단 신상 자동 컵온 의류',
      impressions: 1781,
      clicks: 356,
      adSpend: '90,000',
      conversionValue: '876,500',
      roas: '949%'
    },
    {
      rank: 3,
      name: '[자동 플로우즈] 역시로 여름 원피스',
      impressions: 931,
      clicks: 289,
      adSpend: '60,000',
      conversionValue: '563,250',
      roas: '921%'
    },
    {
      rank: 4,
      name: '[프리미엄] 겨울 패딩 컬렉션',
      impressions: 2156,
      clicks: 432,
      adSpend: '125,600',
      conversionValue: '1,256,000',
      roas: '1000%'
    },
    {
      rank: 5,
      name: '[신상] 스마트워치 프로',
      impressions: 1342,
      clicks: 298,
      adSpend: '89,400',
      conversionValue: '894,000',
      roas: '1000%'
    }
  ];

  const groupDataRaw = [
    {
      rank: 1,
      name: '123456 Autobld 통합 그룹',
      impressions: 1564,
      clicks: 554,
      adSpend: '182,820',
      conversionValue: '1,828,200',
      roas: '1000%'
    },
    {
      rank: 2,
      name: '123456 MAX CPC 1000 그룹',
      impressions: 781,
      clicks: 256,
      adSpend: '90,000',
      conversionValue: '876,500',
      roas: '949%'
    },
    {
      rank: 3,
      name: '123456 MAX CPC 800 그룹',
      impressions: 231,
      clicks: 89,
      adSpend: '60,000',
      conversionValue: '563,250',
      roas: '921%'
    },
    {
      rank: 4,
      name: '789012 프리미엄 타겟 그룹',
      impressions: 1892,
      clicks: 467,
      adSpend: '156,700',
      conversionValue: '1,567,000',
      roas: '1000%'
    },
    {
      rank: 5,
      name: '345678 스마트 입찰 그룹',
      impressions: 1123,
      clicks: 334,
      adSpend: '78,900',
      conversionValue: '789,000',
      roas: '1000%'
    }
  ];

  // 排序函数
  const sortData = (data, sortConfig) => {
    if (!sortConfig.key) return data;

    return [...data].sort((a, b) => {
      let aValue = a[sortConfig.key];
      let bValue = b[sortConfig.key];

      // 处理数字字符串（如 '182,820'）
      if (typeof aValue === 'string' && aValue.includes(',')) {
        aValue = parseInt(aValue.replace(/,/g, ''));
      }
      if (typeof bValue === 'string' && bValue.includes(',')) {
        bValue = parseInt(bValue.replace(/,/g, ''));
      }

      // 处理百分比字符串（如 '1000%'）
      if (typeof aValue === 'string' && aValue.includes('%')) {
        aValue = parseInt(aValue.replace('%', ''));
      }
      if (typeof bValue === 'string' && bValue.includes('%')) {
        bValue = parseInt(bValue.replace('%', ''));
      }

      if (aValue < bValue) {
        return sortConfig.direction === 'asc' ? -1 : 1;
      }
      if (aValue > bValue) {
        return sortConfig.direction === 'asc' ? 1 : -1;
      }
      return 0;
    });
  };

  // 处理排序
  const handleCampaignSort = (key) => {
    let direction = 'asc';
    if (campaignSortConfig.key === key && campaignSortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setCampaignSortConfig({ key, direction });
  };

  const handleGroupSort = (key) => {
    let direction = 'asc';
    if (groupSortConfig.key === key && groupSortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setGroupSortConfig({ key, direction });
  };

  // 获取排序后的数据
  const campaignData = sortData(campaignDataRaw, campaignSortConfig);
  const groupData = sortData(groupDataRaw, groupSortConfig);

  // 获取排序图标
  const getSortIcon = (columnKey, sortConfig) => {
    if (sortConfig.key !== columnKey) {
      return '↕️';
    }
    return sortConfig.direction === 'asc' ? '↑' : '↓';
  };

  // 저효율 캠페인 데이터
  const lowEfficiencyCampaignData = [
    {
      rank: 1,
      name: '[상시] 최저CPC운영',
      impressions: 50,
      clicks: 1,
      adSpend: '80',
      conversionValue: '0',
      roas: '0%'
    },
    {
      rank: 2,
      name: '인기 코스메틱스와...',
      impressions: 200,
      clicks: 20,
      adSpend: '1,800',
      conversionValue: '1,800',
      roas: '100%'
    },
    {
      rank: 3,
      name: '[상시] 경쟁업',
      impressions: 147,
      clicks: 30,
      adSpend: '4,200',
      conversionValue: '5,000',
      roas: '125%'
    }
  ];

  // 저효율 그룹 데이터
  const lowEfficiencyGroupData = [
    {
      rank: 1,
      name: '456789 MAX CPC 통합 그룹',
      impressions: 1564,
      clicks: 554,
      adSpend: '182,820',
      conversionValue: '1,828,200',
      roas: '1000%'
    },
    {
      rank: 2,
      name: '456789 MAX CPC 100 그룹',
      impressions: 781,
      clicks: 256,
      adSpend: '90,000',
      conversionValue: '876,500',
      roas: '949%'
    },
    {
      rank: 3,
      name: '456789 MAX CPC 1500 그룹',
      impressions: 231,
      clicks: 89,
      adSpend: '60,000',
      conversionValue: '563,250',
      roas: '921%'
    }
  ];

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      {/* 页面标题和提示 */}
      <div className="mb-6">
        <div className="bg-blue-50 border-l-4 border-blue-400 p-4 mb-4 rounded-r-lg">
          <div className="flex items-center">
            <span className="text-blue-600 mr-2">💡</span>
            <span className="text-blue-800 text-sm">
              {t.roasReportTip || '광고효율(ROAS) Top 3 캠페인을 요약 리포트 하단에서 확인해보세요'}
            </span>
          </div>
        </div>
      </div>

      {/* 主要内容区域 */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        {/* 标签页和下载按钮 */}
        <div className="flex items-center justify-between mb-6 p-6 pb-0">
          <div className="flex items-center space-x-4">
            <h2 className="text-lg font-bold text-gray-800">
              {t.totalCpc || '통합CPC'} ({t.provisional || '가정'})
            </h2>
          </div>
          <button 
            className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
            onClick={() => setShowDownloadModal(true)}
          >
            {t.downloadReport || '리포트 다운로드'}
          </button>
        </div>

        {/* 报告类型选择和时间选择器 - 同一行 */}
        <div className="flex items-center justify-between mb-6 px-6">
          {/* 左侧：报告类型选择 */}
          <div className="flex space-x-2">
            <button 
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeTab === '요약리포트' 
                  ? 'bg-blue-100 text-blue-700 border border-blue-300' 
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
              onClick={() => setActiveTab('요약리포트')}
            >
              {t.summaryReport || '요약리포트'}
            </button>
            <button 
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeTab === '상세리포트' 
                  ? 'bg-blue-100 text-blue-700 border border-blue-300' 
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
              onClick={() => setActiveTab('상세리포트')}
            >
              {t.detailedReport || '상세리포트'}
            </button>
          </div>

          {/* 右侧：时间选择器 */}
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

        {/* 根据选择的标签页显示不同内容 */}
        {activeTab === '요약리포트' ? (
          <>
            {/* 筛选器区域 */}
            <div className="grid grid-cols-4 gap-4 mb-6 px-6">
              <div>
                <select 
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                  value={selectedCampaignFilter}
                  onChange={(e) => setSelectedCampaignFilter(e.target.value)}
                >
                  <option value="">{t.campaignName || '캠페인 인명'} ▼</option>
                  <option value="MM Campaign">MM Campaign</option>
                  <option value="AM Campaign">AM Campaign</option>
                  <option value="AA Campaign">AA Campaign</option>
                </select>
              </div>
              <div>
                <select 
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                  value={selectedGroupFilter}
                  onChange={(e) => setSelectedGroupFilter(e.target.value)}
                >
                  <option value="">{t.groupName || '그룹 인명'} ▼</option>
                  {getGroupOptions().map((group, index) => (
                    <option key={index} value={group}>{group}</option>
                  ))}
                </select>
              </div>
              <div>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm">
                  <option>{t.previousPeriodComparison || '전주 비교'} ▼</option>
                  <option>{t.last7Days || '최근 7일'}</option>
                  <option>{t.last30Days || '최근 30일'}</option>
                  <option>{t.customPeriod || '사용자 지정'}</option>
                </select>
              </div>
              <div className="relative">
                <button 
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm text-left bg-white hover:bg-gray-50 transition-colors flex items-center justify-between"
                  onClick={() => setShowImpressionDropdown(!showImpressionDropdown)}
                >
                  <span>
                    {selectedImpressions.length > 0 
                      ? `${selectedImpressions.length}개 선택됨` 
                      : (t.targetImpressionSettings || '목표 노출 설정')
                    }
                  </span>
                  <span className="text-gray-400">≡</span>
                </button>

                {/* 多选下拉列表 */}
                {showImpressionDropdown && (
                  <div className="absolute top-full right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-50 max-h-80 overflow-y-auto w-[400px]">
                    <div className="p-4">
                      <div className="space-y-3">
                        <label className="flex items-center space-x-3 p-2 hover:bg-gray-50 rounded cursor-pointer">
                          <input 
                            type="checkbox" 
                            className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                            checked={selectedImpressions.includes('impressions')}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setSelectedImpressions([...selectedImpressions, 'impressions']);
                              } else {
                                // 确保至少保留一个选项
                                const newSelection = selectedImpressions.filter(item => item !== 'impressions');
                                if (newSelection.length === 0) {
                                  setSelectedImpressions(['clicks']); // 默认保留clicks
                                } else {
                                  setSelectedImpressions(newSelection);
                                }
                              }
                            }}
                          />
                          <span className="text-sm text-gray-700 whitespace-nowrap">
                            {t.language === 'en' ? 'Number of exposures' : '노출 수'}
                          </span>
                        </label>
                        <label className="flex items-center space-x-3 p-2 hover:bg-gray-50 rounded cursor-pointer">
                          <input 
                            type="checkbox" 
                            className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                            checked={selectedImpressions.includes('clicks')}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setSelectedImpressions([...selectedImpressions, 'clicks']);
                              } else {
                                // 确保至少保留一个选项
                                const newSelection = selectedImpressions.filter(item => item !== 'clicks');
                                if (newSelection.length === 0) {
                                  setSelectedImpressions(['impressions']); // 默认保留impressions
                                } else {
                                  setSelectedImpressions(newSelection);
                                }
                              }
                            }}
                          />
                          <span className="text-sm text-gray-700 whitespace-nowrap">
                            {t.language === 'en' ? 'Number of clicks' : '클릭 수'}
                          </span>
                        </label>
                        <label className="flex items-center space-x-3 p-2 hover:bg-gray-50 rounded cursor-pointer">
                          <input 
                            type="checkbox" 
                            className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                            checked={selectedImpressions.includes('cvr')}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setSelectedImpressions([...selectedImpressions, 'cvr']);
                              } else {
                                // 确保至少保留一个选项
                                const newSelection = selectedImpressions.filter(item => item !== 'cvr');
                                if (newSelection.length === 0) {
                                  setSelectedImpressions(['impressions']); // 默认保留impressions
                                } else {
                                  setSelectedImpressions(newSelection);
                                }
                              }
                            }}
                          />
                          <span className="text-sm text-gray-700 whitespace-nowrap">
                            {t.language === 'en' ? 'Conversion rate' : '전환율'}
                          </span>
                        </label>
                        <label className="flex items-center space-x-3 p-2 hover:bg-gray-50 rounded cursor-pointer">
                          <input 
                            type="checkbox" 
                            className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                            checked={selectedImpressions.includes('conversions')}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setSelectedImpressions([...selectedImpressions, 'conversions']);
                              } else {
                                // 确保至少保留一个选项
                                const newSelection = selectedImpressions.filter(item => item !== 'conversions');
                                if (newSelection.length === 0) {
                                  setSelectedImpressions(['impressions']); // 默认保留impressions
                                } else {
                                  setSelectedImpressions(newSelection);
                                }
                              }
                            }}
                          />
                          <span className="text-sm text-gray-700 whitespace-nowrap">
                            {t.language === 'en' ? 'Conversion quantity' : '전환 수량'}
                          </span>
                        </label>
                        <label className="flex items-center space-x-3 p-2 hover:bg-gray-50 rounded cursor-pointer">
                          <input 
                            type="checkbox" 
                            className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                            checked={selectedImpressions.includes('ctr')}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setSelectedImpressions([...selectedImpressions, 'ctr']);
                              } else {
                                // 确保至少保留一个选项
                                const newSelection = selectedImpressions.filter(item => item !== 'ctr');
                                if (newSelection.length === 0) {
                                  setSelectedImpressions(['impressions']); // 默认保留impressions
                                } else {
                                  setSelectedImpressions(newSelection);
                                }
                              }
                            }}
                          />
                          <span className="text-sm text-gray-700 whitespace-nowrap">
                            CTR
                          </span>
                        </label>
                        <label className="flex items-center space-x-3 p-2 hover:bg-gray-50 rounded cursor-pointer">
                          <input 
                            type="checkbox" 
                            className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                            checked={selectedImpressions.includes('adCost')}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setSelectedImpressions([...selectedImpressions, 'adCost']);
                              } else {
                                // 确保至少保留一个选项
                                const newSelection = selectedImpressions.filter(item => item !== 'adCost');
                                if (newSelection.length === 0) {
                                  setSelectedImpressions(['impressions']); // 默认保留impressions
                                } else {
                                  setSelectedImpressions(newSelection);
                                }
                              }
                            }}
                          />
                          <span className="text-sm text-gray-700 whitespace-nowrap">
                            {t.language === 'en' ? 'Advertising costs' : '광고 비용'}
                          </span>
                        </label>
                        <label className="flex items-center space-x-3 p-2 hover:bg-gray-50 rounded cursor-pointer">
                          <input 
                            type="checkbox" 
                            className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                            checked={selectedImpressions.includes('conversionAmount')}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setSelectedImpressions([...selectedImpressions, 'conversionAmount']);
                              } else {
                                // 确保至少保留一个选项
                                const newSelection = selectedImpressions.filter(item => item !== 'conversionAmount');
                                if (newSelection.length === 0) {
                                  setSelectedImpressions(['impressions']); // 默认保留impressions
                                } else {
                                  setSelectedImpressions(newSelection);
                                }
                              }
                            }}
                          />
                          <span className="text-sm text-gray-700 whitespace-nowrap">
                            {t.language === 'en' ? 'Conversion amount' : '전환 금액'}
                          </span>
                        </label>
                        <label className="flex items-center space-x-3 p-2 hover:bg-gray-50 rounded cursor-pointer">
                          <input 
                            type="checkbox" 
                            className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                            checked={selectedImpressions.includes('roas')}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setSelectedImpressions([...selectedImpressions, 'roas']);
                              } else {
                                // 确保至少保留一个选项
                                const newSelection = selectedImpressions.filter(item => item !== 'roas');
                                if (newSelection.length === 0) {
                                  setSelectedImpressions(['impressions']); // 默认保留impressions
                                } else {
                                  setSelectedImpressions(newSelection);
                                }
                              }
                            }}
                          />
                          <span className="text-sm text-gray-700 whitespace-nowrap">
                            ROAS
                          </span>
                        </label>
                      </div>

                      {/* 底部操作按钮 */}
                      <div className="flex items-center justify-between mt-6 pt-4 border-t border-gray-200">
                        <button 
                          className="text-sm text-gray-600 hover:text-gray-800 transition-colors"
                          onClick={() => setSelectedImpressions(['impressions', 'clicks', 'cvr', 'conversions', 'ctr', 'adCost', 'conversionAmount', 'roas'])}
                        >
                          {t.language === 'en' ? 'Reset' : '전체 해제'}
                        </button>
                        <div className="flex space-x-3">
                          <button 
                            className="px-4 py-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                            onClick={() => setShowImpressionDropdown(false)}
                          >
                            {t.language === 'en' ? 'Cancel' : '취소'}
                          </button>
                          <button 
                            className="px-4 py-2 text-sm bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
                            onClick={() => setShowImpressionDropdown(false)}
                          >
                            {t.language === 'en' ? 'Apply' : '적용'}
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* 关键指标卡片 - 根据选择的指标动态显示 */}
            <div className="mb-8 px-6">
              <div className="w-full max-w-full">
                <div className="flex flex-wrap gap-4">
                  {selectedImpressions.includes('impressions') && (
                    <div 
                      className={`p-4 rounded-lg border border-gray-200 shadow-sm w-[calc(25%-12px)] flex-shrink-0 cursor-pointer transition-colors ${getTileBackgroundColor('impressions')}`}
                      onClick={() => handleTileClick('impressions')}
                    >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-gray-600">{t.language === 'en' ? 'Number of exposures' : '노출 수'} 📊</span>
                      <span className="text-xs text-gray-500">{t.previousPeriod || '전주대비'} {summaryData.impressions.change} ▼</span>
                    </div>
                    <div className="text-2xl font-bold text-gray-800">{summaryData.impressions.value}{t.times || '회'}</div>
                  </div>
                )}

                {selectedImpressions.includes('clicks') && (
                  <div 
                    className={`p-4 rounded-lg border border-gray-200 shadow-sm w-[calc(25%-12px)] flex-shrink-0 cursor-pointer transition-colors ${getTileBackgroundColor('clicks')}`}
                    onClick={() => handleTileClick('clicks')}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-gray-600">{t.language === 'en' ? 'Number of clicks' : '클릭 수'} 📊</span>
                      <span className="text-xs text-gray-500">{t.previousPeriod || '전주대비'} {summaryData.clicks.change} ▼</span>
                    </div>
                    <div className="text-2xl font-bold text-gray-800">{summaryData.clicks.value}{t.times || '회'}</div>
                  </div>
                )}

                {selectedImpressions.includes('cvr') && (
                  <div 
                    className={`p-4 rounded-lg border border-gray-200 shadow-sm w-[calc(25%-12px)] flex-shrink-0 cursor-pointer transition-colors ${getTileBackgroundColor('cvr')}`}
                    onClick={() => handleTileClick('cvr')}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-gray-600">{t.language === 'en' ? 'Conversion rate' : '전환율'} 📊</span>
                      <span className="text-xs text-gray-500">{t.previousPeriod || '전주대비'} +2.5% ▲</span>
                    </div>
                    <div className="text-2xl font-bold text-gray-800">8.5%</div>
                  </div>
                )}

                {selectedImpressions.includes('conversions') && (
                  <div 
                    className={`p-4 rounded-lg border border-gray-200 shadow-sm w-[calc(25%-12px)] flex-shrink-0 cursor-pointer transition-colors ${getTileBackgroundColor('conversions')}`}
                    onClick={() => handleTileClick('conversions')}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-gray-600">{t.language === 'en' ? 'Conversion quantity' : '전환 수량'} 📊</span>
                      <span className="text-xs text-gray-500">{t.previousPeriod || '전주대비'} {summaryData.conversions.change} ▲</span>
                    </div>
                    <div className="text-2xl font-bold text-gray-800">{summaryData.conversions.value}{t.times || '회'}</div>
                  </div>
                )}

                {selectedImpressions.includes('ctr') && (
                  <div 
                    className={`p-4 rounded-lg border border-gray-200 shadow-sm w-[calc(25%-12px)] flex-shrink-0 cursor-pointer transition-colors ${getTileBackgroundColor('ctr')}`}
                    onClick={() => handleTileClick('ctr')}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-gray-600">CTR 📊</span>
                      <span className="text-xs text-gray-500">{t.previousPeriod || '전주대비'} {summaryData.ctr.change} ▲</span>
                    </div>
                    <div className="text-2xl font-bold text-gray-800">{summaryData.ctr.value}</div>
                  </div>
                )}

                {selectedImpressions.includes('adCost') && (
                  <div 
                    className={`p-4 rounded-lg border border-gray-200 shadow-sm w-[calc(25%-12px)] flex-shrink-0 cursor-pointer transition-colors ${getTileBackgroundColor('adCost')}`}
                    onClick={() => handleTileClick('adCost')}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-gray-600">{t.language === 'en' ? 'Advertising costs' : '광고 비용'} 📊</span>
                      <span className="text-xs text-gray-500">{t.previousPeriod || '전주대비'} +15.2% ▲</span>
                    </div>
                    <div className="text-2xl font-bold text-gray-800">2,450,000{t.won || '원'}</div>
                  </div>
                )}

                {selectedImpressions.includes('conversionAmount') && (
                  <div 
                    className={`p-4 rounded-lg border border-gray-200 shadow-sm w-[calc(25%-12px)] flex-shrink-0 cursor-pointer transition-colors ${getTileBackgroundColor('conversionAmount')}`}
                    onClick={() => handleTileClick('conversionAmount')}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-gray-600">{t.language === 'en' ? 'Conversion amount' : '전환 금액'} 📊</span>
                      <span className="text-xs text-gray-500">{t.previousPeriod || '전주대비'} +22.8% ▲</span>
                    </div>
                    <div className="text-2xl font-bold text-gray-800">15,680,000{t.won || '원'}</div>
                  </div>
                )}

                {selectedImpressions.includes('roas') && (
                  <div 
                    className={`p-4 rounded-lg border border-gray-200 shadow-sm w-[calc(25%-12px)] flex-shrink-0 cursor-pointer transition-colors ${getTileBackgroundColor('roas')}`}
                    onClick={() => handleTileClick('roas')}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-gray-600">ROAS 📊</span>
                      <span className="text-xs text-gray-500">{t.previousPeriod || '전주대비'} +18.5% ▲</span>
                    </div>
                    <div className="text-2xl font-bold text-gray-800">640%</div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* 图表区域 */}
            <div className="mb-8 px-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-base font-bold text-gray-800">
                  {t.chartTitle || '전주 대비 노출 수 · 클릭 수 추이'}
                </h3>
                <div className="text-xs text-gray-500">
                  <span className="mr-4">📊 {t.impressions || '노출 수'}</span>
                  <span className="mr-4" style={{color: '#ff6b6b'}}>■ {t.clicks || '클릭 수'}</span>
                  <span style={{color: '#4dabf7'}}>— {t.ctr || 'CTR'}</span>
                </div>
              </div>
              
              {/* 真实图表 */}
              <div className="h-80 bg-white rounded-lg border border-gray-200 p-6 relative">
                {/* Y轴标签 */}
                <div className="absolute left-2 top-6 text-xs text-gray-500 transform -rotate-90 origin-center">
                  80
                </div>
                <div className="absolute left-2 top-16 text-xs text-gray-500 transform -rotate-90 origin-center">
                  70
                </div>
                <div className="absolute left-2 top-24 text-xs text-gray-500 transform -rotate-90 origin-center">
                  60
                </div>
                <div className="absolute left-2 top-32 text-xs text-gray-500 transform -rotate-90 origin-center">
                  50
                </div>
                <div className="absolute left-2 top-40 text-xs text-gray-500 transform -rotate-90 origin-center">
                  40
                </div>
                <div className="absolute left-2 top-48 text-xs text-gray-500 transform -rotate-90 origin-center">
                  30
                </div>
                <div className="absolute left-2 top-56 text-xs text-gray-500 transform -rotate-90 origin-center">
                  20
                </div>
                <div className="absolute left-2 top-64 text-xs text-gray-500 transform -rotate-90 origin-center">
                  10
                </div>
                <div className="absolute left-2 bottom-8 text-xs text-gray-500 transform -rotate-90 origin-center">
                  0
                </div>

                {/* 图表主体区域 */}
                <div className="ml-8 mr-4 h-full relative">
                  {/* 网格线 */}
                  <div className="absolute inset-0">
                    {[...Array(9)].map((_, i) => (
                      <div key={i} className="absolute w-full border-t border-gray-100" style={{top: `${i * 12.5}%`}}></div>
                    ))}
                  </div>

          {/* 柱状图容器 - 并排显示两个柱子 */}
          <div className="absolute bottom-8 left-0 right-0 flex items-end justify-between px-2">
            {[4, 8, 12, 6, 10, 15, 20, 25, 30, 35, 45, 50, 55, 60, 65, 70, 75, 55, 45, 40, 30, 15, 10, 8].map((impressionHeight, index) => {
              const clickHeight = [2, 4, 6, 3, 5, 8, 10, 12, 15, 18, 22, 25, 28, 30, 32, 35, 38, 28, 22, 20, 15, 8, 5, 4][index];
              return (
                <div key={`bar-group-${index}`} className="flex-1 mx-0.5 flex items-end justify-center space-x-0.5">
                  {/* 노출 수 (浅红色柱子) */}
                  <div 
                    className="bg-red-300 rounded-t-sm opacity-70 flex-1"
                    style={{height: `${impressionHeight * 2.5}px`}}
                  ></div>
                  {/* 클릭 수 (深红色柱子) */}
                  <div 
                    className="bg-red-500 rounded-t-sm flex-1"
                    style={{height: `${clickHeight * 2.5}px`}}
                  ></div>
                </div>
              );
            })}
          </div>

                  {/* 折线图 - CTR */}
                  <svg className="absolute inset-0 w-full h-full" style={{top: '0', left: '0'}}>
                    {/* 原有的蓝色折线图 - CTR */}
                    <polyline
                      fill="none"
                      stroke="#4dabf7"
                      strokeWidth="2"
                      points="10,240 25,235 40,220 55,215 70,200 85,205 100,190 115,185 130,170 145,165 160,150 175,145 190,140 205,135 220,115 235,110 250,105 265,100 280,95 295,92 310,90 325,87 340,80 355,85 370,100 385,110 400,130 415,140 430,150 445,165 460,180 475,185 490,190"
                    />
                    {/* 新增的浅蓝色折线图 */}
                    <polyline
                      fill="none"
                      stroke="#87ceeb"
                      strokeWidth="2"
                      points="10,220 25,215 40,200 55,195 70,180 85,185 100,170 115,165 130,150 145,145 160,130 175,125 190,120 205,115 220,95 235,90 250,85 265,80 280,75 295,72 310,70 325,67 340,60 355,65 370,80 385,90 400,110 415,120 430,130 445,145 460,160 475,165 490,170"
                    />
                    {/* 原有蓝色折线的数据点 */}
                    {[10,25,40,55,70,85,100,115,130,145,160,175,190,205,220,235,250,265,280,295,310,325,340,355,370,385,400,415,430,445,460,475,490].map((x, index) => {
                      const yValues = [240,235,220,215,200,205,190,185,170,165,150,145,140,135,115,110,105,100,95,92,90,87,80,85,100,110,130,140,150,165,180,185,190];
                      return (
                        <circle key={index} cx={x} cy={yValues[index]} r="3" fill="#4dabf7" />
                      );
                    })}
                    {/* 新增浅蓝色折线的数据点 */}
                    {[10,25,40,55,70,85,100,115,130,145,160,175,190,205,220,235,250,265,280,295,310,325,340,355,370,385,400,415,430,445,460,475,490].map((x, index) => {
                      const yValues = [220,215,200,195,180,185,170,165,150,145,130,125,120,115,95,90,85,80,75,72,70,67,60,65,80,90,110,120,130,145,160,165,170];
                      return (
                        <circle key={`light-blue-${index}`} cx={x} cy={yValues[index]} r="3" fill="#87ceeb" />
                      );
                    })}
                  </svg>

                  {/* 悬浮提示框 */}
                  <div className="absolute top-12 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white px-3 py-2 rounded-lg text-xs shadow-lg">
                    <div className="text-center">
                      <div className="font-medium">2025-10-29</div>
                      <div className="text-gray-300">0000 ▼ 5.2%</div>
                    </div>
                    <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-full">
                      <div className="w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-800"></div>
                    </div>
                  </div>
                </div>

                {/* X轴时间标签 */}
                <div className="absolute bottom-2 left-8 right-4 flex justify-between text-xs text-gray-500">
                  <span>0:00</span>
                  <span>3:00</span>
                  <span>6:00</span>
                  <span>9:00</span>
                  <span>12:00</span>
                  <span>15:00</span>
                  <span>18:00</span>
                  <span>21:00</span>
                  <span>23:59</span>
                </div>

                {/* 图例 */}
                <div className="absolute bottom-2 right-4 flex items-center space-x-4 text-xs">
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-red-300 rounded mr-1"></div>
                    <span className="text-gray-600">{t.impressions || '노출 수'}</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-red-500 rounded mr-1"></div>
                    <span className="text-gray-600">{t.clicks || '클릭 수'}</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-4 h-0.5 bg-blue-400 mr-1"></div>
                    <span className="text-gray-600">{t.ctr || 'CTR'}</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-4 h-0.5 bg-sky-300 mr-1"></div>
                    <span className="text-gray-600">{t.language === 'en' ? 'CVR' : '전환율'}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Top 3 캠페인 섹션 */}
            <div className="mb-8 px-6">
              {/* 캠페인 테이블 */}
              <div className="mb-6">
              <div className="flex items-center justify-between mb-2">
                <h4 className="text-sm font-medium text-gray-700">{t.campaignRanking || 'Campaign Report'}</h4>
                <button className="text-blue-500 text-xs hover:text-blue-700">
                  {t.viewMore || '리포트 >'} 
                </button>
              </div>
                
                <div className="overflow-hidden rounded-lg border border-gray-200">
                  <table className="w-full">
                    <thead className="bg-gray-100">
                      <tr>
                        <th 
                          className="px-4 py-3 text-left text-xs font-medium text-gray-500 cursor-pointer hover:bg-gray-200"
                          onClick={() => handleCampaignSort('rank')}
                        >
                          {t.rank || '순위'} {getSortIcon('rank', campaignSortConfig)}
                        </th>
                        <th 
                          className="px-4 py-3 text-left text-xs font-medium text-gray-500 cursor-pointer hover:bg-gray-200"
                          onClick={() => handleCampaignSort('name')}
                        >
                          {t.campaignName || '캠페인 인명'} {getSortIcon('name', campaignSortConfig)}
                        </th>
                        <th 
                          className="px-4 py-3 text-left text-xs font-medium text-gray-500 cursor-pointer hover:bg-gray-200"
                          onClick={() => handleCampaignSort('impressions')}
                        >
                          {t.impressions || '노출'} {getSortIcon('impressions', campaignSortConfig)}
                        </th>
                        <th 
                          className="px-4 py-3 text-left text-xs font-medium text-gray-500 cursor-pointer hover:bg-gray-200"
                          onClick={() => handleCampaignSort('clicks')}
                        >
                          {t.clicks || '클릭'} {getSortIcon('clicks', campaignSortConfig)}
                        </th>
                        <th 
                          className="px-4 py-3 text-left text-xs font-medium text-gray-500 cursor-pointer hover:bg-gray-200"
                          onClick={() => handleCampaignSort('adSpend')}
                        >
                          {t.adSpendVat || '광고비용(VAT포함)'} {getSortIcon('adSpend', campaignSortConfig)}
                        </th>
                        <th 
                          className="px-4 py-3 text-left text-xs font-medium text-gray-500 cursor-pointer hover:bg-gray-200"
                          onClick={() => handleCampaignSort('conversionValue')}
                        >
                          {t.conversionAmount || '전환금액'} {getSortIcon('conversionValue', campaignSortConfig)}
                        </th>
                        <th 
                          className="px-4 py-3 text-left text-xs font-medium text-gray-500 cursor-pointer hover:bg-gray-200"
                          onClick={() => handleCampaignSort('roas')}
                        >
                          ROAS {getSortIcon('roas', campaignSortConfig)}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white">
                      {campaignData.map((campaign) => (
                        <tr key={campaign.rank} className="border-t border-gray-200">
                          <td className="px-4 py-3 text-sm text-gray-900">{campaign.rank}</td>
                          <td className="px-4 py-3 text-sm text-blue-600 hover:text-blue-800 cursor-pointer">
                            {campaign.name}
                          </td>
                          <td className="px-4 py-3 text-sm text-gray-900">{campaign.impressions}</td>
                          <td className="px-4 py-3 text-sm text-gray-900">{campaign.clicks}</td>
                          <td className="px-4 py-3 text-sm text-gray-900">{campaign.adSpend}</td>
                          <td className="px-4 py-3 text-sm text-gray-900">{campaign.conversionValue}</td>
                          <td className="px-4 py-3 text-sm font-medium text-green-600">{campaign.roas}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* 그룹 테이블 */}
              <div className="mb-8">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-sm font-medium text-gray-700">{t.groupRanking || '그룹별 리포트'}</h4>
                  <button className="text-blue-500 text-xs hover:text-blue-700">
                    {t.viewMore || '리포트 >'}
                  </button>
                </div>
                
                <div className="overflow-hidden rounded-lg border border-gray-200">
                  <table className="w-full">
                    <thead className="bg-gray-100">
                      <tr>
                        <th 
                          className="px-4 py-3 text-left text-xs font-medium text-gray-500 cursor-pointer hover:bg-gray-200"
                          onClick={() => handleGroupSort('rank')}
                        >
                          {t.rank || '순위'} {getSortIcon('rank', groupSortConfig)}
                        </th>
                        <th 
                          className="px-4 py-3 text-left text-xs font-medium text-gray-500 cursor-pointer hover:bg-gray-200"
                          onClick={() => handleGroupSort('name')}
                        >
                          {t.groupName || '그룹명'} {getSortIcon('name', groupSortConfig)}
                        </th>
                        <th 
                          className="px-4 py-3 text-left text-xs font-medium text-gray-500 cursor-pointer hover:bg-gray-200"
                          onClick={() => handleGroupSort('impressions')}
                        >
                          {t.impressions || '노출'} {getSortIcon('impressions', groupSortConfig)}
                        </th>
                        <th 
                          className="px-4 py-3 text-left text-xs font-medium text-gray-500 cursor-pointer hover:bg-gray-200"
                          onClick={() => handleGroupSort('clicks')}
                        >
                          {t.clicks || '클릭'} {getSortIcon('clicks', groupSortConfig)}
                        </th>
                        <th 
                          className="px-4 py-3 text-left text-xs font-medium text-gray-500 cursor-pointer hover:bg-gray-200"
                          onClick={() => handleGroupSort('adSpend')}
                        >
                          {t.adSpendVat || '광고비용(VAT포함)'} {getSortIcon('adSpend', groupSortConfig)}
                        </th>
                        <th 
                          className="px-4 py-3 text-left text-xs font-medium text-gray-500 cursor-pointer hover:bg-gray-200"
                          onClick={() => handleGroupSort('conversionValue')}
                        >
                          {t.conversionAmount || '전환금액'} {getSortIcon('conversionValue', groupSortConfig)}
                        </th>
                        <th 
                          className="px-4 py-3 text-left text-xs font-medium text-gray-500 cursor-pointer hover:bg-gray-200"
                          onClick={() => handleGroupSort('roas')}
                        >
                          ROAS {getSortIcon('roas', groupSortConfig)}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white">
                      {groupData.map((group) => (
                        <tr key={group.rank} className="border-t border-gray-200">
                          <td className="px-4 py-3 text-sm text-gray-900">{group.rank}</td>
                          <td className="px-4 py-3 text-sm text-blue-600 hover:text-blue-800 cursor-pointer">
                            {group.name}
                          </td>
                          <td className="px-4 py-3 text-sm text-gray-900">{group.impressions}</td>
                          <td className="px-4 py-3 text-sm text-gray-900">{group.clicks}</td>
                          <td className="px-4 py-3 text-sm text-gray-900">{group.adSpend}</td>
                          <td className="px-4 py-3 text-sm text-gray-900">{group.conversionValue}</td>
                          <td className="px-4 py-3 text-sm font-medium text-green-600">{group.roas}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

          </>
        ) : (
          /* 详细报告模式 */
          <div className="space-y-6">
            {/* Tab 列表 */}
            <div className="px-6 mb-6">
              <div className="flex border-b border-gray-200">
                <button className="px-6 py-3 text-sm font-medium text-blue-600 border-b-2 border-blue-600 bg-white">
                  {t.language === 'en' ? 'Campaign Name' : '캠페인 인명'}
                </button>
                <button className="px-6 py-3 text-sm font-medium text-gray-500 hover:text-gray-700 bg-white">
                  {t.language === 'en' ? 'Group Name' : '그룹명'}
                </button>
                <button className="px-6 py-3 text-sm font-medium text-gray-500 hover:text-gray-700 bg-white">
                  {t.language === 'en' ? 'Product Name' : '상품명'}
                </button>
                <button className="px-6 py-3 text-sm font-medium text-gray-500 hover:text-gray-700 bg-white">
                  {t.language === 'en' ? 'Keyword' : '키워드'}
                </button>
                <button className="px-6 py-3 text-sm font-medium text-gray-500 hover:text-gray-700 bg-white">
                  {t.language === 'en' ? 'Category' : '카테고리'}
                </button>
              </div>
            </div>

            {/* 搜索和筛选区域 */}
            <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 mx-6">
              <div className="grid grid-cols-4 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">{t.campaignName || '캠페인 인명'}</label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option>{t.all || '전체'}</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">{t.groupName || '그룹명'}</label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option>{t.all || '전체'}</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">{t.productName || '상품명'}</label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option>{t.all || '전체'}</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">{t.keyword || '키워드'}</label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option>{t.all || '전체'}</option>
                  </select>
                </div>
              </div>

              {/* 新增的三个筛选器 - 右侧对齐 */}
              <div className="flex justify-end items-center space-x-4 mb-4">
                <div className="flex items-center space-x-2">
                  <label className="text-sm font-medium text-gray-700">{t.language === 'en' ? 'Bid Group Filter' : '비교 그룹 필터'}</label>
                  <select className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm">
                    <option>{t.language === 'en' ? 'Weekly Trend' : '주간별 동향'} ▼</option>
                    <option>{t.language === 'en' ? 'Daily Trend' : '일간별 동향'}</option>
                    <option>{t.language === 'en' ? 'Monthly Trend' : '월간별 동향'}</option>
                  </select>
                </div>
                <div className="flex items-center space-x-2">
                  <label className="text-sm font-medium text-gray-700">{t.language === 'en' ? 'Target Exposure Settings' : '목표 노출 설정'}</label>
                  <select className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm">
                    <option>{t.language === 'en' ? 'Target Exposure Settings' : '목표 노출 설정'} ≡</option>
                    <option>{t.language === 'en' ? 'High Exposure' : '높은 노출'}</option>
                    <option>{t.language === 'en' ? 'Medium Exposure' : '중간 노출'}</option>
                    <option>{t.language === 'en' ? 'Low Exposure' : '낮은 노출'}</option>
                  </select>
                </div>
              </div>
              
              <div className="grid grid-cols-4 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">{t.category || '카테고리'}</label>
                  <input 
                    type="text" 
                    placeholder={t.searchPlaceholder || '예시: 홈&리빙'} 
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">{t.keyword || '키워드'}</label>
                  <input 
                    type="text" 
                    placeholder={t.searchPlaceholder || '예시: 홈&리빙'} 
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">{t.category || '카테고리'}</label>
                  <input 
                    type="text" 
                    placeholder={t.searchPlaceholder || '예시: 홈&리빙'} 
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div className="flex items-end space-x-2">
                  <div className="flex items-center">
                    <input type="checkbox" id="weekly" className="mr-2" />
                    <label htmlFor="weekly" className="text-sm text-gray-700">{t.weekly || '주별'}</label>
                  </div>
                  <div className="flex items-center">
                    <input type="checkbox" id="monthly" className="mr-2" />
                    <label htmlFor="monthly" className="text-sm text-gray-700">{t.monthly || '월별'}</label>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">{t.campaignNameId || '캠페인명/ID'}</label>
                  <input 
                    type="text" 
                    placeholder={t.campaignNameIdPlaceholder || '예시: 캠페인명 또는 캠페인ID'} 
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">{t.groupNameId || '그룹 명/ID'}</label>
                  <input 
                    type="text" 
                    placeholder={t.groupNameIdPlaceholder || '예시: 그룹명 또는 그룹ID'} 
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">{t.productId || '상품 ID'}</label>
                  <input 
                    type="text" 
                    placeholder={t.productIdPlaceholder || '예시: 상품ID'} 
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div className="flex justify-end mt-4">
                <button className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition-colors">
                  {t.search || '검색'}
                </button>
              </div>
            </div>

            {/* 详细数据表格 */}
            <div className="bg-white rounded-lg border border-gray-200 overflow-hidden mx-6">
              {/* 表格上方的筛选器 - 左右分布 */}
              <div className="flex justify-between items-center space-x-4 p-4 border-b border-gray-200 bg-gray-50">
                {/* 左侧：Open Comparison Graph 按钮 */}
                <button 
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    selectedRows.length >= 2 
                      ? 'bg-blue-500 hover:bg-blue-600 text-white cursor-pointer' 
                      : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  }`}
                  disabled={selectedRows.length < 2}
                  onClick={() => {
                    if (selectedRows.length >= 2) {
                      setShowComparisonModal(true);
                    }
                  }}
                >
                  {t.language === 'en' ? 'Open Comparison Graph' : '비교 그래프 열기'}
                </button>
                
                {/* 右侧：筛选器组 */}
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2">
                    <label className="text-sm font-medium text-gray-700">{t.language === 'en' ? 'Bid Group Filter' : '비교 그룹 필터'}</label>
                    <select className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm bg-white">
                      <option>{t.language === 'en' ? 'Weekly Trend' : '주간별 동향'} ▼</option>
                      <option>{t.language === 'en' ? 'Daily Trend' : '일간별 동향'}</option>
                      <option>{t.language === 'en' ? 'Monthly Trend' : '월간별 동향'}</option>
                    </select>
                  </div>
                  <div className="flex items-center space-x-2">
                    <label className="text-sm font-medium text-gray-700">{t.language === 'en' ? 'Target Exposure Settings' : '목표 노출 설정'}</label>
                    <select className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm bg-white">
                      <option>{t.language === 'en' ? 'Target Exposure Settings' : '목표 노출 설정'} ≡</option>
                      <option>{t.language === 'en' ? 'High Exposure' : '높은 노출'}</option>
                      <option>{t.language === 'en' ? 'Medium Exposure' : '중간 노출'}</option>
                      <option>{t.language === 'en' ? 'Low Exposure' : '낮은 노출'}</option>
                    </select>
                  </div>
                </div>
              </div>
              
              <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-gray-100">
                      <tr>
                        <th className="px-3 py-2 text-left text-xs font-medium text-gray-500">
                        </th>
                        <th className="px-3 py-2 text-left text-xs font-medium text-gray-500">{t.date || '날짜'}</th>
                        <th className="px-3 py-2 text-left text-xs font-medium text-gray-500">{t.campaignName || '캠페인 인명'}</th>
                        <th className="px-3 py-2 text-left text-xs font-medium text-gray-500">{t.groupName || '그룹명'}</th>
                        <th className="px-3 py-2 text-left text-xs font-medium text-gray-500">{t.keyword || '키워드'}</th>
                        <th className="px-3 py-2 text-left text-xs font-medium text-gray-500">{t.budget || '예산'}</th>
                        <th className="px-3 py-2 text-left text-xs font-medium text-gray-500">ROAS</th>
                        <th className="px-3 py-2 text-left text-xs font-medium text-gray-500">{t.impressions || '노출 수'}</th>
                        <th className="px-3 py-2 text-left text-xs font-medium text-gray-500">{t.clicks || '클릭 수'}</th>
                        <th className="px-3 py-2 text-left text-xs font-medium text-gray-500">CTR</th>
                        <th className="px-3 py-2 text-left text-xs font-medium text-gray-500">{t.avgCpc || '평균 CPC'}</th>
                        <th className="px-3 py-2 text-left text-xs font-medium text-gray-500">{t.adCost || '광고비용'}</th>
                        <th className="px-3 py-2 text-left text-xs font-medium text-gray-500">{t.conversionAmount || '전환금액'}</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white">
                      {/* 示例数据行 */}
                      {[
                        { date: '2025-10-01', campaign: '테스트 캠페인 나이키 신발', group: '나이키', keyword: '나이키 신발', budget: '24000', roas: '19.45%', impressions: '740', clicks: '8014', ctr: '9.2%', cpc: '324', cost: '640000' },
                        { date: '2025-10-01', campaign: '테스트 25년 신상 제품 홍보', group: '신상', keyword: '신상', budget: '15000', roas: '17.55%', impressions: '360', clicks: '5054', ctr: '7.1%', cpc: '417', cost: '99800' },
                        { date: '2025-10-01', campaign: '신상 프로모션 여성의류', group: '여성', keyword: '여성', budget: '24000', roas: '16.45%', impressions: '740', clicks: '8014', ctr: '9.2%', cpc: '324', cost: '640000' },
                        { date: '2025-10-01', campaign: '테스트 남성의류', group: '남성', keyword: '남성', budget: '15000', roas: '15.45%', impressions: '360', clicks: '5054', ctr: '7.1%', cpc: '417', cost: '99800' },
                        { date: '2025-10-01', campaign: '테스트 남성의류', group: '남성', keyword: '남성', budget: '24000', roas: '14.45%', impressions: '740', clicks: '8014', ctr: '9.2%', cpc: '324', cost: '640000' },
                        { date: '2025-10-01', campaign: '테스트 여성의류', group: '여성', keyword: '여성', budget: '15000', roas: '13.45%', impressions: '360', clicks: '5054', ctr: '7.1%', cpc: '417', cost: '99800' },
                        { date: '2025-10-01', campaign: '테스트 스포츠가전2', group: '가전', keyword: '가전', budget: '24000', roas: '12.45%', impressions: '740', clicks: '8014', ctr: '9.2%', cpc: '324', cost: '640000' },
                        { date: '2025-10-01', campaign: '테스트 여성의류프로모션2', group: '여성', keyword: '여성', budget: '15000', roas: '11.45%', impressions: '360', clicks: '5054', ctr: '7.1%', cpc: '417', cost: '99800' },
                        { date: '2025-10-01', campaign: '테스트 남성가전3', group: '가전', keyword: '가전', budget: '24000', roas: '10.45%', impressions: '740', clicks: '8014', ctr: '9.2%', cpc: '324', cost: '640000' },
                        { date: '2025-10-01', campaign: '테스트 여성의류프로모션3', group: '여성', keyword: '여성', budget: '15000', roas: '9.5%', impressions: '360', clicks: '5054', ctr: '7.1%', cpc: '417', cost: '99800' },
                        { date: '2025-10-01', campaign: '테스트 남성가전4', group: '가전', keyword: '가전', budget: '24000', roas: '8.5%', impressions: '20', clicks: '500', ctr: '9.2%', cpc: '324', cost: '640000' },
                        { date: '2025-10-01', campaign: '테스트 여성의류프로모션4', group: '여성', keyword: '여성', budget: '15000', roas: '7.5%', impressions: '20', clicks: '500', ctr: '7.1%', cpc: '20', cost: '99800' }
                      ].map((row, index) => (
                        <tr key={index} className="border-t border-gray-200 hover:bg-gray-50">
                          <td className="px-3 py-2 text-xs">
                            <input 
                              type="checkbox" 
                              className={`w-4 h-4 border-gray-300 rounded focus:ring-blue-500 ${
                                selectedRows.includes(index) || selectedRows.length < 5 
                                  ? 'text-blue-600 cursor-pointer' 
                                  : 'text-gray-400 cursor-not-allowed opacity-50'
                              }`}
                              checked={selectedRows.includes(index)}
                              disabled={!selectedRows.includes(index) && selectedRows.length >= 5}
                              onChange={(e) => {
                                if (e.target.checked) {
                                  if (selectedRows.length < 5) {
                                    setSelectedRows([...selectedRows, index]);
                                  }
                                } else {
                                  setSelectedRows(selectedRows.filter(i => i !== index));
                                }
                              }}
                            />
                          </td>
                        <td className="px-3 py-2 text-xs">{row.date}</td>
                        <td className="px-3 py-2 text-xs text-blue-600 hover:text-blue-800 cursor-pointer underline">{row.campaign}</td>
                        <td className="px-3 py-2 text-xs">{row.group}</td>
                        <td className="px-3 py-2 text-xs">{row.keyword}</td>
                        <td className="px-3 py-2 text-xs">{row.budget}</td>
                        <td className="px-3 py-2 text-xs font-medium text-orange-600">{row.roas}</td>
                        <td className="px-3 py-2 text-xs">{row.impressions}</td>
                        <td className="px-3 py-2 text-xs">{row.clicks}</td>
                        <td className="px-3 py-2 text-xs">{row.ctr}</td>
                        <td className="px-3 py-2 text-xs">{row.cpc}</td>
                        <td className="px-3 py-2 text-xs">{row.cost}</td>
                        <td className="px-3 py-2 text-xs">{row.cost}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 下载报告弹窗 */}
      {showDownloadModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl w-[800px] max-h-[90vh] overflow-y-auto">
            {/* 弹窗头部 */}
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h3 className="text-lg font-bold text-gray-800">{t.downloadModalTitle || '리포트 다운로드'}</h3>
                        <button 
                          className="text-sm text-gray-600 hover:text-gray-800 transition-colors"
                          onClick={() => {
                            // 确保至少选择一个选项
                            if (selectedImpressions.length > 1) {
                              setSelectedImpressions(['impressions']);
                            }
                          }}
                        >
                          {t.language === 'en' ? 'Clear All' : '전체 해제'}
                        </button>
            </div>

            {/* 弹窗内容 */}
            <div className="p-6">
              {/* 时间设置 */}
              <div className="mb-6">
                <div className="flex space-x-4 mb-4">
                  <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded text-sm">{t.periodSetting || '기간 설정'}</button>
                  <button className="px-4 py-2 text-gray-600 rounded text-sm">{t.realTime || '실시간'}</button>
                  <button className="px-4 py-2 text-gray-600 rounded text-sm">{t.oneWeek || '1주일'}</button>
                  <button className="px-4 py-2 text-gray-600 rounded text-sm">{t.oneMonth || '1개월'}</button>
                  <button className="px-4 py-2 text-gray-600 rounded text-sm">{t.customPeriod || '사용자 지정'}</button>
                </div>
                <div className="flex items-center justify-end">
                  <select className="px-3 py-2 border border-gray-300 rounded text-sm">
                    <option>{t.copyLatestConditions || '최신 조건 복사하기'}</option>
                  </select>
                </div>
              </div>

              {/* 파일 형식 선택 */}
              <div className="mb-6">
                <h4 className="text-sm font-medium text-gray-700 mb-3">
                  {t.outputIdSelection || '출력ID 선택 (필수)'}<span className="text-red-500">*</span>
                </h4>
                <div className="flex space-x-4">
                  <label className="flex items-center">
                    <input 
                      type="checkbox" 
                      className="mr-2" 
                      checked={downloadSettings.detailConditions.campaignName}
                      onChange={(e) => setDownloadSettings(prev => ({
                        ...prev,
                        detailConditions: { ...prev.detailConditions, campaignName: e.target.checked }
                      }))}
                    />
                    <span className="text-sm">G testdplan</span>
                  </label>
                  <label className="flex items-center">
                    <input 
                      type="checkbox" 
                      className="mr-2"
                      checked={downloadSettings.detailConditions.adGroup}
                      onChange={(e) => setDownloadSettings(prev => ({
                        ...prev,
                        detailConditions: { ...prev.detailConditions, adGroup: e.target.checked }
                      }))}
                    />
                    <span className="text-sm">G testtest</span>
                  </label>
                  <label className="flex items-center">
                    <input 
                      type="checkbox" 
                      className="mr-2"
                      checked={downloadSettings.detailConditions.keyword}
                      onChange={(e) => setDownloadSettings(prev => ({
                        ...prev,
                        detailConditions: { ...prev.detailConditions, keyword: e.target.checked }
                      }))}
                    />
                    <span className="text-sm">G testball</span>
                  </label>
                </div>
              </div>

              {/* 리포트 선택 */}
              <div className="mb-6">
                <h4 className="text-sm font-medium text-gray-700 mb-3">
                  {t.reportSelection || '리포트 선택 (필수)'}<span className="text-red-500">*</span>
                </h4>
                <div className="flex space-x-6">
                  <label className="flex items-center">
                    <input 
                      type="radio" 
                      name="reportType" 
                      value="campaign"
                      className="mr-2"
                      onChange={(e) => setDownloadSettings(prev => ({ ...prev, reportType: e.target.value }))}
                    />
                    <span className="text-sm">{t.campaignReportType || '캠페인 리포트'}</span>
                  </label>
                  <label className="flex items-center">
                    <input 
                      type="radio" 
                      name="reportType" 
                      value="group"
                      className="mr-2"
                      onChange={(e) => setDownloadSettings(prev => ({ ...prev, reportType: e.target.value }))}
                    />
                    <span className="text-sm">{t.groupReportType || '그룹별 리포트'}</span>
                  </label>
                  <label className="flex items-center">
                    <input 
                      type="radio" 
                      name="reportType" 
                      value="product"
                      className="mr-2"
                      onChange={(e) => setDownloadSettings(prev => ({ ...prev, reportType: e.target.value }))}
                    />
                    <span className="text-sm">{t.productReportType || '상품별 리포트'}</span>
                  </label>
                  <label className="flex items-center">
                    <input 
                      type="radio" 
                      name="reportType" 
                      value="keyword"
                      className="mr-2"
                      checked={downloadSettings.reportType === 'keyword'}
                      onChange={(e) => setDownloadSettings(prev => ({ ...prev, reportType: e.target.value }))}
                    />
                    <span className="text-sm">{t.keywordReportType || '키워드별 리포트'}</span>
                  </label>
                  <label className="flex items-center">
                    <input 
                      type="radio" 
                      name="reportType" 
                      value="category"
                      className="mr-2"
                      onChange={(e) => setDownloadSettings(prev => ({ ...prev, reportType: e.target.value }))}
                    />
                    <span className="text-sm">{t.categoryReportType || '카테고리별 리포트'}</span>
                  </label>
                </div>
              </div>

              {/* 세부 조건 */}
              <div className="mb-6">
                <h4 className="text-sm font-medium text-gray-700 mb-3">{t.detailConditions || '세부 조건 조건'}</h4>
                <div className="grid grid-cols-4 gap-4 mb-4">
                  <label className="flex items-center">
                    <input type="checkbox" className="mr-2" />
                    <span className="text-sm">{t.campaignNameField || '캠페인명'}</span>
                  </label>
                  <label className="flex items-center">
                    <input type="checkbox" className="mr-2" />
                    <span className="text-sm">{t.automatic || '자동'}</span>
                  </label>
                  <label className="flex items-center">
                    <input type="checkbox" className="mr-2" />
                    <span className="text-sm">{t.semiAutomatic || '반자동'}</span>
                  </label>
                  <label className="flex items-center">
                    <input type="checkbox" className="mr-2" />
                    <span className="text-sm">{t.manual || '수동'}</span>
                  </label>
                </div>

                {/* ID 입력 필드 */}
                <div className="space-y-3">
                  <div>
                    <label className="block text-sm text-gray-600 mb-1">{t.campaignNameId || '캠페인명/ID'}</label>
                    <input 
                      type="text" 
                      className="w-full px-3 py-2 border border-gray-300 rounded text-sm"
                      placeholder={t.campaignNameIdPlaceholder || '예시: 캠페인명 또는 캠페인ID'}
                      value={downloadSettings.campaignId}
                      onChange={(e) => setDownloadSettings(prev => ({ ...prev, campaignId: e.target.value }))}
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-600 mb-1">{t.groupNameId || '그룹 명/ID'}</label>
                    <input 
                      type="text" 
                      className="w-full px-3 py-2 border border-gray-300 rounded text-sm"
                      placeholder={t.groupNameIdPlaceholder || '예시: 그룹명 또는 그룹ID'}
                      value={downloadSettings.groupId}
                      onChange={(e) => setDownloadSettings(prev => ({ ...prev, groupId: e.target.value }))}
                    />
                  </div>
                </div>

                {/* 조건 저장 */}
                <div className="mt-4 p-4 bg-blue-50 rounded-lg">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-700">{t.saveConditions || '조건 조건 저장하기'}</span>
                    <div className="text-right">
                      <div className="text-sm text-gray-600">{t.saveConditions || '저장명'}</div>
                      <div className="text-sm font-medium">{t.favoriteConditionName || '즐겨찾기조건 이름'}</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* 선택 지표 */}
              <div className="mb-6">
                <h4 className="text-sm font-medium text-gray-700 mb-3">{t.selectedMetrics || '선택 지표 NN개'}</h4>
                <div className="grid grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <label className="flex items-center">
                      <input type="radio" name="noSelection" className="mr-2" />
                      <span className="text-sm">{t.noField || 'No'}</span>
                    </label>
                    <label className="flex items-center">
                      <input type="checkbox" className="mr-2" />
                      <span className="text-sm">{t.groupNameField || '그룹명'}</span>
                    </label>
                    <label className="flex items-center">
                      <input type="checkbox" className="mr-2" />
                      <span className="text-sm">{t.adIdField || '광고ID'}</span>
                    </label>
                    <label className="flex items-center">
                      <input 
                        type="checkbox" 
                        className="mr-2"
                        checked={downloadSettings.selectedColumns.impressions}
                        onChange={(e) => setDownloadSettings(prev => ({
                          ...prev,
                          selectedColumns: { ...prev.selectedColumns, impressions: e.target.checked }
                        }))}
                      />
                      <span className="text-sm">{t.impressionsField || '노출 수'}</span>
                    </label>
                    <label className="flex items-center">
                      <input 
                        type="checkbox" 
                        className="mr-2"
                        checked={downloadSettings.selectedColumns.avgCpc}
                        onChange={(e) => setDownloadSettings(prev => ({
                          ...prev,
                          selectedColumns: { ...prev.selectedColumns, avgCpc: e.target.checked }
                        }))}
                      />
                      <span className="text-sm">{t.avgCpcField || '평균CPC'}</span>
                    </label>
                    <label className="flex items-center">
                      <input 
                        type="checkbox" 
                        className="mr-2"
                        checked={downloadSettings.selectedColumns.conversionPurchaseAmount}
                        onChange={(e) => setDownloadSettings(prev => ({
                          ...prev,
                          selectedColumns: { ...prev.selectedColumns, conversionPurchaseAmount: e.target.checked }
                        }))}
                      />
                      <span className="text-sm">{t.conversionPurchaseAmountField || '전환구매금액'}</span>
                    </label>
                    <label className="flex items-center">
                      <input 
                        type="checkbox" 
                        className="mr-2"
                        checked={downloadSettings.selectedColumns.directConversionPurchaseAmount}
                        onChange={(e) => setDownloadSettings(prev => ({
                          ...prev,
                          selectedColumns: { ...prev.selectedColumns, directConversionPurchaseAmount: e.target.checked }
                        }))}
                      />
                      <span className="text-sm">{t.directConversionPurchaseAmountField || '직접전환구매금액'}</span>
                    </label>
                    <label className="flex items-center">
                      <input 
                        type="checkbox" 
                        className="mr-2"
                        checked={downloadSettings.selectedColumns.directConversionPurchaseCount}
                        onChange={(e) => setDownloadSettings(prev => ({
                          ...prev,
                          selectedColumns: { ...prev.selectedColumns, directConversionPurchaseCount: e.target.checked }
                        }))}
                      />
                      <span className="text-sm">{t.directConversionProductCountField || '직접전환상품수량'}</span>
                    </label>
                  </div>

                  <div className="space-y-2">
                    <label className="flex items-center">
                      <input type="checkbox" className="mr-2" />
                      <span className="text-sm">{t.campaignNameFieldAlt || '캠페인명'}</span>
                    </label>
                    <label className="flex items-center">
                      <input type="checkbox" className="mr-2" />
                      <span className="text-sm">{t.productNameField || '상품명'}</span>
                    </label>
                    <label className="flex items-center">
                      <input type="checkbox" className="mr-2" />
                      <span className="text-sm">{t.adCostField || '광고비용'}</span>
                    </label>
                    <label className="flex items-center">
                      <input 
                        type="checkbox" 
                        className="mr-2"
                        checked={downloadSettings.selectedColumns.clicks}
                        onChange={(e) => setDownloadSettings(prev => ({
                          ...prev,
                          selectedColumns: { ...prev.selectedColumns, clicks: e.target.checked }
                        }))}
                      />
                      <span className="text-sm">{t.clicksField || '클릭 수'}</span>
                    </label>
                    <label className="flex items-center">
                      <input 
                        type="checkbox" 
                        className="mr-2"
                        checked={downloadSettings.selectedColumns.adSpend}
                        onChange={(e) => setDownloadSettings(prev => ({
                          ...prev,
                          selectedColumns: { ...prev.selectedColumns, adSpend: e.target.checked }
                        }))}
                      />
                      <span className="text-sm">{t.adConversionCountField || '광고 전환 수'}</span>
                    </label>
                    <label className="flex items-center">
                      <input 
                        type="checkbox" 
                        className="mr-2"
                        checked={downloadSettings.selectedColumns.directAdSpend}
                        onChange={(e) => setDownloadSettings(prev => ({
                          ...prev,
                          selectedColumns: { ...prev.selectedColumns, directAdSpend: e.target.checked }
                        }))}
                      />
                      <span className="text-sm">{t.directConversionCountField || '직접 전환 수'}</span>
                    </label>
                    <label className="flex items-center">
                      <input 
                        type="checkbox" 
                        className="mr-2"
                        checked={downloadSettings.selectedColumns.directConversionRate}
                        onChange={(e) => setDownloadSettings(prev => ({
                          ...prev,
                          selectedColumns: { ...prev.selectedColumns, directConversionRate: e.target.checked }
                        }))}
                      />
                      <span className="text-sm">{t.directConversionRate || '직접전환율'}</span>
                    </label>
                  </div>

                  <div className="space-y-2">
                    <label className="flex items-center">
                      <input type="checkbox" className="mr-2" />
                      <span className="text-sm">{t.campaignIdField || '캠페인ID'}</span>
                    </label>
                    <label className="flex items-center">
                      <input type="checkbox" className="mr-2" />
                      <span className="text-sm">{t.keywordField || '키워드'}</span>
                    </label>
                    <label className="flex items-center">
                      <input type="checkbox" className="mr-2" />
                      <span className="text-sm">{t.roasField || 'ROAS'}</span>
                    </label>
                    <label className="flex items-center">
                      <input 
                        type="checkbox" 
                        className="mr-2"
                        checked={downloadSettings.selectedColumns.ctr}
                        onChange={(e) => setDownloadSettings(prev => ({
                          ...prev,
                          selectedColumns: { ...prev.selectedColumns, ctr: e.target.checked }
                        }))}
                      />
                      <span className="text-sm">{t.ctrField || 'CTR'}</span>
                    </label>
                    <label className="flex items-center">
                      <input 
                        type="checkbox" 
                        className="mr-2"
                        checked={downloadSettings.selectedColumns.conversionPurchaseCount}
                        onChange={(e) => setDownloadSettings(prev => ({
                          ...prev,
                          selectedColumns: { ...prev.selectedColumns, conversionPurchaseCount: e.target.checked }
                        }))}
                      />
                      <span className="text-sm">{t.adConversionProductCountField || '광고전환상품수량'}</span>
                    </label>
                    <label className="flex items-center">
                      <input 
                        type="checkbox" 
                        className="mr-2"
                        checked={downloadSettings.selectedColumns.cvr}
                        onChange={(e) => setDownloadSettings(prev => ({
                          ...prev,
                          selectedColumns: { ...prev.selectedColumns, cvr: e.target.checked }
                        }))}
                      />
                      <span className="text-sm">{t.cvrField || 'CVR'}</span>
                    </label>
                    <label className="flex items-center">
                      <input 
                        type="checkbox" 
                        className="mr-2"
                        checked={downloadSettings.selectedColumns.directCvr}
                        onChange={(e) => setDownloadSettings(prev => ({
                          ...prev,
                          selectedColumns: { ...prev.selectedColumns, directCvr: e.target.checked }
                        }))}
                      />
                      <span className="text-sm">{t.directCvrField || '직접CVR'}</span>
                    </label>
                  </div>
                </div>

                {/* 정렬 방식 */}
                <div className="mt-6">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-medium text-gray-700">
                      {t.sortMethod || '정렬 방식'} <span className="text-red-500">*</span>
                    </h4>
                    <div className="flex space-x-4">
                      <label className="flex items-center">
                        <input 
                          type="radio" 
                          name="sortBy" 
                          value="week"
                          className="mr-2"
                          checked={downloadSettings.sortBy === 'week'}
                          onChange={(e) => setDownloadSettings(prev => ({ ...prev, sortBy: e.target.value }))}
                        />
                        <span className="text-sm">{t.weekly || '주간'}</span>
                      </label>
                      <label className="flex items-center">
                        <input 
                          type="radio" 
                          name="sortBy" 
                          value="month"
                          className="mr-2"
                          onChange={(e) => setDownloadSettings(prev => ({ ...prev, sortBy: e.target.value }))}
                        />
                        <span className="text-sm">{t.monthly || '월별'}</span>
                      </label>
                    </div>
                  </div>
                </div>
              </div>

              {/* 底部按钮 */}
              <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                <div className="text-sm text-gray-600">
                  {t.saveConditionsQuestion || '방금 설정한 조건 조건을 저장할까요?'}
                </div>
                <div className="flex space-x-3">
                  <button 
                    className="px-6 py-2 border border-gray-300 text-gray-700 rounded hover:bg-gray-50 transition-colors"
                    onClick={() => setShowDownloadModal(false)}
                  >
                    {t.saveConditionsButton || '조건 조건 저장하기'}
                  </button>
                  <button 
                    className="px-6 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
                    onClick={() => {
                      // 这里可以添加实际的下载逻辑
                      const message = t.downloadButton === 'Download' ? 'Report download will start.' : '리포트 다운로드가 시작됩니다.';
                      alert(message);
                      setShowDownloadModal(false);
                    }}
                  >
                    {t.downloadButton || '다운로드'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 比较图表弹窗 */}
      {showComparisonModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl w-[900px] max-h-[90vh] overflow-y-auto">
            {/* 弹窗头部 */}
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h3 className="text-lg font-bold text-gray-800">{t.comparisonChart || '비교 그래프'}</h3>
              <button 
                className="text-gray-400 hover:text-gray-600 text-xl"
                onClick={() => setShowComparisonModal(false)}
              >
                ✕
              </button>
            </div>

            {/* 弹窗内容 */}
            <div className="p-6">
              {/* 图표选项控制栏 */}
              <div className="flex items-center justify-between mb-6 p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2">
                    <span className={`text-sm ${selectedChartMetrics.impressions || Object.values(selectedChartMetrics).filter(Boolean).length < 3 ? 'text-gray-600' : 'text-gray-400'}`}>
                      {t.language === 'en' ? 'Impressions' : '노출 수'}
                    </span>
                    <input 
                      type="checkbox" 
                      className={`w-4 h-4 border-gray-300 rounded ${
                        selectedChartMetrics.impressions || Object.values(selectedChartMetrics).filter(Boolean).length < 3 
                          ? 'text-blue-600 cursor-pointer' 
                          : 'text-gray-400 cursor-not-allowed opacity-50'
                      }`}
                      checked={selectedChartMetrics.impressions}
                      disabled={!selectedChartMetrics.impressions && Object.values(selectedChartMetrics).filter(Boolean).length >= 3}
                      onChange={(e) => {
                        const currentCount = Object.values(selectedChartMetrics).filter(Boolean).length;
                        if (e.target.checked && currentCount >= 3) {
                          return;
                        }
                        setSelectedChartMetrics(prev => ({ ...prev, impressions: e.target.checked }));
                      }}
                    />
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className={`text-sm ${selectedChartMetrics.clicks || Object.values(selectedChartMetrics).filter(Boolean).length < 3 ? 'text-gray-600' : 'text-gray-400'}`}>
                      {t.language === 'en' ? 'Clicks' : '클릭 수'}
                    </span>
                    <input 
                      type="checkbox" 
                      className={`w-4 h-4 border-gray-300 rounded ${
                        selectedChartMetrics.clicks || Object.values(selectedChartMetrics).filter(Boolean).length < 3 
                          ? 'text-blue-600 cursor-pointer' 
                          : 'text-gray-400 cursor-not-allowed opacity-50'
                      }`}
                      checked={selectedChartMetrics.clicks}
                      disabled={!selectedChartMetrics.clicks && Object.values(selectedChartMetrics).filter(Boolean).length >= 3}
                      onChange={(e) => {
                        const currentCount = Object.values(selectedChartMetrics).filter(Boolean).length;
                        if (e.target.checked && currentCount >= 3) {
                          return;
                        }
                        setSelectedChartMetrics(prev => ({ ...prev, clicks: e.target.checked }));
                      }}
                    />
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className={`text-sm ${selectedChartMetrics.conversions || Object.values(selectedChartMetrics).filter(Boolean).length < 3 ? 'text-gray-600' : 'text-gray-400'}`}>
                      {t.language === 'en' ? 'Conversions' : '전환 수'}
                    </span>
                    <input 
                      type="checkbox" 
                      className={`w-4 h-4 border-gray-300 rounded ${
                        selectedChartMetrics.conversions || Object.values(selectedChartMetrics).filter(Boolean).length < 3 
                          ? 'text-blue-600 cursor-pointer' 
                          : 'text-gray-400 cursor-not-allowed opacity-50'
                      }`}
                      checked={selectedChartMetrics.conversions}
                      disabled={!selectedChartMetrics.conversions && Object.values(selectedChartMetrics).filter(Boolean).length >= 3}
                      onChange={(e) => {
                        const currentCount = Object.values(selectedChartMetrics).filter(Boolean).length;
                        if (e.target.checked && currentCount >= 3) {
                          return;
                        }
                        setSelectedChartMetrics(prev => ({ ...prev, conversions: e.target.checked }));
                      }}
                    />
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className={`text-sm ${selectedChartMetrics.conversionAmount || Object.values(selectedChartMetrics).filter(Boolean).length < 3 ? 'text-gray-600' : 'text-gray-400'}`}>
                      {t.language === 'en' ? 'Conversion Amount' : '전환금액'}
                    </span>
                    <input 
                      type="checkbox" 
                      className={`w-4 h-4 border-gray-300 rounded ${
                        selectedChartMetrics.conversionAmount || Object.values(selectedChartMetrics).filter(Boolean).length < 3 
                          ? 'text-blue-600 cursor-pointer' 
                          : 'text-gray-400 cursor-not-allowed opacity-50'
                      }`}
                      checked={selectedChartMetrics.conversionAmount}
                      disabled={!selectedChartMetrics.conversionAmount && Object.values(selectedChartMetrics).filter(Boolean).length >= 3}
                      onChange={(e) => {
                        const currentCount = Object.values(selectedChartMetrics).filter(Boolean).length;
                        if (e.target.checked && currentCount >= 3) {
                          return;
                        }
                        setSelectedChartMetrics(prev => ({ ...prev, conversionAmount: e.target.checked }));
                      }}
                    />
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className={`text-sm ${selectedChartMetrics.adCost || Object.values(selectedChartMetrics).filter(Boolean).length < 3 ? 'text-gray-600' : 'text-gray-400'}`}>
                      {t.language === 'en' ? 'Ad Cost' : '광고비용'}
                    </span>
                    <input 
                      type="checkbox" 
                      className={`w-4 h-4 border-gray-300 rounded ${
                        selectedChartMetrics.adCost || Object.values(selectedChartMetrics).filter(Boolean).length < 3 
                          ? 'text-blue-600 cursor-pointer' 
                          : 'text-gray-400 cursor-not-allowed opacity-50'
                      }`}
                      checked={selectedChartMetrics.adCost}
                      disabled={!selectedChartMetrics.adCost && Object.values(selectedChartMetrics).filter(Boolean).length >= 3}
                      onChange={(e) => {
                        const currentCount = Object.values(selectedChartMetrics).filter(Boolean).length;
                        if (e.target.checked && currentCount >= 3) {
                          return;
                        }
                        setSelectedChartMetrics(prev => ({ ...prev, adCost: e.target.checked }));
                      }}
                    />
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className={`text-sm ${selectedChartMetrics.cpc || Object.values(selectedChartMetrics).filter(Boolean).length < 3 ? 'text-gray-600' : 'text-gray-400'}`}>
                      CPC
                    </span>
                    <input 
                      type="checkbox" 
                      className={`w-4 h-4 border-gray-300 rounded ${
                        selectedChartMetrics.cpc || Object.values(selectedChartMetrics).filter(Boolean).length < 3 
                          ? 'text-blue-600 cursor-pointer' 
                          : 'text-gray-400 cursor-not-allowed opacity-50'
                      }`}
                      checked={selectedChartMetrics.cpc}
                      disabled={!selectedChartMetrics.cpc && Object.values(selectedChartMetrics).filter(Boolean).length >= 3}
                      onChange={(e) => {
                        const currentCount = Object.values(selectedChartMetrics).filter(Boolean).length;
                        if (e.target.checked && currentCount >= 3) {
                          return;
                        }
                        setSelectedChartMetrics(prev => ({ ...prev, cpc: e.target.checked }));
                      }}
                    />
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className={`text-sm ${selectedChartMetrics.ctr || Object.values(selectedChartMetrics).filter(Boolean).length < 3 ? 'text-gray-600' : 'text-gray-400'}`}>
                      CTR
                    </span>
                    <input 
                      type="checkbox" 
                      className={`w-4 h-4 border-gray-300 rounded ${
                        selectedChartMetrics.ctr || Object.values(selectedChartMetrics).filter(Boolean).length < 3 
                          ? 'text-blue-600 cursor-pointer' 
                          : 'text-gray-400 cursor-not-allowed opacity-50'
                      }`}
                      checked={selectedChartMetrics.ctr}
                      disabled={!selectedChartMetrics.ctr && Object.values(selectedChartMetrics).filter(Boolean).length >= 3}
                      onChange={(e) => {
                        const currentCount = Object.values(selectedChartMetrics).filter(Boolean).length;
                        if (e.target.checked && currentCount >= 3) {
                          return;
                        }
                        setSelectedChartMetrics(prev => ({ ...prev, ctr: e.target.checked }));
                      }}
                    />
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className={`text-sm ${selectedChartMetrics.roas || Object.values(selectedChartMetrics).filter(Boolean).length < 3 ? 'text-gray-600' : 'text-gray-400'}`}>
                      ROAS
                    </span>
                    <input 
                      type="checkbox" 
                      className={`w-4 h-4 border-gray-300 rounded ${
                        selectedChartMetrics.roas || Object.values(selectedChartMetrics).filter(Boolean).length < 3 
                          ? 'text-blue-600 cursor-pointer' 
                          : 'text-gray-400 cursor-not-allowed opacity-50'
                      }`}
                      checked={selectedChartMetrics.roas}
                      disabled={!selectedChartMetrics.roas && Object.values(selectedChartMetrics).filter(Boolean).length >= 3}
                      onChange={(e) => {
                        const currentCount = Object.values(selectedChartMetrics).filter(Boolean).length;
                        if (e.target.checked && currentCount >= 3) {
                          return;
                        }
                        setSelectedChartMetrics(prev => ({ ...prev, roas: e.target.checked }));
                      }}
                    />
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className={`text-sm ${selectedChartMetrics.cvr || Object.values(selectedChartMetrics).filter(Boolean).length < 3 ? 'text-gray-600' : 'text-gray-400'}`}>
                      CVR
                    </span>
                    <input 
                      type="checkbox" 
                      className={`w-4 h-4 border-gray-300 rounded ${
                        selectedChartMetrics.cvr || Object.values(selectedChartMetrics).filter(Boolean).length < 3 
                          ? 'text-blue-600 cursor-pointer' 
                          : 'text-gray-400 cursor-not-allowed opacity-50'
                      }`}
                      checked={selectedChartMetrics.cvr}
                      disabled={!selectedChartMetrics.cvr && Object.values(selectedChartMetrics).filter(Boolean).length >= 3}
                      onChange={(e) => {
                        const currentCount = Object.values(selectedChartMetrics).filter(Boolean).length;
                        if (e.target.checked && currentCount >= 3) {
                          return;
                        }
                        setSelectedChartMetrics(prev => ({ ...prev, cvr: e.target.checked }));
                      }}
                    />
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-xs text-gray-500">
                    {t.language === 'en' ? 'Max 3 selections' : '최대 3개 선택'}
                  </span>
                  <button className="text-xs text-gray-500 hover:text-gray-700 border border-gray-300 px-3 py-1 rounded">
                    📋
                  </button>
                </div>
              </div>

              {/* 主图表区域 */}
              <div className="bg-white border border-gray-200 rounded-lg p-6 mb-6">
                {/* Y轴刻度和图表容器 */}
                <div className="flex">
                  {/* Y轴刻度 */}
                  <div className="flex flex-col justify-between h-80 py-4 pr-4 text-xs text-gray-500">
                    <span>1800</span>
                    <span>1600</span>
                    <span>1400</span>
                    <span>1200</span>
                    <span>1000</span>
                    <span>800</span>
                    <span>600</span>
                    <span>400</span>
                    <span>200</span>
                    <span>0</span>
                  </div>

                  {/* 图表主体 */}
                  <div className="flex-1 relative">
                    {/* 网格线 */}
                    <div className="absolute inset-0">
                      {[...Array(10)].map((_, i) => (
                        <div key={i} className="absolute w-full border-t border-gray-100" style={{top: `${i * 10}%`}}></div>
                      ))}
                    </div>

                    {/* 柱状图容器 - 动态显示选中的指标 */}
                    <div className="relative h-80 flex items-end justify-center space-x-8">
                      {/* 动态生成图表组 */}
                      {selectedChartMetrics.impressions && (
                        <div className="flex flex-col items-center">
                          <div className="flex items-end space-x-4 mb-4">
                            <div className="flex flex-col items-center">
                              <div className="w-20 h-48 bg-blue-400 rounded-t-lg flex items-end justify-center relative">
                                <span className="absolute -top-6 text-sm font-bold text-gray-700">1540</span>
                              </div>
                            </div>
                            <div className="flex flex-col items-center">
                              <div className="w-20 h-40 bg-red-400 rounded-t-lg flex items-end justify-center relative">
                                <span className="absolute -top-6 text-sm font-bold text-gray-700">1210</span>
                              </div>
                            </div>
                          </div>
                          <div className="text-center">
                            <div className="text-sm font-medium text-gray-700 mb-2">{t.language === 'en' ? 'Impressions' : '노출 수'}</div>
                          </div>
                        </div>
                      )}

                      {selectedChartMetrics.clicks && (
                        <div className="flex flex-col items-center">
                          <div className="flex items-end space-x-4 mb-4">
                            <div className="flex flex-col items-center">
                              <div className="w-20 h-32 bg-blue-400 rounded-t-lg flex items-end justify-center relative">
                                <span className="absolute -top-6 text-sm font-bold text-gray-700">540</span>
                              </div>
                            </div>
                            <div className="flex flex-col items-center">
                              <div className="w-20 h-24 bg-red-400 rounded-t-lg flex items-end justify-center relative">
                                <span className="absolute -top-6 text-sm font-bold text-gray-700">354</span>
                              </div>
                            </div>
                          </div>
                          <div className="text-center">
                            <div className="text-sm font-medium text-gray-700 mb-2">{t.language === 'en' ? 'Clicks' : '클릭 수'}</div>
                          </div>
                        </div>
                      )}

                      {selectedChartMetrics.conversions && (
                        <div className="flex flex-col items-center">
                          <div className="flex items-end space-x-4 mb-4">
                            <div className="flex flex-col items-center">
                              <div className="w-20 h-20 bg-blue-400 rounded-t-lg flex items-end justify-center relative">
                                <span className="absolute -top-6 text-sm font-bold text-gray-700">85</span>
                              </div>
                            </div>
                            <div className="flex flex-col items-center">
                              <div className="w-20 h-16 bg-red-400 rounded-t-lg flex items-end justify-center relative">
                                <span className="absolute -top-6 text-sm font-bold text-gray-700">62</span>
                              </div>
                            </div>
                          </div>
                          <div className="text-center">
                            <div className="text-sm font-medium text-gray-700 mb-2">{t.language === 'en' ? 'Conversions' : '전환 수'}</div>
                          </div>
                        </div>
                      )}

                      {selectedChartMetrics.conversionAmount && (
                        <div className="flex flex-col items-center">
                          <div className="flex items-end space-x-4 mb-4">
                            <div className="flex flex-col items-center">
                              <div className="w-20 h-36 bg-blue-400 rounded-t-lg flex items-end justify-center relative">
                                <span className="absolute -top-6 text-sm font-bold text-gray-700">2.8M</span>
                              </div>
                            </div>
                            <div className="flex flex-col items-center">
                              <div className="w-20 h-28 bg-red-400 rounded-t-lg flex items-end justify-center relative">
                                <span className="absolute -top-6 text-sm font-bold text-gray-700">2.1M</span>
                              </div>
                            </div>
                          </div>
                          <div className="text-center">
                            <div className="text-sm font-medium text-gray-700 mb-2">{t.language === 'en' ? 'Conv. Amount' : '전환금액'}</div>
                          </div>
                        </div>
                      )}

                      {selectedChartMetrics.adCost && (
                        <div className="flex flex-col items-center">
                          <div className="flex items-end space-x-4 mb-4">
                            <div className="flex flex-col items-center">
                              <div className="w-20 h-44 bg-blue-400 rounded-t-lg flex items-end justify-center relative">
                                <span className="absolute -top-6 text-sm font-bold text-gray-700">1.2M</span>
                              </div>
                            </div>
                            <div className="flex flex-col items-center">
                              <div className="w-20 h-36 bg-red-400 rounded-t-lg flex items-end justify-center relative">
                                <span className="absolute -top-6 text-sm font-bold text-gray-700">980K</span>
                              </div>
                            </div>
                          </div>
                          <div className="text-center">
                            <div className="text-sm font-medium text-gray-700 mb-2">{t.language === 'en' ? 'Ad Cost' : '광고비용'}</div>
                          </div>
                        </div>
                      )}

                      {selectedChartMetrics.cpc && (
                        <div className="flex flex-col items-center">
                          <div className="flex items-end space-x-4 mb-4">
                            <div className="flex flex-col items-center">
                              <div className="w-20 h-24 bg-blue-400 rounded-t-lg flex items-end justify-center relative">
                                <span className="absolute -top-6 text-sm font-bold text-gray-700">285</span>
                              </div>
                            </div>
                            <div className="flex flex-col items-center">
                              <div className="w-20 h-20 bg-red-400 rounded-t-lg flex items-end justify-center relative">
                                <span className="absolute -top-6 text-sm font-bold text-gray-700">276</span>
                              </div>
                            </div>
                          </div>
                          <div className="text-center">
                            <div className="text-sm font-medium text-gray-700 mb-2">CPC</div>
                          </div>
                        </div>
                      )}

                      {selectedChartMetrics.ctr && (
                        <div className="flex flex-col items-center">
                          <div className="flex items-end space-x-4 mb-4">
                            <div className="flex flex-col items-center">
                              <div className="w-20 h-16 bg-blue-400 rounded-t-lg flex items-end justify-center relative">
                                <span className="absolute -top-6 text-sm font-bold text-gray-700">3.5%</span>
                              </div>
                            </div>
                            <div className="flex flex-col items-center">
                              <div className="w-20 h-12 bg-red-400 rounded-t-lg flex items-end justify-center relative">
                                <span className="absolute -top-6 text-sm font-bold text-gray-700">2.9%</span>
                              </div>
                            </div>
                          </div>
                          <div className="text-center">
                            <div className="text-sm font-medium text-gray-700 mb-2">CTR</div>
                          </div>
                        </div>
                      )}

                      {selectedChartMetrics.roas && (
                        <div className="flex flex-col items-center">
                          <div className="flex items-end space-x-4 mb-4">
                            <div className="flex flex-col items-center">
                              <div className="w-20 h-52 bg-blue-400 rounded-t-lg flex items-end justify-center relative">
                                <span className="absolute -top-6 text-sm font-bold text-gray-700">233%</span>
                              </div>
                            </div>
                            <div className="flex flex-col items-center">
                              <div className="w-20 h-44 bg-red-400 rounded-t-lg flex items-end justify-center relative">
                                <span className="absolute -top-6 text-sm font-bold text-gray-700">214%</span>
                              </div>
                            </div>
                          </div>
                          <div className="text-center">
                            <div className="text-sm font-medium text-gray-700 mb-2">ROAS</div>
                          </div>
                        </div>
                      )}

                      {selectedChartMetrics.cvr && (
                        <div className="flex flex-col items-center">
                          <div className="flex items-end space-x-4 mb-4">
                            <div className="flex flex-col items-center">
                              <div className="w-20 h-12 bg-blue-400 rounded-t-lg flex items-end justify-center relative">
                                <span className="absolute -top-6 text-sm font-bold text-gray-700">1.6%</span>
                              </div>
                            </div>
                            <div className="flex flex-col items-center">
                              <div className="w-20 h-8 bg-red-400 rounded-t-lg flex items-end justify-center relative">
                                <span className="absolute -top-6 text-sm font-bold text-gray-700">1.2%</span>
                              </div>
                            </div>
                          </div>
                          <div className="text-center">
                            <div className="text-sm font-medium text-gray-700 mb-2">CVR</div>
                          </div>
                        </div>
                      )}

                      {/* 如果没有选中任何指标，显示提示 */}
                      {!Object.values(selectedChartMetrics).some(Boolean) && (
                        <div className="flex items-center justify-center h-full">
                          <div className="text-center text-gray-500">
                            <div className="text-lg mb-2">📊</div>
                            <div className="text-sm">{t.language === 'en' ? 'Please select metrics to display' : '표시할 지표를 선택해주세요'}</div>
                          </div>
                        </div>
                      )}
                    </div>

              {/* X轴标签 - 动态显示选中的指标 */}
              <div className="flex justify-center space-x-8 mt-4 text-sm text-gray-600">
                {selectedChartMetrics.impressions && <span>{t.language === 'en' ? 'Impressions' : '노출 수'}</span>}
                {selectedChartMetrics.clicks && <span>{t.language === 'en' ? 'Clicks' : '클릭 수'}</span>}
                {selectedChartMetrics.conversions && <span>{t.language === 'en' ? 'Conversions' : '전환 수'}</span>}
                {selectedChartMetrics.conversionAmount && <span>{t.language === 'en' ? 'Conv. Amount' : '전환금액'}</span>}
                {selectedChartMetrics.adCost && <span>{t.language === 'en' ? 'Ad Cost' : '광고비용'}</span>}
                {selectedChartMetrics.cpc && <span>CPC</span>}
                {selectedChartMetrics.ctr && <span>CTR</span>}
                {selectedChartMetrics.roas && <span>ROAS</span>}
                {selectedChartMetrics.cvr && <span>CVR</span>}
              </div>

              {/* 图例 - 移动到图表下方 */}
              <div className="flex justify-center space-x-8 mt-6 text-xs">
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-blue-400 rounded mr-2"></div>
                  <span className="text-gray-700">■ {t.language === 'en' ? '[BSD] Winter Nike Shoes' : '[BSD] 겨울 나이키 래'}</span>
                </div>
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-red-400 rounded mr-2"></div>
                  <span className="text-gray-700">■ {t.language === 'en' ? '[BSD] 2025 New Winter Pajamas' : '[BSD] 25년 신상 겨울 잠옷'}</span>
                </div>
              </div>
                  </div>
                </div>
              </div>

              {/* 底部按钮 */}
              <div className="flex justify-end pt-4 border-t border-gray-200">
                <button 
                  className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
                  onClick={() => setShowComparisonModal(false)}
                >
                  {t.language === 'en' ? 'Close' : '닫기'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default CampaignReport;
