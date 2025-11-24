import React, { useState } from 'react';

function AdgroupCreation({ t, campaignData }) {
  const [adgroupName, setAdgroupName] = useState('');
  const [targetProducts, setTargetProducts] = useState('');
  const [bidStrategy, setBidStrategy] = useState('자동입찰');
  const [maxBid, setMaxBid] = useState('80');
  const [minBid, setMinBid] = useState('60');
  const [autoTargeting, setAutoTargeting] = useState(true);
  const [targetingPeriod, setTargetingPeriod] = useState('특정기간');
  const [startDate, setStartDate] = useState('25.09.24');
  const [endDate, setEndDate] = useState('25.09.24');
  const [productCount, setProductCount] = useState('00');
  const [keywordCount, setKeywordCount] = useState('00');
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  // 示例产品数据
  const products = [
    {
      id: '12345789',
      name: '워스트상품을입니다.',
      price: 1289,
      stock: 6,
      pv: 14345,
      cvr: '2.55%',
      keywords: 3,
      impressions: '380-1,920',
      status: '적정한 노출 설정',
      clicks: '500-2,250'
    },
    {
      id: '12345789',
      name: '워스트상품을입니다.',
      price: 1289,
      stock: 6,
      pv: 1432545,
      cvr: '2.55%',
      keywords: 2,
      impressions: '280-3,920',
      status: '60%',
      clicks: '320-4,450'
    },
    {
      id: '12345789',
      name: '워스트상품을입니다.',
      price: 1289,
      stock: 4,
      pv: 9900,
      cvr: '0.05%',
      keywords: 3,
      impressions: '90-550',
      status: '추천 입찰가 충족률 : 233%',
      clicks: '120-670'
    },
    {
      id: '12345789',
      name: '워스트상품을입니다.',
      price: 1289,
      stock: 10,
      pv: 500,
      cvr: '4.87%',
      keywords: 5,
      impressions: '500',
      status: '상품 입찰가의 31% 수준입니다',
      clicks: '800'
    },
    {
      id: '12345789',
      name: '워스트상품을입니다.',
      price: 1289,
      stock: 10,
      pv: 10003,
      cvr: '4.87%',
      keywords: 2,
      impressions: '380-1,920',
      status: '(이미지) 초속도는를 충족',
      clicks: '620-2,450'
    },
    {
      id: '12345789',
      name: '워스트상품을입니다.',
      price: 1289,
      stock: 10,
      pv: 14345,
      cvr: '4.87%',
      keywords: 2,
      impressions: '280-3,920',
      status: '-',
      clicks: '320-4,450'
    },
    {
      id: '12345789',
      name: '워스트상품을입니다.',
      price: 1289,
      stock: 10,
      pv: 1432545,
      cvr: '4.87%',
      keywords: 2,
      impressions: '90-550',
      status: '-',
      clicks: '120-670'
    },
    {
      id: '12345789',
      name: '워스트상품을입니다.',
      price: 1289,
      stock: 5,
      pv: 9900,
      cvr: '0.00%',
      keywords: 1,
      impressions: '90',
      status: '-',
      clicks: '140'
    },
    {
      id: '12345789',
      name: '워스트상품을입니다.',
      price: 1289,
      stock: 5,
      pv: 500,
      cvr: '1.34%',
      keywords: 1,
      impressions: '90',
      status: '-',
      clicks: '140'
    },
    {
      id: '12345789',
      name: '워스트상품을입니다.',
      price: 1289,
      stock: 5,
      pv: 10003,
      cvr: '1.34%',
      keywords: 1,
      impressions: '90',
      status: '-',
      clicks: '140'
    }
  ];

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        {/* 광고그룹 복사등록 */}
        <div className="mb-6">
          <label className="block text-sm text-gray-600 mb-2">{t.language === 'en' ? 'Adgroup Copy Registration' : '광고그룹 복사등록'}</label>
          <select 
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            value=""
          >
            <option value="">{t.language === 'en' ? 'Please select an adgroup to copy' : '복사할 광고그룹을 선택해 주세요'}</option>
          </select>
        </div>

        {/* 광고그룹명 */}
        <div className="mb-6">
          <label className="block text-sm text-gray-600 mb-2">{t.language === 'en' ? 'Adgroup Name' : '광고그룹 이름'} *</label>
          <div className="relative">
            <input 
              type="text"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder={t.language === 'en' ? 'Auto-generated adgroup name displayed as default' : '자동으로 입력된 광고그룹명이 default로 노출'}
              value={adgroupName}
              onChange={(e) => setAdgroupName(e.target.value)}
            />
            <span className="absolute right-4 top-3 text-sm text-gray-400">
              {t.language === 'en' ? '00/200 chars' : '00/200자'}
            </span>
          </div>
        </div>

        {/* 입찰전략 */}
        <div className="mb-6">
          <div className="flex items-center mb-2">
            <span className="text-sm text-gray-600 mr-2">{t.language === 'en' ? 'Bid Strategy' : '입찰전략'}</span>
            <span className="text-blue-500 text-sm cursor-pointer">ⓘ</span>
          </div>
          <div className="flex space-x-4">
            <button 
              className={`px-4 py-2 rounded ${bidStrategy === '최대클릭' ? 'bg-blue-100 text-blue-800' : 'bg-gray-100'}`}
              onClick={() => setBidStrategy('최대클릭')}
            >
              {t.language === 'en' ? 'Max Clicks' : '최대클릭'}
            </button>
            <button 
              className={`px-4 py-2 rounded ${bidStrategy === '자동입찰' ? 'bg-blue-100 text-blue-800' : 'bg-gray-100'}`}
              onClick={() => setBidStrategy('자동입찰')}
            >
              {t.language === 'en' ? 'Auto Bid' : '자동입찰'}
            </button>
          </div>
          
          {/* 입찰전략 설명 박스 */}
          <div className="mt-4 p-4 bg-gray-50 rounded-lg border border-gray-200">
            <div className="text-center text-gray-600">
              <div className="text-sm mb-2">[Text+이미지]</div>
              <div className="text-sm mb-2">{t.language === 'en' ? 'What kind of bidding strategy would you like?' : '어떤 상품을 어떤 입찰가 전략 입찰이라?'}</div>
              <div className="text-xs text-gray-500">
                {t.language === 'en' ? 'Choose the appropriate bidding strategy for your campaign goals.' : '어떤 설정을해야 적절한 방식인지, 어떤 장단점이 있는지 안내'}
              </div>
            </div>
          </div>
        </div>

        {/* 월예산 */}
        <div className="mb-6">
          <div className="flex items-center mb-2">
            <span className="text-sm text-gray-600 mr-2">{t.language === 'en' ? 'Monthly Budget' : '월예산'}</span>
            <span className="text-blue-500 text-sm cursor-pointer">ⓘ</span>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-600 mb-1">{t.language === 'en' ? 'Auto Budget' : '자동예산'}</label>
              <div className="flex items-center">
                <select 
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 mr-2"
                  value={maxBid}
                  onChange={(e) => setMaxBid(e.target.value)}
                >
                  <option value="80">80</option>
                  <option value="90">90</option>
                  <option value="100">100</option>
                </select>
                <span className="text-sm text-gray-600">% 수준 시</span>
              </div>
              <div className="text-xs text-red-500 mt-1">8,000{t.language === 'en' ? ' won' : '원'}</div>
            </div>
            
            <div>
              <label className="block text-sm text-gray-600 mb-1">{t.language === 'en' ? 'Budget Limit' : '월예산'}</label>
              <div className="flex items-center">
                <input 
                  type="text"
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 mr-2"
                  placeholder={t.language === 'en' ? 'Enter budget amount' : '예산 입력해 주세요'}
                />
                <span className="text-sm text-gray-600">{t.language === 'en' ? 'won' : '원'}</span>
                <span className="text-sm text-red-500 ml-2">{t.language === 'en' ? 'Recommended: 1,390 won - 2,250 won' : '추천입찰가 : 1,390원 - 2,250원'}</span>
                <input type="checkbox" className="ml-4" />
                <span className="text-sm text-gray-600 ml-1">{t.language === 'en' ? 'Unlimited budget' : '월예산 자동증액'}</span>
              </div>
            </div>
          </div>
        </div>

        {/* 자동 타겟팅 기간 */}
        <div className="mb-6">
          <label className="block text-sm text-gray-600 mb-2">{t.language === 'en' ? 'Auto Targeting Period' : '자동 타겟팅 기간'}</label>
          <div className="flex items-center space-x-4">
            <button 
              className={`px-4 py-2 rounded ${targetingPeriod === '자동운영' ? 'bg-blue-100 text-blue-800' : 'bg-gray-100'}`}
              onClick={() => setTargetingPeriod('자동운영')}
            >
              {t.language === 'en' ? 'Auto Operation' : '자동운영'}
            </button>
            <button 
              className={`px-4 py-2 rounded ${targetingPeriod === '특정기간' ? 'bg-blue-100 text-blue-800' : 'bg-gray-100'}`}
              onClick={() => setTargetingPeriod('특정기간')}
            >
              {t.language === 'en' ? 'Specific Period' : '특정기간'}
            </button>
            <span className="text-sm text-gray-600">-</span>
            <select 
              className="px-3 py-2 border border-gray-300 rounded"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
            >
              <option>25.09.24{t.language === 'en' ? '' : '일'}</option>
              <option>26.09.24{t.language === 'en' ? '' : '일'}</option>
              <option>27.09.24{t.language === 'en' ? '' : '일'}</option>
            </select>
            <select 
              className="px-3 py-2 border border-gray-300 rounded"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
            >
              <option>25.09.24{t.language === 'en' ? '' : '일'}</option>
              <option>26.09.24{t.language === 'en' ? '' : '일'}</option>
              <option>27.09.24{t.language === 'en' ? '' : '일'}</option>
            </select>
          </div>
        </div>

        {/* 상품 및 키워드 선택 */}
        <div className="mb-8">
          <div className="grid grid-cols-2 gap-6 mb-6">
            <div>
              <label className="block text-sm text-gray-600 mb-2">{t.language === 'en' ? 'Product and Keyword Selection' : '상품 및 키워드 선택'} *</label>
              <div className="flex items-center">
                <span className="text-sm text-gray-600 mr-2">{t.language === 'en' ? 'Total' : '총'}</span>
                <input 
                  type="text"
                  className="w-16 px-2 py-1 border border-gray-300 rounded text-center"
                  value={productCount}
                  onChange={(e) => setProductCount(e.target.value)}
                />
                <span className="text-sm text-gray-600 ml-2">{t.language === 'en' ? 'products' : '건'}</span>
                <button className="ml-4 px-4 py-1 bg-gray-500 text-white rounded text-sm">
                  {t.language === 'en' ? 'Add Products' : '상품추가'}
                </button>
              </div>
            </div>
            
            <div>
              <label className="block text-sm text-gray-600 mb-2">{t.language === 'en' ? 'Keyword Count' : '상품제한'}</label>
              <div className="flex items-center">
                <span className="text-sm text-gray-600 mr-2">{t.language === 'en' ? 'Total' : '총'}</span>
                <input 
                  type="text"
                  className="w-16 px-2 py-1 border border-gray-300 rounded text-center"
                  value={keywordCount}
                  onChange={(e) => setKeywordCount(e.target.value)}
                />
                <span className="text-sm text-gray-600 ml-2">{t.language === 'en' ? 'keywords' : '건'}</span>
                <button className="ml-4 px-4 py-1 bg-gray-500 text-white rounded text-sm">
                  {t.language === 'en' ? 'Add Keywords' : '상품추가'}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* 产品列表表格 */}
        <div className="mb-8">
          <div className="overflow-x-auto">
            <table className="w-full border border-gray-200">
              <thead className="bg-gray-100">
                <tr>
                  <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 border-r">
                    <input type="checkbox" className="mr-2" />
                  </th>
                  <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 border-r">{t.language === 'en' ? 'Product ID' : '상품번호'}</th>
                  <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 border-r">{t.language === 'en' ? 'Product Info' : '상품정보'}</th>
                  <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 border-r">{t.language === 'en' ? 'Price' : '재고'}</th>
                  <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 border-r">{t.language === 'en' ? 'Stock' : '상품지수'}</th>
                  <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 border-r">PV</th>
                  <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 border-r">CVR</th>
                  <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 border-r">{t.language === 'en' ? 'Keywords' : '키워드수'}</th>
                  <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 border-r">{t.language === 'en' ? 'Impressions' : '입찰가'}</th>
                  <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 border-r">{t.language === 'en' ? 'Status' : '적정한 노출 설정'}</th>
                  <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 border-r">{t.language === 'en' ? 'Clicks' : '적정한 입찰가'}</th>
                  <th className="px-3 py-2 text-left text-xs font-medium text-gray-500"></th>
                </tr>
              </thead>
              <tbody>
                {products.map((product, index) => (
                  <tr key={index} className="border-t border-gray-200 hover:bg-gray-50">
                    <td className="px-3 py-2 border-r">
                      <input type="checkbox" />
                    </td>
                    <td className="px-3 py-2 text-xs border-r">{product.id}</td>
                    <td className="px-3 py-2 text-xs border-r">{product.name}</td>
                    <td className="px-3 py-2 text-xs border-r">{product.price}</td>
                    <td className="px-3 py-2 text-xs border-r">{product.stock}</td>
                    <td className="px-3 py-2 text-xs border-r">{product.pv}</td>
                    <td className="px-3 py-2 text-xs border-r">{product.cvr}</td>
                    <td className="px-3 py-2 text-xs border-r">{product.keywords}</td>
                    <td className="px-3 py-2 text-xs border-r text-blue-600 underline">{product.impressions}</td>
                    <td className="px-3 py-2 text-xs border-r">
                      {product.status.includes('%') ? (
                        <div>
                          <div className="text-red-500">{product.status.split('%')[0]}%</div>
                          <div className="text-xs text-gray-500">추천 입찰가 충족률 : 233%</div>
                        </div>
                      ) : (
                        <div className="text-xs">{product.status}</div>
                      )}
                    </td>
                    <td className="px-3 py-2 text-xs border-r text-blue-600 underline">{product.clicks}</td>
                    <td className="px-3 py-2">
                      <button className="text-red-500 hover:text-red-700">
                        🗑️
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* 底部按钮 */}
        <div className="flex justify-end space-x-4 pt-6 border-t border-gray-200">
          <button 
            className="px-8 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
            onClick={() => {
              // 返回到Campaign Creation页面，保持之前的配置数据
              if (window.onPageChange) {
                window.onPageChange('campaignCreation');
              }
            }}
          >
            {t.language === 'en' ? 'Cancel' : '취소'}
          </button>
          <button 
            className="px-8 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
            onClick={() => setShowSuccessModal(true)}
          >
            {t.language === 'en' ? 'Complete' : '등록'}
          </button>
        </div>
      </div>

      {/* 成功提示弹窗 */}
      {showSuccessModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl p-8 max-w-md w-full mx-4">
            {/* 成功图标 */}
            <div className="flex justify-center mb-6">
              <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              </div>
            </div>

            {/* 成功消息 */}
            <div className="text-center mb-8">
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                {t.language === 'en' ? 'Ad registration completed.' : '광고 등록이 완료되었습니다.'}
              </h3>
              <p className="text-gray-600 text-sm">
                {t.language === 'en' 
                  ? 'You can check the registered campaign in the ad group.' 
                  : '광고그룹에서 등록된 캠페인을 확인해 보세요'
                }
              </p>
            </div>

            {/* 按钮组 */}
            <div className="flex space-x-3">
              <button 
                className="flex-1 px-4 py-3 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors text-sm font-medium"
                onClick={() => {
                  setShowSuccessModal(false);
                  if (window.onPageChange) {
                    window.onPageChange('home');
                  }
                }}
              >
                {t.language === 'en' ? 'Go to Home' : '홈으로 가기'}
              </button>
              <button 
                className="flex-1 px-4 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors text-sm font-medium"
                onClick={() => {
                  setShowSuccessModal(false);
                  if (window.onPageChange) {
                    window.onPageChange('campaign');
                  }
                }}
              >
                {t.language === 'en' ? 'Go to Ad Management' : '광고관리로 가기'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdgroupCreation;
