class Projectile{
    constructor(x,y,v,speed){
        this.x  = x
        this.y = y
        this.velocity = v
        this.width = 20
        this.life = 1.02
        this.speed = 2 + speed 

    }

    update(){
        this.draw()
        this.move()
        this.width /= this.life
    }
    move(){
        this.x += this.velocity.x*this.speed
        this.y += this.velocity.y*this.speed
    }
    draw(){
        ctx.beginPath()
        ctx.strokeStyle = ship_color
        ctx.moveTo(this.x,this.y)
        ctx.lineTo(this.x+this.velocity.x*this.width,this.y + this.velocity.y*this.width)
        ctx.stroke()
    }

}