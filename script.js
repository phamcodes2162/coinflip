
let headsCount = 0;
let tailsCount = 0;

function flipCoin() {
    const coinDisplay = document.getElementById('coinDisplay');
    const flipBtn = document.getElementById('flipBtn');
    
    // Disable button during animation
    flipBtn.disabled = true;
    
    // Add flipping animation
    coinDisplay.style.transform = 'rotateY(360deg)';
    coinDisplay.innerHTML = '<div class="placeholder">Flipping...</div>';
    
    // Simulate coin flip after animation
    setTimeout(() => {
        // Generate random result (0 or 1)
        const result = Math.random() < 0.5 ? 'Heads' : 'Tails';
        
        // Update display
        coinDisplay.innerHTML = `<div class="result">${result}</div>`;
        coinDisplay.style.transform = 'rotateY(0deg)';
        
        // Update statistics
        if (result === 'Heads') {
            headsCount++;
            document.getElementById('headsCount').textContent = headsCount;
        } else {
            tailsCount++;
            document.getElementById('tailsCount').textContent = tailsCount;
        }
        
        // Re-enable button
        flipBtn.disabled = false;
    }, 300);
}
