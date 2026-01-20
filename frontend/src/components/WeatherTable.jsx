import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import * as XLSX from 'xlsx';
import { format } from 'date-fns';
import { FileSpreadsheet, FileText } from 'lucide-react';

const WeatherTable = ({ data }) => {

    const exportPDF = () => {
        try {
            const doc = new jsPDF();
            doc.text("Reporte de Clima", 20, 10);

            const tableColumn = ["Fecha", "Temp (°C)", "Humedad (%)", "Lluvia (mm)", "Viento (km/h)", "UV"];
            const tableRows = [];

            data.forEach(item => {
                const weatherData = [
                    format(new Date(item.created_at), 'dd/MM/yyyy HH:mm'),
                    item.temperature,
                    item.humidity,
                    item.rain,
                    item.wind_speed,
                    item.uv_index
                ];
                tableRows.push(weatherData);
            });

            autoTable(doc, {
                head: [tableColumn],
                body: tableRows,
                startY: 20
            });

            doc.save("reporte_clima.pdf");
        } catch (error) {
            console.error("Error exporting PDF:", error);
            alert("Error al exportar PDF. Revisa la consola.");
        }
    };

    const exportExcel = () => {
        const worksheet = XLSX.utils.json_to_sheet(data.map(item => ({
            Fecha: format(new Date(item.created_at), 'dd/MM/yyyy HH:mm:ss'),
            Temperatura: item.temperature,
            Humedad: item.humidity,
            Lluvia: item.rain,
            Viento: item.wind_speed,
            Nubes: item.cloud_cover,
            UV: item.uv_index,
            Presion: item.pressure,
            Nieve: item.snow
        })));
        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet, "Clima");
        XLSX.writeFile(workbook, "reporte_clima.xlsx");
    };

    return (
        <div className="bg-white p-6 rounded-2xl shadow-sm mt-8">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-gray-800">Historial de Lecturas</h2>
                <div className="flex gap-4">
                    <button
                        onClick={exportExcel}
                        className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                    >
                        <FileSpreadsheet size={20} /> Excel
                    </button>
                    <button
                        onClick={exportPDF}
                        className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                    >
                        <FileText size={20} /> PDF
                    </button>
                </div>
            </div>

            <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Fecha</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Temp (°C)</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Humedad (%)</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Lluvia (mm)</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Viento (km/h)</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">UV</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {data.slice(0, 10).map((row) => (
                            <tr key={row.id} className="hover:bg-gray-50">
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                    {format(new Date(row.created_at), 'dd/MM/yyyy HH:mm')}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{row.temperature}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{row.humidity}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{row.rain}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{row.wind_speed}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{row.uv_index}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            <div className="mt-4 text-center text-sm text-gray-500">
                Mostrando las últimas 10 lecturas
            </div>
        </div>
    );
};

export default WeatherTable;
