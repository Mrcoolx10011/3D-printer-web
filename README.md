# 3D Printer Web Interface

A modern, responsive web-based control panel for 3D printers. This interface provides an intuitive way to monitor and control your 3D printer through a web browser.

## Features

- **Real-time Monitoring**: Track printer status, temperatures, and print progress
- **Print Control**: Start, pause, and stop prints with easy-to-use controls
- **Temperature Management**: Set and monitor hotend and bed temperatures
- **Manual Control**: Move printer axes with intuitive directional controls
- **G-code Console**: Send custom G-code commands directly to the printer
- **File Upload**: Select and upload G-code files for printing
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices

## Screenshots

The interface includes:
- **Status Panel**: Displays printer state, progress, temperatures, and position
- **Control Panel**: File upload, print controls, and manual movement
- **Settings Panel**: Temperature control, connection settings, and console

## Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- A 3D printer with serial/USB connectivity (for actual hardware connection)

### Installation

1. Clone this repository:
```bash
git clone https://github.com/Mrcoolx10011/3D-printer-web.git
cd 3D-printer-web
```

2. Open `index.html` in your web browser:
```bash
# On Linux/Mac
open index.html

# On Windows
start index.html

# Or simply double-click the index.html file
```

### Usage

1. **Connect to Printer**:
   - Configure the port (e.g., `/dev/ttyUSB0` on Linux, `COM3` on Windows)
   - Select the appropriate baud rate (typically 115200)
   - Click "Connect"

2. **Load a G-code File**:
   - Click "Select G-code File"
   - Choose a `.gcode` or `.g` file from your computer

3. **Start Printing**:
   - Once connected and file loaded, click "Start Print"
   - Use "Pause" and "Stop" buttons as needed

4. **Manual Control**:
   - Use the arrow buttons to move X, Y, and Z axes
   - Click the home (⌂) button to home axes
   - Adjust step size for different movement increments

5. **Temperature Control**:
   - Set target temperatures for hotend and bed
   - Click "Set" to apply
   - Use "Cooldown" to turn off all heaters

## Current Implementation

**Note**: This is currently a front-end demonstration with simulated printer responses. To connect to a real 3D printer, you would need to:

1. Implement a backend server (Node.js, Python, etc.) that can:
   - Communicate with the printer via serial port
   - Handle WebSocket connections for real-time updates
   - Process G-code files and commands

2. Popular backend options:
   - [OctoPrint](https://octoprint.org/) - Full-featured 3D printer host
   - Custom server using libraries like:
     - Python: `pyserial` for serial communication
     - Node.js: `serialport` for serial communication
     - WebSocket libraries for real-time updates

## File Structure

```
3D-printer-web/
│
├── index.html      # Main HTML structure
├── styles.css      # Styling and responsive design
├── script.js       # JavaScript functionality and printer control
└── README.md       # Documentation (this file)
```

## Technologies Used

- **HTML5**: Structure and semantic markup
- **CSS3**: Modern styling with gradients, flexbox, and grid
- **JavaScript**: ES6+ features for printer control logic
- **No external dependencies**: Pure vanilla JavaScript implementation

## Features in Detail

### Status Monitoring
- Real-time printer state display
- Progress bar for current print
- Temperature graphs for hotend and bed
- Current position tracking (X, Y, Z)

### Control Interface
- File selection with drag-and-drop support
- Print control buttons (Start/Pause/Stop)
- Manual axis movement with customizable step sizes
- Home buttons for each axis

### Temperature Control
- Set target temperatures for hotend (0-300°C)
- Set target temperatures for bed (0-120°C)
- One-click cooldown function
- Visual temperature indicators

### Console
- Real-time command logging
- Manual G-code command input
- Timestamped entries
- Auto-scroll functionality

## Browser Compatibility

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest new features
- Submit pull requests

## License

This project is open source and available under the MIT License.

## Acknowledgments

- Inspired by OctoPrint and other 3D printer web interfaces
- Icons and emoji for visual elements
- Community feedback and suggestions

## Future Enhancements

- Backend integration for real printer control
- WebSocket support for real-time updates
- Camera feed integration
- Multi-printer support
- Print history and statistics
- Slicing integration
- Custom G-code macros
- Mobile app versions