import React from 'react'
import GenerateReportCard from '../components/Reports/GenerateReportCard';

const Report = () => {
    return (
        <div className="p-8">
            <div className="mb-8">
                <h1 className="text-3xl font-semibold text-gray-900">Reports</h1>
                <p className="text-gray-500 mt-1">
                    Generate and download financial reports
                </p>
            </div>
            <GenerateReportCard />
        </div>
    )
}

export default Report;