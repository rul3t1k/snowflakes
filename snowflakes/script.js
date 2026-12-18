const seconds = 1;

setInterval(spawnSnowflake, seconds * 100);

function spawnSnowflake() {

    let snowflake = document.createElement('span');
    snowflake.innerText = "*";

    snowflake.style.left = Math.random() * window.innerWidth + 'px';

    const colors = ["red", "white", "green"];
    snowflake.style.color = colors[Math.floor(Math.random() * colors.length)];

    snowflakesContainer.appendChild(snowflake);

    setTimeout(() => snowflake.remove(), 5000)

}