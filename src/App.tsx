import React from 'react';
import ContributionDashboard from './components/ContributionDashboard';
import { CalendarDays } from 'lucide-react';

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <div className="flex items-center">
            <CalendarDays className="h-8 w-8 text-[#0969da] mr-2" />
            <h1 className="text-xl font-bold text-gray-900">GitHub Contribution Graph</h1>
          </div>
          <div className="text-sm text-gray-500">
            Implementation Reference
          </div>
        </div>
      </header>
      
      <main className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <ContributionDashboard />
        
        <div className="mt-12 bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
          <h2 className="text-lg font-semibold mb-4">Implementation Notes</h2>
          <p className="mb-4 text-gray-700">
            This is a React implementation of GitHub's contribution graph. It generates realistic activity 
            patterns with varying levels of contributions throughout the year.
          </p>
          <p className="mb-4 text-gray-700">
            Key features include:
          </p>
          <ul className="list-disc pl-6 mb-4 text-gray-700 space-y-2">
            <li>Accurate GitHub-style grid layout</li>
            <li>Color-coded contribution levels</li>
            <li>Tooltips showing detailed contribution information</li>
            <li>Month and day of week labels</li>
            <li>Year selection and activity summary</li>
            <li>Realistic data generation with activity patterns</li>
          </ul>
          <p className="text-gray-700">
            The implementation uses React components with TypeScript for type safety and follows
            best practices for component composition and state management.
          </p>
        </div>
      </main>
      
      <footer className="bg-white border-t border-gray-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
          <p className="text-center text-gray-500 text-sm">
            This implementation is for reference purposes only. GitHub® is a registered trademark of GitHub, Inc.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;