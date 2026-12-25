/**
 * Weather service using Open-Meteo API (Free, No Key Required)
 */

export const getWeather = async (lat, lon) => {
  try {
    const response = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`,
    );
    if (!response.ok) throw new Error(`Weather request failed: ${response.status}`);
    const data = await response.json();
    return data.current_weather;
  } catch (error) {
    console.error('Error fetching weather:', error);
    return null;
  }
};
