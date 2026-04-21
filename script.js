let startTime;

document.getElementById("startBtn").onclick = function() {
    document.getElementById("result").innerText = "";
    
    let delay = Math.random() * 3000 + 1000;

    setTimeout(() => {
        document.getElementById("box").style.display = "block";
        startTime = Date.now();
    }, delay);
};

document.getElementById("box").onclick = function() {
    let reactionTime = Date.now() - startTime;
    document.getElementById("result").innerText = 
        "你的反應時間：" + reactionTime + " ms";

    this.style.display = "none";
};