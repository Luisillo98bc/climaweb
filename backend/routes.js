const express = require('express');
const router = express.Router();

module.exports = (pool) => {

    // POST /data - Receive weather data from ESP32
    router.post('/weather', async (req, res) => {
        const { temperature, rain, humidity, wind_speed, cloud_cover, uv_index, pressure, snow } = req.body;

        // Basic validation
        if (temperature === undefined) {
            return res.status(400).json({ error: 'Missing temperature data' });
        }

        try {
            const query = `
        INSERT INTO weather_readings 
        (temperature, rain, humidity, wind_speed, cloud_cover, uv_index, pressure, snow)
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
        RETURNING *;
      `;
            const values = [temperature, rain || 0, humidity || 0, wind_speed || 0, cloud_cover || 0, uv_index || 0, pressure || 0, snow || 0];

            const result = await pool.query(query, values);
            console.log('Data received:', result.rows[0]);
            res.status(201).json({ message: 'Data saved successfully', data: result.rows[0] });
        } catch (err) {
            console.error('Error inserting data:', err);
            res.status(500).json({ error: 'Database error' });
        }
    });

    // GET /data - Retrieve weather history (limit 100)
    router.get('/weather', async (req, res) => {
        try {
            const result = await pool.query('SELECT * FROM weather_readings ORDER BY created_at DESC LIMIT 100');
            res.json(result.rows);
        } catch (err) {
            console.error('Error fetching data:', err);
            res.status(500).json({ error: 'Database error' });
        }
    });

    return router;
};
