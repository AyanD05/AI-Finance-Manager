import React from 'react';
import TotalGoalsCard from '../components/Goals/TotalGoalsCard';
import TotalTargetCard from '../components/Goals/TotalTargetCard';
import TotalSavedCard from '../components/Goals/TotalSavedCard';
import OverallProgressCard from '../components/Goals/OverallProgressCard';
import GoalCard from '../components/Goals/GoalCard';
import LaptopIcon from "@mui/icons-material/Laptop";
import SecurityIcon from "@mui/icons-material/Security";


const goals = [
    { target_amount: 100000, current_amount: 32000 },
    { target_amount: 200000, current_amount: 165000 },
    { target_amount: 150000, current_amount: 50000 },
    { target_amount: 300000, current_amount: 93000 }
];

const Goals = () => {
    return (
        <div className='p-8'>
            <div className="mb-8">
                <h1 className="text-3xl font-semibold text-gray-900">Savings Goals</h1>
                <p className="text-gray-500 mt-1">
                    Track and manage your financial goals
                </p>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-6">
                <TotalGoalsCard totalGoals={3} />
                <TotalTargetCard totalTarget={3} />
                <TotalSavedCard totalSaved={2} />
                <OverallProgressCard progress={5} />
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-2 gap-6 mt-6">
                <GoalCard
                    title="Emergency Fund"
                    icon={<SecurityIcon />}
                    target={200000}
                    current={165000}
                    estimatedMonths={4}
                />
                <GoalCard
                    title="Laptop Fund"
                    icon={<LaptopIcon />}
                    target={100000}
                    current={32000}
                    estimatedMonths={7}
                />
            </div>

        </div>
    )
}

export default Goals