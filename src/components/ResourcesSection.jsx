import React from 'react';

function ResourcesSection({ t }) {
  const resources = [
    { icon: '▶️', label: t.playVideo },
    { icon: '⭐', label: t.adGuide },
    { icon: '💬', label: t.tutorials },
    { icon: '❓', label: t.faq },
    { icon: '⭐', label: t.community },
    { icon: '💬', label: t.support }
  ];

  return (
    <section className="p-6 m-6 bg-white rounded-lg shadow-sm">
      <h2 className="text-2xl font-bold text-gray-800 text-center mb-8">{t.resourcesTitle}</h2>
      
      <div className="flex justify-center space-x-12">
        {resources.map((resource, index) => (
          <div key={index} className="text-center cursor-pointer hover:text-blue-500 transition-colors">
            <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mb-2 mx-auto hover:bg-blue-100 transition-colors">
              <span className="text-gray-600">{resource.icon}</span>
            </div>
            <span className="text-sm text-gray-700">{resource.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default ResourcesSection;
