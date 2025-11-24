import React, { useState } from 'react';

function CampaignCreation({ t, savedData }) {
  const [campaignType, setCampaignType] = useState(savedData?.campaignType || '수동');
  const [campaignName, setCampaignName] = useState(savedData?.campaignName || '');
  const [campaignGoal, setCampaignGoal] = useState(savedData?.campaignGoal || '');
  const [targetProducts, setTargetProducts] = useState(savedData?.targetProducts || '');
  const [campaignPeriod, setCampaignPeriod] = useState(savedData?.campaignPeriod || '계속운영');
  const [startDate, setStartDate] = useState(savedData?.startDate || '26.09.24일');
  const [endDate, setEndDate] = useState(savedData?.endDate || '29.09.24일');
  const [noEndDate, setNoEndDate] = useState(savedData?.noEndDate !== undefined ? savedData.noEndDate : true);
  const [exposureSchedule, setExposureSchedule] = useState(savedData?.exposureSchedule || {
    월: true,
    화: true,
    수: true,
    목: true,
    금: true,
    토: false,
    일: false
  });
  const [exposureTime, setExposureTime] = useState(savedData?.exposureTime || {
    start: '08:00',
    end: '18:00'
  });

  // 获取本地化的星期几标签
  const getDayLabels = () => {
    if (t.language === 'en') {
      return ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    }
    return ['월', '화', '수', '목', '금', '토', '일'];
  };

  // 获取本地化的星期几键值
  const getDayKeys = () => {
    if (t.language === 'en') {
      return ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    }
    return ['월', '화', '수', '목', '금', '토', '일'];
  };

  const handleScheduleChange = (day) => {
    setExposureSchedule(prev => ({
      ...prev,
      [day]: !prev[day]
    }));
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        {/* 캠페인 선택 */}
        <div className="mb-8">
          <h2 className="text-lg font-bold text-gray-800 mb-4 bg-gray-200 px-4 py-2">
            {t.language === 'en' ? 'Campaign Type Selection' : '캠페인 선택'}
          </h2>
          
          {/* 캠페인 타입 */}
          <div className="mb-6">
            <div className="flex items-center mb-2">
              <span className="text-sm text-gray-600 mr-2">{t.campaignType || '캠페인 타입'} *</span>
              <span className="text-blue-500 text-sm cursor-pointer">ⓘ</span>
            </div>
            <div className="flex border border-gray-300 rounded-lg overflow-hidden">
              <button 
                className={`px-6 py-3 text-sm ${campaignType === '자동' ? 'bg-blue-100 text-blue-800 border-t-2 border-blue-500' : 'bg-white'}`}
                onClick={() => setCampaignType('자동')}
              >
                {t.automatic || '자동'}
              </button>
              <button 
                className={`px-6 py-3 text-sm ${campaignType === '반자동' ? 'bg-blue-100 text-blue-800 border-t-2 border-blue-500' : 'bg-white'}`}
                onClick={() => setCampaignType('반자동')}
              >
                {t.semiAutomatic || '반자동'}
              </button>
              <button 
                className={`px-6 py-3 text-sm ${campaignType === '수동' ? 'bg-blue-100 text-blue-800 border-t-2 border-blue-500' : 'bg-white'}`}
                onClick={() => setCampaignType('수동')}
              >
                {t.manual || '수동'}
              </button>
            </div>
          </div>

          {/* 캠페인 설명 */}
          <div className="grid grid-cols-2 gap-6 mb-6">
            <div className="bg-gray-100 p-6 rounded-lg">
              <h3 className="font-bold text-gray-800 mb-2">[{t.language === 'en' ? 'Text' : 'Text'}]</h3>
              <p className="text-sm text-gray-600 mb-4">
                {t.campaignDescription || '선택한 캠페인을 이하될 수 있는 정보'}
              </p>
              <div className="text-xs text-gray-500">
                <div>{t.language === 'en' ? 'Campaign Definition' : '캠페인 정의'}</div>
                <div>{t.language === 'en' ? 'Campaign Features' : '캠페인 특징정'}</div>
              </div>
            </div>
            
            <div className="bg-gray-100 p-6 rounded-lg">
              <h3 className="font-bold text-gray-800 mb-2">[{t.language === 'en' ? 'Image' : '이미지'}]</h3>
              <p className="text-sm text-gray-600 mb-4">
                {t.language === 'en' ? 'Campaign Exposure Area' : '캠페인 노출 영역'}<br />
                {t.language === 'en' ? 'Campaign Features' : '캠페인 특징'}
              </p>
              <div className="grid grid-cols-3 gap-2">
                <div className="w-16 h-16 bg-white border border-gray-300 rounded flex items-center justify-center">
                  <span className="text-xs text-gray-500">{t.language === 'en' ? 'Algorithm' : '알고리즘이'}</span>
                </div>
                <div className="w-16 h-16 bg-white border border-gray-300 rounded flex items-center justify-center">
                  <span className="text-xs text-gray-500">{t.language === 'en' ? 'Handles' : '알아서'}</span>
                </div>
                <div className="w-16 h-16 bg-white border border-gray-300 rounded flex items-center justify-center">
                  <span className="text-xs text-gray-500">{t.language === 'en' ? 'Exposure' : '노출해줘요'}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 캠페인 생성 */}
        <div className="mb-8">
          <h2 className="text-lg font-bold text-gray-800 mb-4 bg-gray-200 px-4 py-2">{t.campaignCreation || '캠페인 생성'}</h2>
          
          {/* 캠페인 복사등록 */}
          <div className="mb-6">
            <label className="block text-sm text-gray-600 mb-2">{t.language === 'en' ? 'Campaign Copy Registration' : '캠페인 복사등록'}</label>
            <select 
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={campaignGoal}
              onChange={(e) => setCampaignGoal(e.target.value)}
            >
              <option value="">{t.language === 'en' ? 'Select a campaign to copy' : '복사할 캠페인을 선택해 주세요'}</option>
              {campaignType === '수동' && (
                <>
                  <option value="MM Campaign">MM Campaign</option>
                </>
              )}
              {campaignType === '반자동' && (
                <>
                  <option value="AM Campaign">AM Campaign</option>
                </>
              )}
              {campaignType === '자동' && (
                <>
                  <option value="AA Campaign">AA Campaign</option>
                </>
              )}
            </select>
          </div>

          {/* 캠페인 이름 */}
          <div className="mb-6">
            <label className="block text-sm text-gray-600 mb-2">{t.campaignNameLabel || '캠페인 이름'}</label>
            <div className="relative">
              <input 
                type="text"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder={t.campaignNamePlaceholder || '자동으로 입력된 캠페인명이 default로 노출'}
                value={campaignName}
                onChange={(e) => setCampaignName(e.target.value)}
              />
              <span className="absolute right-4 top-3 text-sm text-gray-400">
                {t.language === 'en' ? '00/200 chars' : '00/200자'}
              </span>
            </div>
          </div>

          {/* 캠페인 기간 */}
          <div className="mb-6">
            <div className="flex items-center mb-2">
              <span className="text-sm text-gray-600 mr-2">{t.campaignPeriod || '캠페인 기간'}</span>
              <span className="text-blue-500 text-sm cursor-pointer">ⓘ</span>
            </div>
            
            <div className="flex items-center space-x-4 mb-4">
              <button 
                className={`px-4 py-2 rounded ${campaignPeriod === '계속운영' ? 'bg-blue-100 text-blue-800' : 'bg-gray-100'}`}
                onClick={() => setCampaignPeriod('계속운영')}
              >
                {t.continuousOperation || '계속운영'}
              </button>
              <button 
                className={`px-4 py-2 rounded ${campaignPeriod === '특정기간' ? 'bg-blue-100 text-blue-800' : 'bg-gray-100'}`}
                onClick={() => setCampaignPeriod('특정기간')}
              >
                {t.specificPeriod || '특정기간'}
              </button>
              <span className="text-sm text-gray-600">-</span>
              <select 
                className={`px-3 py-2 border rounded ${campaignPeriod === '계속운영' ? 'border-gray-200 bg-gray-100 text-gray-400 cursor-not-allowed' : 'border-gray-300'}`}
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                disabled={campaignPeriod === '계속운영'}
              >
                <option>26.09.24{t.language === 'en' ? '' : '일'}</option>
                <option>27.09.24{t.language === 'en' ? '' : '일'}</option>
                <option>28.09.24{t.language === 'en' ? '' : '일'}</option>
              </select>
              <select 
                className={`px-3 py-2 border rounded ${campaignPeriod === '계속운영' ? 'border-gray-200 bg-gray-100 text-gray-400 cursor-not-allowed' : 'border-gray-300'}`}
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                disabled={campaignPeriod === '계속운영'}
              >
                <option>29.09.24{t.language === 'en' ? '' : '일'}</option>
                <option>30.09.24{t.language === 'en' ? '' : '일'}</option>
                <option>01.10.24{t.language === 'en' ? '' : '일'}</option>
              </select>
              <label className={`flex items-center text-sm ${campaignPeriod === '계속운영' ? 'text-gray-400' : 'text-gray-600'}`}>
                {t.language === 'en' ? 'Specify exposure date/time' : '노출오일/시간 지정'}
              </label>
            </div>

            {/* 노출일정선택 - 只在Manual模式下显示 */}
            {campaignType === '수동' && (
              <div className="bg-gray-100 p-4 rounded-lg">
                <div className="flex items-center space-x-4 mb-4">
                  <span className="text-sm text-gray-600">{t.exposureScheduleSelection || '노출일정선택'}</span>
                  <div className="flex items-center space-x-2">
                    {getDayKeys().map((day, index) => (
                      <button
                        key={day}
                        className={`w-8 h-8 rounded text-sm ${
                          exposureSchedule[day] ? 'bg-blue-500 text-white' : 'bg-white text-gray-600 border border-gray-300'
                        }`}
                        onClick={() => handleScheduleChange(day)}
                      >
                        {getDayLabels()[index]}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <span className="text-sm text-gray-600">{t.exposureTimeSelection || '노출시간선택'}</span>
                  <span className="text-sm text-gray-600">{t.selectedDay || '선택 오일의'}</span>
                <select 
                  className="px-3 py-2 border border-gray-300 rounded"
                  value={exposureTime.start}
                  onChange={(e) => setExposureTime(prev => ({ ...prev, start: e.target.value }))}
                >
                  <option>08:00</option>
                  <option>09:00</option>
                  <option>10:00</option>
                </select>
                <select 
                  className="px-3 py-2 border border-gray-300 rounded"
                  value={exposureTime.end}
                  onChange={(e) => setExposureTime(prev => ({ ...prev, end: e.target.value }))}
                >
                    <option>18:00</option>
                    <option>19:00</option>
                    <option>20:00</option>
                  </select>
                  <span className="text-sm text-gray-600">{t.exposureTimeText || '광고를 노출합니다'}.</span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* 底部按钮 */}
        <div className="flex justify-end space-x-4 pt-6 border-t border-gray-200">
          <button className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
            {t.cancel || '취소'}
          </button>
          <button 
            className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
            onClick={() => {
              // 记录当前页面的所有选项与输入
              const campaignData = {
                campaignType,
                campaignName,
                campaignGoal,
                targetProducts,
                campaignPeriod,
                startDate,
                endDate,
                noEndDate,
                exposureSchedule,
                exposureTime
              };
              
              // 跳转到 Adgroup Creation 页面
              if (window.onPageChange) {
                window.onPageChange('adgroupCreation', campaignData);
              }
            }}
          >
            {t.nextStep || '다음 단계'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default CampaignCreation;
