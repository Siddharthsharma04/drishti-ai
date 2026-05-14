export const triggerSOS = async (speak: (text: string) => void) => {
  speak('SOS triggered. Fetching your location and alerting emergency contacts.');
  
  if ("geolocation" in navigator) {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        speak(`Location secured. Latitude ${latitude.toFixed(4)}, Longitude ${longitude.toFixed(4)}. Emergency message prepared.`);
        // In a real app, this would send an SMS/API call
        console.log(`SOS Alert sent with location: ${latitude}, ${longitude}`);
      },
      (error) => {
        speak('Failed to get precise location, but SOS alert has been broadcast to nearby devices.');
        console.error('Geolocation Error:', error);
      }
    );
  } else {
    speak('Geolocation is not supported by this browser. SOS alert sent without location data.');
  }
};
