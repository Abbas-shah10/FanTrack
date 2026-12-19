# FanTrack

FanTrack is a web app that turns user preferences into AI-generated plans for concerts and live events. Enter details such as an artist, venue, city, date, budget, and travel interests, and FanTrack creates a personalized visit itinerary.

## Features

- Collects event and travel preferences through a simple interface
- Uses AI to generate a customized concert visit plan
- Suggests transportation, dining, scheduling, and nearby attractions
- Supports concerts and other live events
- Provides clear, editable itineraries
- Authentication (Sign-in, Sign-up, Logout)

## Problems I Faced

- Face the fetching Response from AI where it was not showing the response so i fix it by adding output: "object"
- Then i faced the frontend page where i send the form field request but not generating or returning the AI response.

## How It Works

1. Enter the event details and your preferences.
2. FanTrack sends the information to the AI.
3. The AI creates a personalized visit plan.
4. Review and adjust the itinerary before you go.

## Example Input

- Event: Concert
- Artist: [Artist name]
- City: [City]
- Date: [Date]
- Budget: [Budget]
- Interests: Food, music, museums, and nightlife

## Example Output

- Suggested arrival and departure times
- Transportation and parking options
- Places to eat before or after the event
- Nearby attractions and activities
- A day-by-day or hour-by-hour schedule
- Helpful notes and backup plans

## Getting Started

Install dependencies and start the development server:

```bash
npm install
npm run dev
```

## Environment Variables

If the app uses an AI API, create a `.env` file and add the required API key:

```env
AI_API_KEY=your_api_key_here
```

Never commit API keys or other secrets to the repository.

## Tech Stack

- Frontend framework: TBD
- AI integration: TBD
- Styling: TBD

## Contributing

Contributions are welcome. Fork the repository, create a feature branch, and submit a pull request.

## License

Add your project's license here.
