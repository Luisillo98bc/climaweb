-- Create table for weather readings
CREATE TABLE IF NOT EXISTS weather_readings (
    id SERIAL PRIMARY KEY,
    temperature NUMERIC(5,2), -- Temperature in Celsius
    rain NUMERIC(6,2),        -- Rain in mm
    humidity NUMERIC(5,2),    -- Humidity in %
    wind_speed NUMERIC(5,2),  -- Wind speed in km/h
    cloud_cover INT,          -- Cloud cover % (0-100)
    uv_index NUMERIC(4,2),    -- UV Index
    pressure NUMERIC(6,2),    -- Atmospheric pressure in hPa
    snow NUMERIC(6,2),        -- Snow in mm
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Index for faster time-based queries
CREATE INDEX IF NOT EXISTS idx_weather_timestamp ON weather_readings(created_at);
