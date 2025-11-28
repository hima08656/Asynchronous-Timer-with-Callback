// index.js
// 1) Define the timer function
function timer(duration, onComplete) {
    setTimeout(() => {
        const message = `Timer of ${duration} ms finished`;
        onComplete(message);
    }, duration);
}

// 2) Provide a callback to handle completion
function handleComplete(message) {
    console.log(message);
}

// 3) Use the timer with a sample duration (e.g., 2000 ms)
timer(2000, handleComplete);