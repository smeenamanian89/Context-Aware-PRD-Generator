import React, { useState, useCallback } from 'react';
import { PrdInputData, GeneratedPrd, DomainSampleData } from './types';
import { generatePrd } from './services/geminiService';
import InputSection from './components/InputSection';
import PRDDisplay from './components/PRDDisplay';
import { DOMAIN_SAMPLES } from './constants'; // Import DOMAIN_SAMPLES

const App: React.FC = () => {
  const [inputData, setInputData] = useState<PrdInputData>({
    ...DOMAIN_SAMPLES["Default Empty"], // Initialize with default empty sample
    competitorDataWeight: 50,
    userFeedbackWeight: 50,
    analyticsDataWeight: 50,
    pastPrdsWeight: 50,
  });
  const [selectedDomain, setSelectedDomain] = useState<string>('Default Empty');
  const [generatedPrd, setGeneratedPrd] = useState<GeneratedPrd | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const abortControllerRef = React.useRef<AbortController | null>(null);

  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement>) => {
    const { name, value, type } = e.target;
    setInputData(prev => ({
      ...prev,
      [name]: type === 'range' ? parseInt(value, 10) : value
    }));
  }, []);

  const handleDomainChange = useCallback((domainName: string) => {
    setSelectedDomain(domainName);
    const sampleData = DOMAIN_SAMPLES[domainName];
    if (sampleData) {
      // Update only the text inputs, keep the current weights
      setInputData(prev => ({
        ...prev,
        competitorData: sampleData.competitorData,
        userFeedback: sampleData.userFeedback,
        analyticsData: sampleData.analyticsData,
        pastPrds: sampleData.pastPrds,
        customPrompt: sampleData.customPrompt,
      }));
    }
  }, []);


  const handleGeneratePrd = useCallback(async () => {
    setError(null);
    setIsLoading(true);
    setGeneratedPrd(null); // Clear previous PRD

    abortControllerRef.current = new AbortController();
    const signal = abortControllerRef.current.signal;

    try {
      const prd = await generatePrd(inputData, signal);
      setGeneratedPrd(prd);
    } catch (err: any) {
      if (err.name === 'AbortError') {
        setError('PRD generation was aborted.');
      } else {
        console.error('Failed to generate PRD:', err);
        setError(err.message || 'An unexpected error occurred during PRD generation.');
      }
    } finally {
      setIsLoading(false);
      abortControllerRef.current = null;
    }
  }, [inputData]); // Only re-create if inputData changes

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center p-4 sm:p-6 md:p-8">
      <header className="w-full text-center py-6 bg-blue-600 text-white shadow-lg rounded-b-xl mb-8">
        <h1 className="text-4xl font-extrabold tracking-tight">Context-Aware PRD Generator</h1>
        <p className="mt-2 text-lg opacity-90">
          Automate Product Requirement Document generation with Gemini AI
        </p>
      </header>

      <main className="w-full max-w-8xl flex flex-col lg:flex-row gap-8 mb-8">
        <InputSection
          inputData={inputData}
          onInputChange={handleInputChange}
          onGenerate={handleGeneratePrd}
          isLoading={isLoading}
          selectedDomain={selectedDomain}
          onDomainChange={handleDomainChange}
        />

        <PRDDisplay prd={generatedPrd} />
      </main>

      {error && (
        <div className="fixed bottom-4 right-4 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-md shadow-lg" role="alert">
          <strong className="font-bold">Error!</strong>
          <span className="block sm:inline ml-2">{error}</span>
        </div>
      )}

      <footer className="w-full text-center py-4 text-gray-600 text-sm mt-8">
        Powered by Google Gemini AI
      </footer>
    </div>
  );
};

export default App;