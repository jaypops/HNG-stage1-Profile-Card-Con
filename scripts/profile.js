document.addEventListener('DOMContentLoaded', function() {
    function updateTime() {
        const timeElement = document.querySelector('[data-testid="test-user-time"]');
        if (timeElement) {
            timeElement.textContent = `Current time: ${Date.now()} milliseconds`;
        }
    }
    
    updateTime();
    setInterval(updateTime, 1000);
});