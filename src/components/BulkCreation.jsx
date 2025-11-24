import React, { useState } from 'react';

function BulkCreation({ t }) {
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);

  // 示例文件数据
  const exampleFiles = [
    {
      id: 1,
      type: 'CPC',
      category: '등록',
      filename: '251101 빅스마이어젠을 1주차 캠페인 대량등록.xlsx',
      status: '요청완료',
      size: '',
      uploadTime: '2025.11.01 07:55:15'
    },
    {
      id: 2,
      type: 'CPC',
      category: '등록',
      filename: '251101 빅스마이어젠을 2주차 캠페인 대량등록.xlsx',
      status: '저장완료',
      size: '234건',
      errors: '18건',
      uploadTime: '2025.10.31 14:00:15'
    },
    {
      id: 3,
      type: 'CPC',
      category: '등록',
      filename: '251101 빅스마이어젠을 2주차 캠페인 대량등록.xlsx',
      status: '저장완료',
      size: '234건',
      errors: '18건',
      uploadTime: '2025.10.31 14:00:15'
    },
    {
      id: 4,
      type: 'CPC',
      category: '수정',
      filename: '251107 빅스마일영어 2주차 상품교체 대량수정.xlsx',
      status: '오류발생',
      size: '',
      errors: '',
      uploadTime: '2025.10.31 14:00:15'
    },
    {
      id: 5,
      type: 'CPC',
      category: '수정',
      filename: '251101 빅스마이어젠을 2주차 캠페인 대량등록.xlsx',
      status: '저장완료',
      size: '234건',
      errors: '18건',
      uploadTime: '2025.10.31 14:00:15'
    }
  ];

  const handleFileUpload = (event) => {
    const files = Array.from(event.target.files);
    setSelectedFiles(files);
    
    // 模拟上传进度
    setIsUploading(true);
    setUploadProgress(0);
    
    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsUploading(false);
          return 100;
        }
        return prev + 10;
      });
    }, 200);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case '요청완료':
        return 'text-blue-600';
      case '저장완료':
        return 'text-green-600';
      case '오류발생':
        return 'text-red-600';
      default:
        return 'text-gray-600';
    }
  };

  const getTypeColor = (type, category) => {
    if (type === 'CPC' && category === '수정') {
      return 'text-red-600';
    }
    return 'text-gray-800';
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        {/* 대량광고등록/수정 섹션 */}
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center mb-4">
            <span className="bg-gray-400 text-white px-3 py-1 rounded text-sm mr-4">
              {t.language === 'en' ? 'Bulk Ad Registration/Modification' : '대량광고등록/수정'}
            </span>
            <span className="bg-gray-300 text-gray-600 px-3 py-1 rounded text-sm">
              {t.language === 'en' ? 'Bulk Ad Tools' : '개별 광고등록'}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-8">
            {/* 왼쪽: Text 섹션 */}
            <div className="border border-gray-300 rounded-lg p-6">
              <h3 className="text-lg font-bold text-gray-800 mb-4">[Text]</h3>
              <div className="space-y-2 text-sm text-gray-600">
                <p>{t.language === 'en' ? 'Bulk Registration/Modification Process' : '대량등록/수정 프로세스'}</p>
                <p>{t.language === 'en' ? 'Features and usage guide' : '특징과 주요 특징 안내'}</p>
              </div>
            </div>

            {/* 오른쪽: 이미지 섹션 */}
            <div className="border border-gray-300 rounded-lg p-6">
              <h3 className="text-lg font-bold text-gray-800 mb-4">[이미지]</h3>
              <div className="space-y-4">
                <div className="text-sm text-gray-600 mb-4">
                  {t.language === 'en' ? 'Bulk Registration/Modification Process Guide' : '대량등록/수정 프로세스 안내'}
                </div>
                
                <div className="flex justify-between items-center">
                  <div className="text-center">
                    <div className="w-20 h-16 bg-gray-200 rounded-lg flex items-center justify-center mb-2">
                      <span className="text-gray-600 text-sm">Step1</span>
                    </div>
                    <div className="text-xs text-gray-600">
                      {t.language === 'en' ? 'Template Download' : '대량등록신청'}
                    </div>
                  </div>
                  
                  <div className="text-center">
                    <div className="w-20 h-16 bg-gray-200 rounded-lg flex items-center justify-center mb-2">
                      <span className="text-gray-600 text-sm">Step2</span>
                    </div>
                    <div className="text-xs text-gray-600">
                      {t.language === 'en' ? 'File Upload' : '대량등록처리'}
                    </div>
                  </div>
                  
                  <div className="text-center">
                    <div className="w-20 h-16 bg-gray-200 rounded-lg flex items-center justify-center mb-2">
                      <span className="text-gray-600 text-sm">Step3</span>
                    </div>
                    <div className="text-xs text-gray-600">
                      {t.language === 'en' ? 'Processing Complete' : '대량등록완료'}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 대량등록/수정 업로드 섹션 */}
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-bold text-gray-800 mb-4">
            {t.language === 'en' ? 'Bulk Registration/Modification Upload' : '대량등록/수정 업로드'}
          </h3>
          
          <div className="flex items-center space-x-4 mb-4">
            <span className="text-sm text-gray-600">
              {t.language === 'en' ? 'File Selection' : '파일선택'}
            </span>
            
            <div className="flex-1 max-w-md">
              <input
                type="file"
                accept=".xlsx,.xls"
                multiple
                onChange={handleFileUpload}
                className="hidden"
                id="file-upload"
              />
              <label
                htmlFor="file-upload"
                className="flex items-center px-4 py-2 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors"
              >
                <span className="text-sm text-gray-600">
                  {t.language === 'en' ? 'Please select a file to upload' : '파일을 선택해 주세요'}
                </span>
              </label>
            </div>
            
            <button className="bg-gray-500 text-white px-6 py-2 rounded-lg hover:bg-gray-600 transition-colors">
              {t.language === 'en' ? 'Upload' : '업로드'}
            </button>
            
            <button className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition-colors">
              {t.language === 'en' ? 'Download Template' : '대량등록 템플릿 다운로드'}
            </button>
          </div>

          {/* 업로드 진행률 */}
          {isUploading && (
            <div className="mb-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">
                  {t.language === 'en' ? 'Uploading...' : '업로드 중...'}
                </span>
                <span className="text-sm text-gray-600">{uploadProgress}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${uploadProgress}%` }}
                ></div>
              </div>
            </div>
          )}

          {/* 선택된 파일 목록 */}
          {selectedFiles.length > 0 && (
            <div className="mb-4">
              <h4 className="text-sm font-medium text-gray-700 mb-2">
                {t.language === 'en' ? 'Selected Files:' : '선택된 파일:'}
              </h4>
              <ul className="space-y-1">
                {selectedFiles.map((file, index) => (
                  <li key={index} className="text-sm text-gray-600">
                    {file.name} ({(file.size / 1024).toFixed(1)} KB)
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* 결과 확인 섹션 */}
        <div className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-gray-800">
              {t.language === 'en' ? 'Result Confirmation' : '결과 확인'}
            </h3>
            
            <div className="flex items-center space-x-4">
              <button className="bg-gray-400 text-white px-4 py-2 rounded text-sm">
                {t.language === 'en' ? 'Select All' : '선택삭제'}
              </button>
              <button className="bg-gray-500 text-white px-4 py-2 rounded text-sm">
                {t.language === 'en' ? 'Delete Selected' : '전체삭제'}
              </button>
              <button className="bg-gray-300 text-gray-600 px-4 py-2 rounded text-sm">
                {t.language === 'en' ? 'Refresh' : '새로고침'}
              </button>
            </div>
          </div>

          {/* 파일 목록 테이블 */}
          <div className="overflow-x-auto">
            <table className="w-full border border-gray-200">
              <thead className="bg-gray-100">
                <tr>
                  <th className="px-4 py-3 text-left border-r border-gray-200">
                    <input type="checkbox" />
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-700 border-r border-gray-200">
                    {t.language === 'en' ? 'Type' : '구분'}
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-700 border-r border-gray-200">
                    {t.language === 'en' ? 'Category' : '요청구분'}
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-700 border-r border-gray-200">
                    {t.language === 'en' ? 'Filename' : '파일명'}
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-700 border-r border-gray-200">
                    {t.language === 'en' ? 'Status' : '상태'}
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-700 border-r border-gray-200">
                    {t.language === 'en' ? 'Success' : '성공'}
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-700 border-r border-gray-200">
                    {t.language === 'en' ? 'Errors' : '실패'}
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">
                    {t.language === 'en' ? 'Upload Time' : '요청일시'}
                  </th>
                </tr>
              </thead>
              <tbody>
                {exampleFiles.map((file) => (
                  <tr key={file.id} className="border-t border-gray-200 hover:bg-gray-50">
                    <td className="px-4 py-3 border-r border-gray-200">
                      <input type="checkbox" />
                    </td>
                    <td className={`px-4 py-3 text-sm border-r border-gray-200 font-medium ${getTypeColor(file.type, file.category)}`}>
                      {file.type}
                    </td>
                    <td className="px-4 py-3 text-sm border-r border-gray-200">
                      {file.category}
                    </td>
                    <td className="px-4 py-3 text-sm border-r border-gray-200 text-blue-600 underline cursor-pointer hover:text-blue-800">
                      {file.filename}
                    </td>
                    <td className={`px-4 py-3 text-sm border-r border-gray-200 font-medium ${getStatusColor(file.status)}`}>
                      {file.status}
                    </td>
                    <td className="px-4 py-3 text-sm border-r border-gray-200">
                      {file.size && (
                        <span className="text-blue-600 underline cursor-pointer hover:text-blue-800">
                          {file.size}
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-sm border-r border-gray-200">
                      {file.errors && (
                        <span className="text-red-600 underline cursor-pointer hover:text-red-800">
                          {file.errors}
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-sm">
                      {file.uploadTime}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* 분页 */}
          <div className="flex justify-center mt-6">
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-600">◀ 1 ▶</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BulkCreation;
