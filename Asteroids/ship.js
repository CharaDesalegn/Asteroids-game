let angle = 0

class Ship{
    constructor(x,y){
        this.x = x 
        this.y = y
        this.friction = 1.009
        this.nose = {
            x:0,
            y:1.5
        }
        this.body = [
            {x:0,y:15},
            {x:-10,y:-5},
            {x:10,y:-5},
            {x:0,y:15},

        ]
        this.speed = 1
        this.spin_speed = 0.1
        this.max_speed = 5
        this.velocity = {
            x: 0,
            y: 0
        }

        addEventListener("keydown",(event)=>{
            if(event.key == "a"){
                angle -= this.spin_speed
            }else if(event.key == "d"){
                angle += this.spin_speed
            }else if(event.key == "w"){
                this.speed += 0.5
                if(this.speed > this.max_speed){
                    this.speed = this.max_speed
                }
            }else if(event.code === "Space"){
                add_projectile(this.x,this.y,this.nose,this.speed)
            }
            this.rotate()
        })
    }
    update(){

        this.draw()
        this.move()

    }
    move(){
        this.x += this.nose.x * this.speed
        this.y += this.nose.y * this.speed

        // this.velocity.x /= this.friction
        // this.velocity.y /= this.friction
        this.speed /= this.friction

        
        if(this.x < 0){
            this.x = widht
        }else if(this.x > widht){
            this.x = 0
        }
        
        if(this.y < 0){
            this.y = height
        }else if(this.y > height){
            this.y = 0
        }
    }
    draw(){
        ctx.beginPath()


        ctx.strokeStyle = ship_color
        // ctx.arc(this.x,this.y,10,0,Math.PI*2)
        for(let body of this.body){
            ctx.lineTo(body.x+this.x,body.y+this.y)
        }
        ctx.stroke()
    }
    rotate(){

        this.nose = rotatePointAround(this.nose,this,angle)
        let new_body = []
        for(let body of this.body){
            new_body.push(rotatePointAround(body,this,angle))
        }
        this.body = [...new_body]


        angle = 0
    }

}