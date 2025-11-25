import React, { useState } from 'react';
import { MAIN_IDS, SUB_IDS } from '../constants';

export const CommandIdLookupTab: React.FC = () => {
  const [showMainIds, setShowMainIds] = useState(true);
  const [showSubIds, setShowSubIds] = useState(true);

  return (
    <div className="flex flex-col space-y-6">
      <h2 className="text-xl sm:text-2xl font-semibold text-gray-800">Command ID Lookup</h2>
      <p className="text-gray-600">
        This section provides crucial context for understanding and forging game messages by mapping the Main IDs (MDM) and Sub IDs (SUB) found in the client's source files.
      </p>

      {/* Main IDs */}
      <div className="bg-gray-50 p-4 rounded-lg shadow-sm">
        <button
          onClick={() => setShowMainIds(!showMainIds)}
          className="w-full text-left font-semibold text-lg py-2 flex justify-between items-center text-gray-800 hover:text-blue-600"
        >
          Main IDs (MDM) - High-Level Category
          <span className="text-xl">{showMainIds ? '−' : '+'}</span>
        </button>
        {showMainIds && (
          <div className="overflow-x-auto mt-4">
            <table className="min-w-full bg-white border border-gray-200 rounded-lg">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    ID
                  </th>
                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Name
                  </th>
                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Purpose
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {MAIN_IDS.map((mainId) => (
                  <tr key={mainId.id}>
                    <td className="px-4 py-3 whitespace-nowrap text-sm font-medium text-gray-900">
                      {mainId.id}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-700">
                      {mainId.name}
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-700">
                      {mainId.purpose}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Sub IDs */}
      <div className="bg-gray-50 p-4 rounded-lg shadow-sm">
        <button
          onClick={() => setShowSubIds(!showSubIds)}
          className="w-full text-left font-semibold text-lg py-2 flex justify-between items-center text-gray-800 hover:text-blue-600"
        >
          Sub IDs (SUB) - Specific Action/Message
          <span className="text-xl">{showSubIds ? '−' : '+'}</span>
        </button>
        {showSubIds && (
          <div className="overflow-x-auto mt-4">
            <table className="min-w-full bg-white border border-gray-200 rounded-lg">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    ID
                  </th>
                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Name
                  </th>
                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Context (Main ID)
                  </th>
                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Purpose/Description
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {SUB_IDS.map((subId) => (
                  <tr key={subId.id}>
                    <td className="px-4 py-3 whitespace-nowrap text-sm font-medium text-gray-900">
                      {subId.id}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-700">
                      {subId.name}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-700">
                      {subId.context || 'N/A'}
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-700">
                      {subId.purpose}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};