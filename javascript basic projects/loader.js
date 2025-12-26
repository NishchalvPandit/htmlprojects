// loader.js
function loadScript(src) {
    const script = document.createElement('script');
    script.src = src;
    script.onload = () => console.log(src + ' loaded successfully!');
    script.onerror = () => console.log('Error loading ' + src);
    document.body.appendChild(script);
  }
  