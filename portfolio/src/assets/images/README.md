# Headshot Image

## Adding Your Professional Headshot

Place your professional headshot image in this directory with the filename: `headshot.jpg` (or `.png`)

### Recommended Specifications:
- **Format**: JPG or PNG
- **Dimensions**: 500x500px minimum (square aspect ratio works best)
- **Size**: Under 500KB for optimal web performance
- **Quality**: High resolution for retina displays
- **Background**: Professional background (will be cropped to circular shape)

### Optimization Tips:
- Use tools like [TinyPNG](https://tinypng.com/) or [Squoosh](https://squoosh.app/) to compress the image
- Ensure good lighting and professional appearance
- Center your face in the frame for best circular crop results

The image will be automatically:
- Cropped to a circular shape
- Styled with a gradient border matching the site theme
- Optimized for responsive display
- Animated on page load

### Current Setup:
The component expects the file at: `src/assets/images/headshot.jpg`

If you use a different filename or format, update the import in `src/components/Hero.jsx`:
```javascript
import headshot from '../assets/images/your-filename.jpg'
```
