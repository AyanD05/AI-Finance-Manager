import React from 'react';
import AIAdvisor from '../components/AI/AIAdvisor';
const AI = () => {
    return (
        <div className="p-8">
            <div className="mb-8">
                <h1 className="text-3xl font-semibold text-gray-900">AI Financial Advisor</h1>
                <p className="text-gray-500 mt-1">
                    Get personalized financial advice powered by AI
                </p>
            </div>
            <AIAdvisor/>
        </div>
    )
}

export default AI;