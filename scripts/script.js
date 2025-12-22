const button = document.querySelector(".light");
const candle = document.querySelector(".candle");

let isOn = true;

button.addEventListener("click", () => {
    isOn = !isOn;

    candle.classList.toggle("off");

    button.textContent = isOn ? "Ignite":"Extinguish"  ;
});


function createSnowflake() {
    const snowflake = document.createElement('div');
    snowflake.classList.add('snowflake');
    document.body.appendChild(snowflake);

   
    const size = Math.random() * 5 + 2; 
    const startX = Math.random() * window.innerWidth;
    const fallDuration = Math.random() * 3 + 5; 
    const shakeDuration = Math.random() * 2 + 2; 

    snowflake.style.width = `${size}px`;
    snowflake.style.height = `${size}px`;
    snowflake.style.left = `${startX}px`;
    snowflake.style.animationDuration = `${fallDuration}s, ${shakeDuration}s`;

   
    setTimeout(() => {
        snowflake.remove();
    }, fallDuration * 1000); 
}


setInterval(createSnowflake, 100); 
