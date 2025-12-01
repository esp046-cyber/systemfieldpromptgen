# LLM Prompt Generator PWA

A Progressive Web Application for generating professional system prompts for any LLM and job role.

## Features

### 🎯 Core Functionality
- **Universal LLM Support**: Generate prompts for ChatGPT, Claude, Gemini, Llama, Mistral, Grok, and custom LLMs
- **Job Role Templates**: Pre-built templates for popular roles (Software Engineer, Marketing Manager, Content Creator, etc.)
- **Experience Level Customization**: Tailor prompts based on seniority (Junior, Mid-level, Senior, Expert)
- **Industry-Specific Guidance**: Optimized prompts for Technology, Marketing, Finance, Healthcare, Education, and more
- **Style Personalization**: Choose between Professional, Friendly, Analytical, Creative, or Direct communication styles

### 💾 Data Management
- **Local Storage**: Save and manage your frequently used prompts locally
- **Export Functionality**: Export prompts in JSON format with metadata
- **Import/Export Ready**: Structured data format for easy sharing and backup

### 🎨 User Experience
- **Real-time Preview**: See your generated prompt instantly with live updates
- **Edit Mode**: Customize generated prompts with full editing capabilities
- **Copy to Clipboard**: One-click copying of generated prompts
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **Professional UI**: Clean, modern interface designed for business users

### 📱 PWA Features
- **Installable**: Add to home screen on desktop and mobile
- **Offline Support**: Access templates and saved prompts without internet
- **Fast Loading**: Optimized for quick startup and smooth performance
- **Cross-platform**: Works on iOS, Android, Windows, macOS, and Linux

## Technology Stack

- **Frontend**: Vanilla HTML5, CSS3, and JavaScript (ES6+)
- **PWA**: Service Worker, Web App Manifest
- **Fonts**: Inter (UI) and JetBrains Mono (code)
- **Storage**: Local Storage API for saved prompts
- **Design**: Modern minimalist design with professional color scheme

## File Structure

```
prompt-generator-pwa/
├── index.html          # Main application HTML
├── styles.css          # Application styles and responsive design
├── app.js             # Core application logic and prompt generation
├── manifest.json      # PWA manifest for installation
├── sw.js             # Service worker for offline functionality
├── icon.svg          # Main application icon (scalable)
├── icon-192.png      # Small app icon (192x192)
├── icon-512.png      # Large app icon (512x512)
└── README.md         # This file
```

## Icon Requirements

To complete the PWA setup, you'll need to generate PNG versions of the SVG icon:

- **icon-192.png**: 192x192 pixels for various devices
- **icon-512.png**: 512x512 pixels for high-resolution displays

The icons should represent:
- A document or prompt interface
- AI/technology elements
- Professional appearance
- Clean, modern design

You can use the provided SVG file (`icon.svg`) as a base and convert it to PNG using tools like:
- Figma or Sketch
- Adobe Illustrator or Inkscape
- Online converters like CloudConvert or Convertio
- Command line tools like `rsvg-convert`

## Getting Started

1. **Download/Clone**: Get all files to your local environment
2. **Serve Locally**: Use any web server to serve the files:
   ```bash
   # Using Python
   python -m http.server 8000
   
   # Using Node.js
   npx serve .
   
   # Using PHP
   php -S localhost:8000
   ```
3. **Access**: Open `http://localhost:8000` in your browser
4. **Install**: Look for the "Install" prompt in your browser (or use browser menu)

## Browser Compatibility

- **Chrome/Chromium**: Full support including installation
- **Firefox**: Full support including installation
- **Safari**: Full support including installation (iOS/iPadOS supported)
- **Edge**: Full support including installation

## Prompt Generation Logic

The app uses a sophisticated template system that considers:

1. **LLM Characteristics**: Each LLM has unique traits and communication styles
2. **Role Expertise**: Job-specific knowledge and best practices
3. **Experience Context**: Different guidance for junior vs. senior roles
4. **Industry Nuances**: Specialized considerations for different sectors
5. **Communication Style**: Tailored tone and approach preferences
6. **Context Integration**: User-provided custom requirements

## Data Privacy

- **Local Storage Only**: All data is stored locally on your device
- **No Server Communication**: No data is sent to external servers
- **Offline First**: Core functionality works without internet
- **Export Control**: You control when and how your data is shared

## Customization

The app is designed to be easily extensible:

- **Add New Templates**: Modify the `templateLibrary` in `app.js`
- **Custom LLM Types**: Extend the `llmConfigurations` object
- **Industry Adaptations**: Update the `industryContexts` mapping
- **Style Variations**: Enhance the `styleGuides` configuration

## Performance

- **Fast Loading**: Optimized bundle size and efficient caching
- **Smooth Animations**: CSS transforms and transitions for fluid UX
- **Responsive**: Breakpoints optimized for all device sizes
- **Memory Efficient**: Clean event handling and DOM management

## Future Enhancements

Potential improvements for future versions:

- Cloud synchronization for saved prompts
- Team collaboration features
- Advanced export formats (PDF, DOCX, etc.)
- Prompt versioning and history
- Bulk generation capabilities
- API integrations for popular prompt libraries

## License

This project is open source and available under the MIT License.

## Contributing

Contributions are welcome! Please feel free to submit issues and enhancement requests.

---

**Built with ❤️ for the LLM community**