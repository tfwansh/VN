export function getAqiCategory(aqi: number) {
  if (aqi <= 50) {
    return {
      level: 'Good',
      color: '#009966',
      emoji: '🟢',
      advisory: {
        message: 'Air quality is considered satisfactory.',
        recommendations: ['No precautions necessary. Enjoy your day!'],
      },
    };
  } else if (aqi <= 100) {
    return {
      level: 'Moderate',
      color: '#ffde33',
      emoji: '🟡',
      advisory: {
        message: 'Air quality is acceptable, but may be a concern for some.',
        recommendations: ['Sensitive individuals should consider limiting prolonged outdoor exertion.'],
      },
    };
  } else if (aqi <= 150) {
    return {
      level: 'Unhealthy for Sensitive Groups',
      color: '#ff9933',
      emoji: '🟠',
      advisory: {
        message: 'Sensitive groups may experience health effects.',
        recommendations: ['Limit outdoor activities if you are in a sensitive group.'],
      },
    };
  } else if (aqi <= 200) {
    return {
      level: 'Unhealthy',
      color: '#cc0033',
      emoji: '🔴',
      advisory: {
        message: 'Everyone may begin to experience health effects.',
        recommendations: ['Limit prolonged outdoor exertion.', 'Consider wearing a mask.'],
      },
    };
  } else if (aqi <= 300) {
    return {
      level: 'Very Unhealthy',
      color: '#660099',
      emoji: '🟣',
      advisory: {
        message: 'Health warnings of emergency conditions.',
        recommendations: ['Avoid outdoor activities.', 'Run an air purifier if indoors.'],
      },
    };
  } else {
    return {
      level: 'Hazardous',
      color: '#7e0023',
      emoji: '☠️',
      advisory: {
        message: 'Serious health effects. Everyone should avoid all outdoor exertion.',
        recommendations: ['Stay indoors.', 'Use air purifiers.', 'Keep windows closed.'],
      },
    };
  }
}
