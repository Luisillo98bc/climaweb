import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Cloud, Droplets, Wind, Thermometer, Sun, Umbrella, Gauge, Snowflake } from 'lucide-react';
import WeatherCard from './WeatherCard';
import WeatherTable from './WeatherTable';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { format } from 'date-fns';

const Dashboard = () => {
    const [data, setData] = useState([]);
    const [latest, setLatest] = useState(null);
    const [loading, setLoading] = useState(true);

    const fetchData = async () => {
        try {
            const response = await axios.get('http://localhost:3000/api/weather');
            setData(response.data);
            if (response.data.length > 0) {
                setLatest(response.data[0]);
            }
            setLoading(false);
        } catch (error) {
            console.error('Error fetching data:', error);
            setLoading(false);
            // Fallback for demo if API isn't running or returns empty
            if (data.length === 0) {
                // Optional: Add mock data here if desired for preview
            }
        }
    };

    useEffect(() => {
        fetchData();
        const interval = setInterval(fetchData, 5000);
        return () => clearInterval(interval);
    }, []);

    if (loading) {
        return <div className="flex h-screen items-center justify-center bg-gray-100">
            <div className="text-2xl font-bold text-gray-500 animate-pulse">Cargando datos...</div>
        </div>;
    }

    const chartData = data.length > 0 ? data.slice().reverse() : [];

    return (
        <div className="min-h-screen bg-gray-100 p-8">
            <div className="max-w-7xl mx-auto space-y-8">

                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-center bg-white p-6 rounded-2xl shadow-sm">
                    <div>
                        <h1 className="text-3xl font-extrabold text-gray-800 tracking-tight">Estación Meteorológica</h1>
                        <p className="text-gray-500 mt-1">Monitoreo en tiempo real</p>
                    </div>
                    <div className="mt-4 md:mt-0 text-right">
                        <div className="text-sm font-medium text-gray-500">Última actualización</div>
                        <div className="text-lg font-bold text-blue-600">
                            {latest ? format(new Date(latest.created_at), 'dd/MM/yyyy HH:mm:ss') : '--'}
                        </div>
                    </div>
                </div>

                {/* Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <WeatherCard
                        title="Temperatura"
                        value={latest?.temperature}
                        unit="°C"
                        icon={Thermometer}
                        color="border-red-500"
                    />
                    <WeatherCard
                        title="Humedad"
                        value={latest?.humidity}
                        unit="%"
                        icon={Droplets}
                        color="border-blue-500"
                    />
                    <WeatherCard
                        title="Viento"
                        value={latest?.wind_speed}
                        unit="km/h"
                        icon={Wind}
                        color="border-teal-500"
                    />
                    <WeatherCard
                        title="Lluvia"
                        value={latest?.rain}
                        unit="mm"
                        icon={Umbrella}
                        color="border-indigo-500"
                    />
                    <WeatherCard
                        title="Nubes"
                        value={latest?.cloud_cover}
                        unit="%"
                        icon={Cloud}
                        color="border-gray-500"
                    />
                    <WeatherCard
                        title="Índice UV"
                        value={latest?.uv_index}
                        unit=""
                        icon={Sun}
                        color="border-yellow-500"
                    />
                    <WeatherCard
                        title="Presión"
                        value={latest?.pressure}
                        unit="hPa"
                        icon={Gauge}
                        color="border-green-500"
                    />
                    <WeatherCard
                        title="Nieve"
                        value={latest?.snow}
                        unit="mm"
                        icon={Snowflake}
                        color="border-cyan-500"
                    />
                </div>

                {/* Charts */}
                <div className="bg-white p-6 rounded-2xl shadow-sm">
                    <h2 className="text-xl font-bold text-gray-800 mb-6">Historial de Temperatura</h2>
                    <div className="h-80 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={chartData}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                                <XAxis
                                    dataKey="created_at"
                                    tickFormatter={(str) => format(new Date(str), 'HH:mm')}
                                    tick={{ fill: '#9CA3AF', fontSize: 12 }}
                                    axisLine={false}
                                    tickLine={false}
                                />
                                <YAxis
                                    tick={{ fill: '#9CA3AF', fontSize: 12 }}
                                    axisLine={false}
                                    tickLine={false}
                                    domain={['auto', 'auto']}
                                />
                                <Tooltip
                                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                                    labelFormatter={(str) => format(new Date(str), 'dd/MM HH:mm')}
                                />
                                <Line
                                    type="monotone"
                                    dataKey="temperature"
                                    stroke="#EF4444"
                                    strokeWidth={3}
                                    dot={false}
                                    activeDot={{ r: 8 }}
                                />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>
                {/* Data Table */}
                <WeatherTable data={data} />
            </div>
        </div>
    );
};

export default Dashboard;
