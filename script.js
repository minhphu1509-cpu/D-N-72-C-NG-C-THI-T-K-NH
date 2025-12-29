
/**
 * DMP AI.Magic Imagen 2026 - Core Utilities
 * Professional initialization and global helpers.
 */

(function() {
    // Console Signature
    const style = 'color: #BB86FC; font-size: 14px; font-weight: bold; background: #121212; padding: 10px; border-radius: 5px; border: 1px solid #333;';
    console.log('%c✨ DMP AI.Magic Imagen 2026 Initialized', style);
    console.log('%cDeveloped by DMP AI Team - Professional Creative Tools', 'color: #888; font-size: 10px;');

    // Global Utility for safe image loading
    window.dmpImageLoader = function(url) {
        return new Promise((resolve, reject) => {
            const img = new Image();
            img.onload = () => resolve(img);
            img.onerror = (err) => reject(err);
            img.src = url;
        });
    };

    // Prevent default context menu on generated results for a more "app-like" feel (optional)
    // document.addEventListener('contextmenu', (e) => {
    //     if (e.target.tagName === 'IMG' && e.target.classList.contains('result-image')) {
    //         e.preventDefault();
    //     }
    // });

    // Handle session persistence or global theme checks
    const checkSystemTheme = () => {
        if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
            console.log('System preference: Dark Mode');
        }
    };

    // Initialize listeners
    document.addEventListener('DOMContentLoaded', () => {
        checkSystemTheme();
    });

    // Custom Error Logger for AI interactions
    window.logAIError = (toolId, error) => {
        console.error(`[DMP-AI-ERROR] Tool: ${toolId} | Msg:`, error);
        // Here you could integrate with an analytics service like Sentry or LogRocket
    };

})();
