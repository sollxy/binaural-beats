# Binaural Beats Generator

A simple, web-based binaural beats generator built with React and Vite.

## What are Binaural Beats?

Binaural beats are an auditory illusion that occurs when two slightly different frequencies are played separately in each ear. The brain perceives a third tone equal to the difference between the two frequencies. This phenomenon can be used for relaxation, meditation, focus, and sleep improvement.

## Features

- Generate custom binaural beats with adjustable frequencies
- Pre-configured presets for different mental states (relaxation, focus, meditation, sleep)
- Real-time audio playback with Web Audio API
- Responsive design with Tailwind CSS
- Progressive Web App (PWA) support for offline use
- Clean, intuitive user interface

## Tech Stack

- **Frontend Framework**: React 18
- **Build Tool**: Vite 5
- **Styling**: Tailwind CSS
- **Testing**: Vitest with React Testing Library
- **Audio Processing**: Web Audio API

## Online Demo

[https://sollxy.github.io/binaural-beats/](https://sollxy.github.io/binaural-beats/)

## Installation

```bash
# Clone the repository
git clone https://github.com/sollxy/binaural-beats.git

# Navigate to the project directory
cd binaural-beats

# Install dependencies
npm install
```

## Usage

### Development

```bash
# Start the development server
npm run dev
```

Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
# Build the application
npm run build

# Preview the production build
npm run preview
```

### Run Tests

```bash
# Run tests in watch mode
npm test
```

## Project Structure

```
binaural-beats/
├── public/           # Static assets
├── src/
│   ├── components/   # React components
│   ├── data/        # Presets and configuration data
│   ├── hooks/       # Custom React hooks
│   ├── test/        # Test files
│   ├── utils/       # Utility functions
│   ├── App.jsx      # Main application component
│   ├── index.css    # Global styles
│   └── main.jsx     # Application entry point
├── index.html       # HTML template
├── package.json     # Project dependencies
├── vite.config.js   # Vite configuration
└── tailwind.config.js # Tailwind CSS configuration
```

## Binaural Beats Presets

The application includes several presets optimized for different purposes:

- **Delta Waves (0.5-4 Hz)**: Deep sleep, unconscious mind
- **Theta Waves (4-8 Hz)**: Deep relaxation, meditation, creativity
- **Alpha Waves (8-14 Hz)**: Relaxed awareness, light meditation
- **Beta Waves (14-30 Hz)**: Active thinking, focus, problem-solving
- **Gamma Waves (30+ Hz)**: High-level cognitive processing

## Browser Compatibility

- Chrome/Edge (recommended)
- Firefox
- Safari
- Any modern browser with Web Audio API support

## Important Notes

- For the best experience, use stereo headphones or earphones
- Start at low volumes and adjust to a comfortable level
- Binaural beats work best when played at a volume just above your hearing threshold
- Individual responses to binaural beats may vary

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is open source and available under the [MIT License](LICENSE).

## Acknowledgments

- Built with [React](https://reactjs.org/)
- Powered by [Vite](https://vitejs.dev/)
- Styled with [Tailwind CSS](https://tailwindcss.com/)

---

Made with by [sollxy](https://github.com/sollxy)
