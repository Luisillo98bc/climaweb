import React from 'react';

const WeatherCard = ({ title, value, unit, icon: Icon, color }) => {
    return (
        <div className={`bg-white p-6 rounded-2xl shadow-lg border-l-4 ${color} hover:shadow-xl transition-shadow duration-300`}>
            <div className="flex items-center justify-between">
                <div>
                    <p className="text-gray-500 text-sm font-medium uppercase tracking-wider">{title}</p>
                    <div className="flex items-baseline mt-2">
                        <h3 className="text-3xl font-bold text-gray-800">{value ?? '--'}</h3>
                        <span className="ml-1 text-gray-500 font-medium">{unit}</span>
                    </div>
                </div>
                <div className={`p-3 rounded-full bg-opacity-10 ${color.replace('border-', 'bg-')}`}>
                    {Icon && <Icon className={`w-8 h-8 ${color.replace('border-', 'text-')}`} />}
                </div>
            </div>
        </div>
    );
};

export default WeatherCard;
