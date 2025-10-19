// src/components/LoadingSpinner.js
import React from 'react';
import { Loader } from 'lucide-react';

export default function LoadingSpinner() {
  return (
    <div className="flex items-center justify-center py-12">
      <div className="text-center">
        <Loader className="w-8 h-8 text-blue-500 animate-spin mx-auto mb-4" />
        <p className="text-gray-600">Loading companies...</p>
      </div>
    </div>
  );
}