let sequence = [1,2,3,4,5,6,7,8,9,10,11,12,12,12];
let currentStep = 0;
let lastClicked = null;
let currentAudio = null;

function playMusic(num){
    if(currentAudio){
        currentAudio.pause();
        currentAudio.currentTime=0;
    }
    currentAudio = new Audio("music/song"+num+".mp3");
    currentAudio.loop = true;
    currentAudio.play();
}

const serialTab = document.getElementById("serialTab");

document.querySelectorAll(".tile").forEach(tile=>{
    tile.addEventListener("click",function(){

        let clicked = parseInt(this.dataset.seq);
        let expected = sequence[currentStep];
        lastClicked = clicked;

        /* 🌸 AUTO SERIAL DISPLAY */
        if(serialTab){
            serialTab.innerText = "🌸 Flower Serial No: " + clicked;
            serialTab.classList.add("show");
            setTimeout(()=>{
                serialTab.classList.remove("show");
            },2000);
        }

        if(clicked === expected){
            this.classList.add("glow");
            playMusic(clicked);
            currentStep++;

            if(currentStep === sequence.length){
                document.body.classList.remove("loaded");
                setTimeout(()=>{
                    window.location.href="final.html";
                },600);
            }
        }else{
            this.classList.add("shake");
            setTimeout(()=>this.classList.remove("shake"),400);
            currentStep=0;
            document.querySelectorAll(".tile").forEach(t=>t.classList.remove("glow"));
            if(currentAudio){
                currentAudio.pause();
                currentAudio.currentTime=0;
            }
        }
    });
});

/* Glitter particles */
const canvas = document.getElementById("glitterCanvas");
const ctx = canvas.getContext("2d");
canvas.width=window.innerWidth;
canvas.height=window.innerHeight;

let particles=[];

window.addEventListener("mousemove",e=>{
    for(let i=0;i<3;i++){
        particles.push({
            x:e.clientX,
            y:e.clientY,
            size:Math.random()*4+1,
            speedX:(Math.random()-0.5)*2,
            speedY:(Math.random()-0.5)*2,
            life:50
        });
    }
});

function animate(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    particles.forEach((p,i)=>{
        p.x+=p.speedX;
        p.y+=p.speedY;
        p.life--;
        ctx.fillStyle="rgba(255,215,0,0.8)";
        ctx.beginPath();
        ctx.arc(p.x,p.y,p.size,0,Math.PI*2);
        ctx.fill();
        if(p.life<=0)particles.splice(i,1);
    });
    requestAnimationFrame(animate);
}
animate();
