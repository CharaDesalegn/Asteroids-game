const ship_color = "white"
const rock_color = "green"


function rotatePointAround(point, center, angle) {
    const translatedX = point.x;
    const translatedY = point.y;
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);
    const rotatedX = translatedX * cos - translatedY * sin;
    const rotatedY = translatedX * sin + translatedY * cos;
    return {
        x: rotatedX ,
        y: rotatedY
    };
}

function return_rock_body(radius,X,Y,number_of_points){
    let angle = (Math.PI*2)/number_of_points
    let array = []
    for(let i=0;i<number_of_points;i++){
        let xx = radius*Math.cos(i*angle) + Math.random()*50 -25
        let yy = radius*Math.sin(i*angle) +  Math.random()*50 -25
        array.push({x:xx,y:yy})
    }
    array.push(array[0])
    return array
}

function add_projectile(x,y,v,speed){
    let p = new Projectile(x,y,v,speed)
    all_projectiles.push(p)

}
function add_rock(pos,r){
    if(all_rocks.length < 100){
        let rock = new Rock(pos.x,pos.y,r)
        all_rocks.push(rock)
    }
}

function linesIntersect(p1, p2, p3, p4) {
    function direction(a, b, c) {
        return (c.x - a.x) * (b.y - a.y) - (c.y - a.y) * (b.x - a.x);
    }

    function onSegment(a, b, c) {
        return Math.min(a.x, b.x) <= c.x && c.x <= Math.max(a.x, b.x) &&
               Math.min(a.y, b.y) <= c.y && c.y <= Math.max(a.y, b.y);
    }

    const d1 = direction(p3, p4, p1);
    const d2 = direction(p3, p4, p2);
    const d3 = direction(p1, p2, p3);
    const d4 = direction(p1, p2, p4);

    if (((d1 > 0 && d2 < 0) || (d1 < 0 && d2 > 0)) &&
        ((d3 > 0 && d4 < 0) || (d3 < 0 && d4 > 0))) {
        return true; // proper intersection
    }

    if (d1 === 0 && onSegment(p3, p4, p1)) return true;
    if (d2 === 0 && onSegment(p3, p4, p2)) return true;
    if (d3 === 0 && onSegment(p1, p2, p3)) return true;
    if (d4 === 0 && onSegment(p1, p2, p4)) return true;

    return false;
}


