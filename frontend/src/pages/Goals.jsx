import React, { useEffect, useMemo, useState } from 'react';
import TotalGoalsCard from '../components/Goals/TotalGoalsCard';
import TotalTargetCard from '../components/Goals/TotalTargetCard';
import TotalSavedCard from '../components/Goals/TotalSavedCard';
import OverallProgressCard from '../components/Goals/OverallProgressCard';
import GoalCard from '../components/Goals/GoalCard';
import LaptopIcon from "@mui/icons-material/Laptop";
import SecurityIcon from "@mui/icons-material/Security";
import { getGoals } from "../api/goalsApi";


const Goals = () => {
    const [goals, setGoals] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchGoals = async () => {
            try {
                setLoading(true);
                const res = await getGoals();
                const data = Array.isArray(res.data) ? res.data : [];

                const mapped = data.map((goal, index) => {
                    const baseCurrent =
                        goal.target && goal.target > 0
                            ? goal.target * 0.3
                            : 0;

                    return {
                        id: goal.id || index,
                        title: goal.name || `Goal ${index + 1}`,
                        target: goal.target || 0,
                        current: baseCurrent,
                        estimatedMonths: 6
                    };
                });

                if (mapped.length === 0) {
                    const fallback = [
                        {
                            id: "emergency",
                            title: "Emergency Fund",
                            target: 200000,
                            current: 165000,
                            estimatedMonths: 4
                        },
                        {
                            id: "laptop",
                            title: "Laptop Fund",
                            target: 100000,
                            current: 32000,
                            estimatedMonths: 7
                        }
                    ];
                    setGoals(fallback);
                } else {
                    setGoals(mapped);
                }
            } catch (err) {
                console.error("Failed to fetch goals", err);
                setError(err.message || "Failed to load");
                setGoals([
                    {
                        id: "emergency",
                        title: "Emergency Fund",
                        target: 200000,
                        current: 165000,
                        estimatedMonths: 4
                    },
                    {
                        id: "laptop",
                        title: "Laptop Fund",
                        target: 100000,
                        current: 32000,
                        estimatedMonths: 7
                    }
                ]);
            } finally {
                setLoading(false);
            }
        };

        fetchGoals();
    }, []);

    const totals = useMemo(() => {
        if (goals.length === 0) {
            return {
                totalGoals: 0,
                totalTarget: 0,
                totalSaved: 0,
                progress: 0
            };
        }

        const totalTarget = goals.reduce((sum, g) => sum + (g.target || 0), 0);
        const totalSaved = goals.reduce((sum, g) => sum + (g.current || 0), 0);
        const progress =
            totalTarget > 0 ? Math.round((totalSaved / totalTarget) * 100) : 0;

        return {
            totalGoals: goals.length,
            totalTarget,
            totalSaved,
            progress
        };
    }, [goals]);

    const handleAddMoney = (goalId, amount) => {
        setGoals((prev) =>
            prev.map((g) =>
                g.id === goalId
                    ? { ...g, current: (g.current || 0) + amount }
                    : g
            )
        );
    };

    return (
        <div className='p-8'>
            <div className="mb-8">
                <h1 className="text-3xl font-semibold text-gray-900">Savings Goals</h1>
                <p className="text-gray-500 mt-1">
                    Track and manage your financial goals
                </p>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-6">
                <TotalGoalsCard totalGoals={totals.totalGoals} />
                <TotalTargetCard totalTarget={totals.totalTarget} />
                <TotalSavedCard totalSaved={totals.totalSaved} />
                <OverallProgressCard progress={totals.progress} />
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-2 gap-6 mt-6">
                {goals.map((goal, index) => (
                    <GoalCard
                        key={goal.id}
                        title={goal.title}
                        icon={index === 0 ? <SecurityIcon /> : <LaptopIcon />}
                        target={goal.target}
                        current={goal.current}
                        estimatedMonths={goal.estimatedMonths}
                        onAddMoney={(amount) => handleAddMoney(goal.id, amount)}
                        onEdit={() => { }}
                        onDelete={() => { }}
                    />
                ))}
            </div>

        </div>
    )
}

export default Goals