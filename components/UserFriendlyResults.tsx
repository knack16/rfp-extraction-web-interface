import React from 'react';
import { AnalysisResult } from '../types';

interface UserFriendlyResultsProps {
  result: AnalysisResult;
}

const UserFriendlyResults: React.FC<UserFriendlyResultsProps> = ({ result }) => {
  const formatCurrency = (amount: number | null) => {
    if (!amount) return 'Not specified';
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  const formatDate = (dateString: string | null) => {
    if (!dateString) return 'Not specified';
    try {
      return new Date(dateString).toLocaleDateString('en-IN', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
    } catch {
      return dateString;
    }
  };

  const formatList = (items: string[]) => {
    if (!items || items.length === 0) return 'Not specified';
    return items;
  };

  return (
    <div className="space-y-6">
      {/* General Information Section */}
      <div className="bg-gradient-to-r from-blue-900/30 to-blue-800/30 rounded-xl p-6 border border-blue-700/50">
        <h3 className="text-xl font-bold text-blue-300 mb-4 flex items-center">
          <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          General Information
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-gray-800/50 rounded-lg p-4">
            <h4 className="text-sm font-semibold text-gray-400 mb-2">Bid Submission Date</h4>
            <p className="text-gray-200">{formatDate(result.general_info.bid_submission_date)}</p>
          </div>
          <div className="bg-gray-800/50 rounded-lg p-4">
            <h4 className="text-sm font-semibold text-gray-400 mb-2">Pre-Bid Meeting Date</h4>
            <p className="text-gray-200">{formatDate(result.general_info.pre_bid_meeting_date)}</p>
          </div>
          <div className="bg-gray-800/50 rounded-lg p-4">
            <h4 className="text-sm font-semibold text-gray-400 mb-2">EMD Value</h4>
            <p className="text-green-400 font-semibold">{formatCurrency(result.general_info.emd_value_in_inr)}</p>
          </div>
          <div className="bg-gray-800/50 rounded-lg p-4">
            <h4 className="text-sm font-semibold text-gray-400 mb-2">Estimated Bid Value</h4>
            <p className="text-green-400 font-semibold">{formatCurrency(result.general_info.bid_value_in_inr)}</p>
          </div>
        </div>
      </div>

      {/* Scope of Work Section */}
      <div className="bg-gradient-to-r from-purple-900/30 to-purple-800/30 rounded-xl p-6 border border-purple-700/50">
        <h3 className="text-xl font-bold text-purple-300 mb-4 flex items-center">
          <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
          </svg>
          Scope of Work
        </h3>
        <div className="space-y-4">
          <div className="bg-gray-800/50 rounded-lg p-4">
            <h4 className="text-sm font-semibold text-gray-400 mb-2">Brief Overview</h4>
            <p className="text-gray-200 leading-relaxed">{result.brief_scope_of_work || 'Not specified'}</p>
          </div>
          <div className="bg-gray-800/50 rounded-lg p-4">
            <h4 className="text-sm font-semibold text-gray-400 mb-2">Security Scope</h4>
            <p className="text-gray-200 leading-relaxed">{result.security_scope_of_work || 'Not specified'}</p>
          </div>
          <div className="bg-gray-800/50 rounded-lg p-4">
            <h4 className="text-sm font-semibold text-gray-400 mb-2">Deployment Model</h4>
            <span className={`inline-flex px-3 py-1 rounded-full text-sm font-medium ${
              result.deployment_model === 'onsite' ? 'bg-blue-900/50 text-blue-300' :
              result.deployment_model === 'remote' ? 'bg-green-900/50 text-green-300' :
              result.deployment_model === 'hybrid' ? 'bg-yellow-900/50 text-yellow-300' :
              'bg-gray-700/50 text-gray-300'
            }`}>
              {result.deployment_model.charAt(0).toUpperCase() + result.deployment_model.slice(1)}
            </span>
          </div>
        </div>
      </div>

      {/* Requirements Section */}
      <div className="bg-gradient-to-r from-green-900/30 to-green-800/30 rounded-xl p-6 border border-green-700/50">
        <h3 className="text-xl font-bold text-green-300 mb-4 flex items-center">
          <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Requirements
        </h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="bg-gray-800/50 rounded-lg p-4">
            <h4 className="text-sm font-semibold text-gray-400 mb-3">Manpower Expectations</h4>
            <p className="text-gray-200 leading-relaxed">{result.manpower_expectation || 'Not specified'}</p>
          </div>
          <div className="bg-gray-800/50 rounded-lg p-4">
            <h4 className="text-sm font-semibold text-gray-400 mb-3">Compliance Requirements</h4>
            <div className="space-y-2">
              {formatList(result.compliance_requirement).length > 0 && Array.isArray(formatList(result.compliance_requirement)) ? (
                formatList(result.compliance_requirement).map((req, index) => (
                  <div key={index} className="flex items-center text-gray-200">
                    <svg className="w-4 h-4 mr-2 text-green-400 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span className="text-sm">{req}</span>
                  </div>
                ))
              ) : (
                <p className="text-gray-400 text-sm">Not specified</p>
              )}
            </div>
          </div>
          <div className="bg-gray-800/50 rounded-lg p-4 lg:col-span-2">
            <h4 className="text-sm font-semibold text-gray-400 mb-3">Audit & Certifications</h4>
            <div className="flex flex-wrap gap-2">
              {formatList(result.audit_certifications).length > 0 && Array.isArray(formatList(result.audit_certifications)) ? (
                formatList(result.audit_certifications).map((cert, index) => (
                  <span key={index} className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-900/50 text-blue-300 border border-blue-700/50">
                    <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    {cert}
                  </span>
                ))
              ) : (
                <p className="text-gray-400 text-sm">Not specified</p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Terms & Conditions Section */}
      <div className="bg-gradient-to-r from-orange-900/30 to-orange-800/30 rounded-xl p-6 border border-orange-700/50">
        <h3 className="text-xl font-bold text-orange-300 mb-4 flex items-center">
          <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
          </svg>
          Terms & Conditions
        </h3>
        <div className="space-y-4">
          <div className="bg-gray-800/50 rounded-lg p-4">
            <h4 className="text-sm font-semibold text-gray-400 mb-2">SLA & Penalties</h4>
            <p className="text-gray-200 leading-relaxed">{result.sla_and_penalties || 'Not specified'}</p>
          </div>
          <div className="bg-gray-800/50 rounded-lg p-4">
            <h4 className="text-sm font-semibold text-gray-400 mb-2">Payment Terms</h4>
            <p className="text-gray-200 leading-relaxed">{result.payment_terms || 'Not specified'}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserFriendlyResults;