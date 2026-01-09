const canvas = document.getElementById("canvas")
const boom = document.getElementById("boom")
const boom2 = document.getElementById("boom2")
const boom3 = document.getElementById("boom3")
const boom5 = document.getElementById("boom4")
const boom6 = document.getElementById("boom5")
const boom7 = document.getElementById("boom6")
const boom8 = document.getElementById("boom7")
const boom9 = document.getElementById("boom8")
const boom4 = document.getElementById("boom9")
const boom10 = document.getElementById("boom10")
const boom11 = document.getElementById("boom11")
canvas.style.backgroundColor = "black"
const widht = 1200
const height = 620
canvas.width = widht
canvas.height = height
const fps = 60
const ctx = canvas.getContext("2d")
const rock_spawn_rate = 0.5

let s = new Ship(100,100)

let all_rocks = []
let all_projectiles = []

let r = new Rock(100,100)
all_rocks.push(r)
let index = 0
let booms = [boom,boom2,boom3,boom4,boom5,boom6,boom7,boom8,boom9,boom10,boom11]


function update(){
    ctx.clearRect(0,0,widht,height)
    s.update()
    for(let rock of all_rocks){
        rock.update()
        for(let pro of all_projectiles){
            for(let i = 0;i < rock.body.length-1;i++){
            if(linesIntersect({x:rock.body[i].x+rock.x,y:rock.body[i].y+rock.y},{x:rock.body[i+1].x+rock.x,y:rock.body[i+1].y+rock.y},pro,{
                x: pro.x + pro.velocity.x * 10,
                y: pro.y + pro.velocity.y * 10
            })){
                for(let i = 0;i< all_projectiles.length;i++){
                    if(pro == all_projectiles[i]){
                        all_projectiles.splice(i,1)
                    }
                }
                booms[index%booms.length].play()
                boom.play()
                index += 1
                if(rock.size > 14){
                    add_rock(rock,14)
                    add_rock(rock,14)
                }
                for(let i = 0;i< all_rocks.length;i++){
                    if(rock == all_rocks[i]){
                        all_rocks.splice(i,1)
                    }
                }
        
            }
        }
        if(pro.width <= 2){
            for(let i = 0;i< all_projectiles.length;i++){
                if(pro == all_projectiles[i]){
                    all_projectiles.splice(i,1)
                }
            }
        }


    }
        }
    for(let pro of all_projectiles){
        pro.update()
    }
    }

    



setInterval(()=>{update()},1000/fps)
setInterval(()=>{
    let rock = new Rock(Math.random()*widht,Math.random()*height)
    all_rocks.push(rock)
},1000/rock_spawn_rate)
