import React, { useRef, useState } from 'react';
import { GeneratedPrd, PrdFeature } from '../types';

interface PRDDisplayProps {
  prd: GeneratedPrd | null;
}

// Declare html2pdf as a global variable to avoid TypeScript errors
declare const html2pdf: any;

const FeatureCard: React.FC<{ feature: PrdFeature }> = ({ feature }) => (
  <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200 mb-6">
    <h3 className="text-xl font-bold text-gray-800 mb-2">{feature.featureName}</h3>
    <p className="text-gray-700 mb-4">{feature.description}</p>

    <div className="mb-4">
      <span className="inline-flex items-center rounded-full bg-green-100 px-3 py-1 text-sm font-medium text-green-800">
        Business Impact: {feature.businessImpactScore}/10
      </span>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div>
        <h4 className="font-semibold text-gray-700 mb-2">User Stories:</h4>
        <ul className="list-disc list-inside text-gray-600 space-y-1">
          {feature.userStories.map((story, i) => (
            <li key={i}>{story}</li>
          ))}
        </ul>
      </div>
      <div>
        <h4 className="font-semibold text-gray-700 mb-2">Acceptance Criteria:</h4>
        <ul className="list-disc list-inside text-gray-600 space-y-1">
          {feature.acceptanceCriteria.map((criteria, i) => (
            <li key={i}>{criteria}</li>
          ))}
        </ul>
      </div>
      <div>
        <h4 className="font-semibold text-gray-700 mb-2">Potential KPIs:</h4>
        <ul className="list-disc list-inside text-gray-600 space-y-1">
          {feature.potentialKpis.map((kpi, i) => (
            <li key={i}>{kpi}</li>
          ))}
        </ul>
      </div>
      <div>
        <h4 className="font-semibold text-gray-700 mb-2">Risks:</h4>
        <ul className="list-disc list-inside text-red-700 space-y-1">
          {feature.risks.length > 0 ? (
            feature.risks.map((risk, i) => <li key={i}>{risk}</li>)
          ) : (
            <li className="text-gray-500">No specific risks identified.</li>
          )}
        </ul>
      </div>
      <div>
        <h4 className="font-semibold text-gray-700 mb-2">Dependencies:</h4>
        <ul className="list-disc list-inside text-yellow-700 space-y-1">
          {feature.dependencies.length > 0 ? (
            feature.dependencies.map((dep, i) => <li key={i}>{dep}</li>)
          ) : (
            <li className="text-gray-500">No specific dependencies identified.</li>
          )}
        </ul>
      </div>
    </div>
  </div>
);

const PRDDisplay: React.FC<PRDDisplayProps> = ({ prd }) => {
  const prdContentRef = useRef<HTMLDivElement>(null);
  const [isExporting, setIsExporting] = useState<boolean>(false);

  const handleExportToPdf = async () => {
    if (prdContentRef.current) {
      setIsExporting(true);
      try {
        await html2pdf().from(prdContentRef.current).set({
          margin: [0.5, 0.5, 0.5, 0.5], // Top, Left, Bottom, Right margin in inches
          filename: 'Product_Requirements_Document.pdf',
          image: { type: 'jpeg', quality: 0.98 },
          html2canvas: { scale: 2, logging: true, dpi: 192, letterRendering: true },
          jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
        }).save();
      } catch (error) {
        console.error('Error exporting PRD to PDF:', error);
        alert('Failed to export PRD to PDF. Please try again.');
      } finally {
        setIsExporting(false);
      }
    }
  };

  if (!prd) {
    return (
      <div className="w-full lg:w-1/2 p-4 md:p-6 bg-white shadow-lg rounded-lg text-gray-600 flex items-center justify-center min-h-[300px]">
        <p className="text-center text-lg">Your generated PRD will appear here.</p>
      </div>
    );
  }

  return (
    <div className="w-full lg:w-1/2 p-4 md:p-6 bg-white shadow-lg rounded-lg">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-3xl font-extrabold text-blue-800">{prd.title}</h1>
        <button
          onClick={handleExportToPdf}
          disabled={!prd || isExporting}
          className={`py-2 px-4 rounded-md text-sm font-bold text-white transition duration-200 ease-in-out
            ${isExporting
              ? 'bg-blue-400 cursor-not-allowed'
              : 'bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50'
            }`}
          aria-live="polite"
        >
          {isExporting ? (
            <div className="flex items-center justify-center">
              <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Exporting...
            </div>
          ) : (
            'Export to PDF'
          )}
        </button>
      </div>

      <div ref={prdContentRef} className="prd-content-for-pdf">
        <p className="text-gray-700 mb-6 leading-relaxed">{prd.introduction}</p>

        <h2 className="text-2xl font-bold text-blue-700 mb-4">Features</h2>
        <div className="space-y-6">
          {prd.features
            .sort((a, b) => b.businessImpactScore - a.businessImpactScore) // Sort by impact score
            .map((feature, index) => (
              <FeatureCard key={index} feature={feature} />
            ))}
        </div>

        <h2 className="text-2xl font-bold text-blue-700 mt-8 mb-4">Summary of Risks and Dependencies</h2>
        <p className="text-gray-700 mb-6 leading-relaxed bg-red-50 p-4 rounded-md border border-red-200">
          {prd.summaryOfRisksAndDependencies}
        </p>

        <h2 className="text-2xl font-bold text-blue-700 mt-8 mb-4">Conclusion</h2>
        <p className="text-gray-700 leading-relaxed">{prd.conclusion}</p>
      </div>
    </div>
  );
};

export default PRDDisplay;