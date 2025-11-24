import React from 'react';

function AdToolsSection({ t }) {
  const tools = [
    {
      title: t.adCreationTool,
      desc: t.adCreationToolDesc,
      bg: 'bg-yellow-100',
      icon: '📦'
    },
    {
      title: t.adOptimization,
      desc: t.adOptimizationDesc,
      bg: 'bg-blue-100',
      icon: '🔨'
    },
    {
      title: t.adReportTool,
      desc: t.adReportToolDesc,
      bg: 'bg-pink-100',
      icon: '📊'
    },
    {
      title: t.adAnalytics,
      desc: t.adAnalyticsDesc,
      bg: 'bg-green-100',
      icon: '💻'
    }
  ];

  return (
    <section className="p-6 m-6 bg-white rounded-lg shadow-sm">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">{t.toolsTitle}</h2>
        <p className="text-gray-600">{t.toolsSubtitle}</p>
      </div>
      
      <div className="grid grid-cols-4 gap-6">
        {tools.map((tool, index) => (
          <div key={index} className={`${tool.bg} p-6 rounded-lg text-center hover:shadow-md transition-shadow cursor-pointer`}>
            <div className="text-4xl mb-4">{tool.icon}</div>
            <h3 className="font-bold text-gray-800 mb-2">{tool.title}</h3>
            <p className="text-sm text-gray-600">{tool.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default AdToolsSection;
