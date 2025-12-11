function change(){
    let color = ["green","red","blue","yellow","brown","grey"];

    let c = color[Math.floor(Math.random()*color.length)];
    document.body.style.backgroundColor = c;
    
}