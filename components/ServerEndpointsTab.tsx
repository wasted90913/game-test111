import React from 'react';
import { SERVER_ENDPOINTS } from '../constants';

export const ServerEndpointsTab: React.FC = () => {
  return (
    <div className="flex flex-col space-y-4">
      <h2 className="text-xl sm:text-2xl font-semibold text-gray-800 mb-2">Server Endpoints</h2>
      <p className="text-gray-600">
        This section lists the various server addresses, ports, and protocols revealed in the client-side files, crucial for mapping the network environment.
      </p>

      <div className="overflow-x-auto">
        <table className="min-w-full bg-white border border-gray-200 rounded-lg shadow-sm">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Name
              </th>
              <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Address
              </th>
              <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Port
              </th>
              <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Protocol
              </th>
              <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Purpose
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {SERVER_ENDPOINTS.map((endpoint, index) => (
              <tr key={index}>
                <td className="px-4 py-3 whitespace-nowrap text-sm font-medium text-gray-900">
                  {endpoint.name}
                </td>
                <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-700">
                  {endpoint.address}
                </td>
                <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-700">
                  {endpoint.port || 'N/A'}
                </td>
                <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-700">
                  {endpoint.protocol}
                </td>
                <td className="px-4 py-3 text-sm text-gray-700">
                  {endpoint.purpose}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};