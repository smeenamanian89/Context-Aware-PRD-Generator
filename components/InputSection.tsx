import React from 'react';
import { PrdInputData } from '../types';
import { DOMAIN_SAMPLES } from '../constants'; // Import DOMAIN_SAMPLES

interface InputSectionProps {
  inputData: PrdInputData;
  onInputChange: (e: React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement>) => void;
  onGenerate: () => void;
  isLoading: boolean;
  selectedDomain: string;
  onDomainChange: (domainName: string) => void;
}

const InputSection: React.FC<InputSectionProps> = ({
  inputData,
  onInputChange,
  onGenerate,
  isLoading,
  selectedDomain,
  onDomainChange,
}) => {
  return (
    <div className="w-full lg:w-1/2 p-4 md:p-6 bg-white shadow-lg rounded-lg flex flex-col gap-4">
      <h2 className="text-2xl font-bold text-blue-700 mb-4">Provide Inputs for PRD Generation</h2>

      <div className="flex flex-col gap-2 mb-4">
        <label htmlFor="domainSelector" className="font-semibold text-gray-700">
          Select Sample Domain:
        </label>
        <select
          id="domainSelector"
          name="domainSelector"
          value={selectedDomain}
          onChange={(e) => onDomainChange(e.target.value)}
          className="w-full p-3 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 transition duration-150 ease-in-out"
          aria-label="Select Sample Domain"
        >
          {Object.keys(DOMAIN_SAMPLES).map((domain) => (
            <option key={domain} value={domain}>
              {domain}
            </option>
          ))}
        </select>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="competitorData" className="font-semibold text-gray-700">
          Competitor Feature Data
        </label>
        <textarea
          id="competitorData"
          name="competitorData"
          value={inputData.competitorData}
          onChange={onInputChange}
          rows={5}
          className="w-full p-3 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 transition duration-150 ease-in-out resize-y"
          placeholder="Paste competitor product feature lists, strategies, or market analysis here..."
          aria-label="Competitor Feature Data"
        ></textarea>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="userFeedback" className="font-semibold text-gray-700">
          User Feedback Transcripts
        </label>
        <textarea
          id="userFeedback"
          name="userFeedback"
          value={inputData.userFeedback}
          onChange={onInputChange}
          rows={5}
          className="w-full p-3 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 transition duration-150 ease-in-out resize-y"
          placeholder="Include user interview summaries, survey results, support tickets, or app store reviews..."
          aria-label="User Feedback Transcripts"
        ></textarea>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="analyticsData" className="font-semibold text-gray-700">
          Analytics Dashboards Data
        </label>
        <textarea
          id="analyticsData"
          name="analyticsData"
          value={inputData.analyticsData}
          onChange={onInputChange}
          rows={5}
          className="w-full p-3 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 transition duration-150 ease-in-out resize-y"
          placeholder="Summarize key metrics, user flows, conversion rates, or performance data..."
          aria-label="Analytics Dashboards Data"
        ></textarea>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="pastPrds" className="font-semibold text-gray-700">
          Past PRDs / Product Documentation
        </label>
        <textarea
          id="pastPrds"
          name="pastPrds"
          value={inputData.pastPrds}
          onChange={onInputChange}
          rows={5}
          className="w-full p-3 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 transition duration-150 ease-in-out resize-y"
          placeholder="Reference previous PRDs, design documents, or product specifications for context..."
          aria-label="Past PRDs / Product Documentation"
        ></textarea>
      </div>

      <div className="border-t border-gray-200 pt-4 mt-4">
        <h3 className="text-xl font-bold text-blue-700 mb-4">Input Source Weighting (0-100)</h3>
        <p className="text-sm text-gray-600 mb-4">Adjust these sliders to influence how much each source impacts the calculated "Business Impact Score" of features.</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex flex-col gap-2">
            <label htmlFor="competitorDataWeight" className="font-semibold text-gray-700">
              Competitor Data: <span className="text-blue-600">{inputData.competitorDataWeight}</span>
            </label>
            <input
              type="range"
              id="competitorDataWeight"
              name="competitorDataWeight"
              min="0"
              max="100"
              step="10"
              value={inputData.competitorDataWeight}
              onChange={onInputChange}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer range-sm dark:bg-gray-700 accent-blue-600"
              aria-label="Weight for Competitor Data"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="userFeedbackWeight" className="font-semibold text-gray-700">
              User Feedback: <span className="text-blue-600">{inputData.userFeedbackWeight}</span>
            </label>
            <input
              type="range"
              id="userFeedbackWeight"
              name="userFeedbackWeight"
              min="0"
              max="100"
              step="10"
              value={inputData.userFeedbackWeight}
              onChange={onInputChange}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer range-sm dark:bg-gray-700 accent-blue-600"
              aria-label="Weight for User Feedback"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="analyticsDataWeight" className="font-semibold text-gray-700">
              Analytics Data: <span className="text-blue-600">{inputData.analyticsDataWeight}</span>
            </label>
            <input
              type="range"
              id="analyticsDataWeight"
              name="analyticsDataWeight"
              min="0"
              max="100"
              step="10"
              value={inputData.analyticsDataWeight}
              onChange={onInputChange}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer range-sm dark:bg-gray-700 accent-blue-600"
              aria-label="Weight for Analytics Data"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="pastPrdsWeight" className="font-semibold text-gray-700">
              Past PRDs: <span className="text-blue-600">{inputData.pastPrdsWeight}</span>
            </label>
            <input
              type="range"
              id="pastPrdsWeight"
              name="pastPrdsWeight"
              min="0"
              max="100"
              step="10"
              value={inputData.pastPrdsWeight}
              onChange={onInputChange}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer range-sm dark:bg-gray-700 accent-blue-600"
              aria-label="Weight for Past PRDs"
            />
          </div>
        </div>
      </div>


      <div className="flex flex-col gap-2 sticky bottom-0 bg-white pt-4 -mx-4 md:-mx-6 px-4 md:px-6 border-t border-gray-200">
        <label htmlFor="customPrompt" className="font-semibold text-gray-700">
          Your Specific Prompt
        </label>
        <textarea
          id="customPrompt"
          name="customPrompt"
          value={inputData.customPrompt}
          onChange={onInputChange}
          rows={3}
          className="w-full p-3 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 transition duration-150 ease-in-out resize-y"
          placeholder="e.g., Generate a prioritized PRD with business impact scores, user stories, acceptance criteria, and potential KPIs for each feature. Highlight risks and dependencies automatically."
          aria-label="Your Specific Prompt"
          required
        ></textarea>
        <button
          onClick={onGenerate}
          disabled={isLoading || !inputData.customPrompt.trim()}
          className={`w-full py-3 px-6 rounded-md text-lg font-bold text-white transition duration-200 ease-in-out
            ${isLoading
              ? 'bg-blue-400 cursor-not-allowed'
              : 'bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50'
            }`}
          aria-live="polite"
        >
          {isLoading ? (
            <div className="flex items-center justify-center">
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Generating PRD...
            </div>
          ) : (
            'Generate PRD'
          )}
        </button>
      </div>
    </div>
  );
};

export default InputSection;