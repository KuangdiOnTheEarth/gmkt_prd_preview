import React, { useState } from 'react';

function Sidebar({ t, onPageChange, currentPage, onAccountChange, currentAccount }) {
  const [expandedMenus, setExpandedMenus] = useState({});
  const [selectedAccount, setSelectedAccount] = useState('in_operation_seller');
  const [showAccountDropdown, setShowAccountDropdown] = useState(false);

  const accountOptions = [
    { key: 'new_seller', label: 'new_seller' },
    { key: 'in_operation_seller', label: 'in_operation_seller' },
    { key: 'stopped_seller', label: 'stopped_seller' }
  ];

  const toggleMenu = (menuKey) => {
    setExpandedMenus(prev => ({
      ...prev,
      [menuKey]: !prev[menuKey]
    }));
  };

  const toggleAccountDropdown = () => {
    setShowAccountDropdown(!showAccountDropdown);
  };

  const selectAccount = (account) => {
    setSelectedAccount(account.label);
    setShowAccountDropdown(false);
    if (onAccountChange) {
      onAccountChange(account.key);
    }
  };

  const handleMenuClick = (page) => {
    if (onPageChange) {
      onPageChange(page);
    }
  };

  const menuItems = [
    {
      key: 'adManagement',
      title: t.adManagementMenu,
      icon: '📢',
      hasSubmenu: false,
      directPage: 'campaign'
    },
    {
      key: 'reports',
      title: t.reports,
      icon: '📋',
      hasSubmenu: false,
      directPage: 'campaignReport'
    },
    {
      key: 'manageSettings',
      title: t.manageSettings || 'Manage Settings',
      icon: '📈',
      hasSubmenu: true,
      submenu: [
        { title: t.changeHistoryManagement || 'Change History Management', key: 'changeHistory' },
        { title: t.manageNotificationSettings || 'Manage Notification Settings', key: 'notificationSettings' }
      ]
    },
    {
      key: 'settings',
      title: t.settingsManagement,
      icon: '⚙️',
      hasSubmenu: true,
      submenu: []
    }
  ];

  // 所有菜单项都在顶部显示
  const topMenuItems = menuItems;

  return (
    <aside className="w-64 bg-white shadow-lg fixed left-0 top-16 bottom-0 overflow-y-auto">
      <div className="p-4">
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600">{t.accountId}</span>
            <div className="relative">
              <div 
                className="flex items-center space-x-1 cursor-pointer hover:bg-gray-50 px-2 py-1 rounded"
                onClick={toggleAccountDropdown}
              >
                <span className="text-sm text-gray-600">{selectedAccount}</span>
                <span className={`text-gray-400 transition-transform duration-200 ${
                  showAccountDropdown ? 'rotate-180' : ''
                }`}>▼</span>
              </div>
              
              {showAccountDropdown && (
                <div className="absolute right-0 top-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-50 min-w-[160px]">
                  {accountOptions.map((account) => (
                    <div
                      key={account.key}
                      className="px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 cursor-pointer first:rounded-t-lg last:rounded-b-lg"
                      onClick={() => selectAccount(account)}
                    >
                      {account.label}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
          <div className="mb-4">
            <div className="flex items-center justify-between mb-1">
              <span className="text-sm text-gray-600">{t.adStatus}</span>
              <span className={`text-sm font-medium ${
                (currentAccount || selectedAccount) === 'new_seller' 
                  ? 'text-gray-400' 
                  : (currentAccount || selectedAccount) === 'in_operation_seller' 
                    ? 'text-green-600' 
                    : 'text-red-500'
              }`}>
                {(currentAccount || selectedAccount) === 'new_seller' 
                  ? (t.language === 'en' ? 'UNOPERATED' : '미운영') 
                  : (currentAccount || selectedAccount) === 'in_operation_seller' 
                    ? (t.language === 'en' ? 'IN OPERATION' : '운영중') 
                    : (t.language === 'en' ? 'SUSPENDED' : '중단됨')
                }
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-gray-500">
                {t.language === 'en' ? 'Advertising Money' : '광고비'}
              </span>
              <span className={`text-sm font-medium ${
                (currentAccount || selectedAccount) === 'new_seller' 
                  ? 'text-gray-400' 
                  : (currentAccount || selectedAccount) === 'in_operation_seller' 
                    ? 'text-blue-600' 
                    : 'text-red-500'
              }`}>
                {(currentAccount || selectedAccount) === 'new_seller' 
                  ? '0' 
                  : (currentAccount || selectedAccount) === 'in_operation_seller' 
                    ? '2,000' 
                    : '0'
                }
              </span>
            </div>
          </div>
          <button 
            className="w-full bg-blue-500 text-white py-3 px-4 rounded-lg hover:bg-blue-600 transition-colors flex items-center justify-center"
            onClick={() => handleMenuClick('adRegistration')}
          >
            <span className="mr-2">+</span>
            {t.createAd}
          </button>
        </div>
        
        <nav className="flex flex-col h-full">
          {/* 顶部菜单项 */}
          <div className="space-y-1 flex-1">
            {topMenuItems.map((item) => (
              <div key={item.key}>
              <div 
                className="flex items-center justify-between p-3 hover:bg-gray-50 rounded cursor-pointer"
                onClick={() => {
                  if (item.hasSubmenu) {
                    toggleMenu(item.key);
                  } else if (item.directPage) {
                    handleMenuClick(item.directPage);
                  }
                }}
              >
                <div className="flex items-center space-x-3">
                  <span className="text-gray-500">{item.icon}</span>
                  <span className={`text-sm font-medium ${
                    currentPage === item.directPage 
                      ? 'text-blue-600' 
                      : 'text-gray-700'
                  }`}>{item.title}</span>
                </div>
                {item.hasSubmenu && (
                  <span className={`text-gray-400 transition-transform duration-200 ${
                    expandedMenus[item.key] ? 'rotate-180' : ''
                  }`}>
                    ▲
                  </span>
                )}
              </div>
                
                {item.hasSubmenu && expandedMenus[item.key] && (
                  <div className="ml-6 space-y-1 border-l border-gray-200 pl-4">
                    {item.submenu.map((subItem) => (
                      <div 
                        key={subItem.key}
                        className={`py-2 px-3 text-sm rounded cursor-pointer transition-colors ${
                          currentPage === subItem.key 
                            ? 'text-blue-600 bg-blue-50 font-medium' 
                            : 'text-gray-600 hover:text-blue-600 hover:bg-blue-50'
                        }`}
                        onClick={() => handleMenuClick(subItem.key)}
                      >
                        {subItem.title}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

        {/* 底部菜单区域 */}
        <div className="border-t border-gray-200 pt-4 mt-4 space-y-2">
          {/* 판매자 사이트 바로가기 */}
          <div className="p-3 hover:bg-gray-50 rounded cursor-pointer">
            <div className="flex items-center space-x-3">
              <span className="text-gray-500">🔗</span>
              <span className="text-sm font-medium text-gray-700">
                {t.language === 'en' ? 'Seller Site Shortcut' : '판매자 사이트 바로가기'}
              </span>
            </div>
            <div className="ml-6 mt-2 space-y-1">
              <div className="py-1 px-3 text-xs text-gray-600 hover:text-blue-600 cursor-pointer transition-colors">
                ESM PLUS <span className="text-gray-400">🔗</span>
              </div>
              <div className="py-1 px-3 text-xs text-gray-600 hover:text-blue-600 cursor-pointer transition-colors">
                {t.language === 'en' ? 'Partner Center' : '파트너센터'} <span className="text-gray-400">🔗</span>
              </div>
            </div>
          </div>

          {/* 의견 보내기 */}
          <div className="p-3 hover:bg-gray-50 rounded cursor-pointer">
            <div className="flex items-center space-x-3">
              <span className="text-gray-500">💬</span>
              <span className="text-sm font-medium text-gray-700">
                {t.language === 'en' ? 'Send Feedback' : '의견 보내기'}
              </span>
            </div>
          </div>
        </div>
        </nav>
      </div>
    </aside>
  );
}

export default Sidebar;
