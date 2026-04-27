/**
 * Weather service using Open-Meteo API (Free, No Key Required)
 */

export const getWeather = async (lat, lon) => {
  try {
    const response = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`
    );
    const data = await response.json();
    return data.current_weather;
  } catch (error) {
    console.error("Error fetching weather:", error);
    return null;
  }
};

/**
 * Maps Open-Meteo weather codes to our app themes
 * WMO Weather interpretation codes (WW)
 * https://open-meteo.com/en/docs
 */
export const getThemeFromCode = (code) => {
  if (code === undefined) return 'rainy'; // Default
  
  // Rainy/Snowy codes: 51-67, 71-86, 95-99
  const rainyCodes = [51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 71, 73, 75, 77, 80, 81, 82, 85, 86, 95, 96, 99];
  
  if (rainyCodes.includes(code)) {
    return 'rainy';
  }
  
  // Summer/Clear codes: 0, 1, 2, 3
  return 'summer';
};
