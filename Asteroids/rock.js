class Rock{
    constructor(x,y,radius = Math.random()*100+ 15){
        this.x = x 
        this.y = y
        this.size = radius
        this.body = return_rock_body(this.size,x,y,this.size/5)
        this.velocity = {x:Math.random()*1-0.5,y:Math.random()*1-0.5}

    }
    update(){
        this.draw()
        this.move()
        angle += 0.001
        this.rotate()
    }
    move(){
        this.x += this.velocity.x
        this.y += this.velocity.y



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
        ctx.strokeStyle = rock_color
        // ctx.arc(this.x,this.y,10,0,Math.PI*2)
        for(let body of this.body){
            ctx.lineTo(body.x+this.x,body.y+this.y)
        }
        ctx.stroke()
    }
    rotate(){

        let new_body = []
        for(let body of this.body){
            new_body.push(rotatePointAround(body,this,angle))
        }
        this.body = [...new_body]


        angle = 0
    }
}