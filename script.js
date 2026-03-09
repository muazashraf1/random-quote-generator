const btn = document.querySelector("#gnrt-btn");
const h2 = document.querySelector(".qoutes")

const lines = ["Your time is limited, don't waste it living someone else's life. - Steve Jobs", "The best revenge is massive success. - Frank Sinatra", "I find that the harder I work, the more luck I seem to have. - Thomas Jefferson", "The harder you work for something, the greater you'll feel when you achieve it. - Anonymous", "The biggest risk is not taking any risk. In a world that's changing quickly, the only strategy that is guaranteed to fail is not taking risks. - Mark Zuckerberg", "You should be full of leaderShip qualities - SIR AMEEN"]

btn.addEventListener("click", () => {
    const thisQuote = Math.floor(Math.random() * lines.length);

    h2.innerText = (lines[thisQuote]);

    h2.style.marginTop = "20px";
    h2.style.fontFamily = "monospace";
    h2.style.color = "white";
    h2.style.fontSize = "15px";
    h2.style.textAlign = "center"

})