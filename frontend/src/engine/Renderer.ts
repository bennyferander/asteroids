import type {Game} from './Game';

export class Renderer {
  ctx:CanvasRenderingContext2D;
  constructor(public canvas:HTMLCanvasElement){this.ctx=canvas.getContext('2d')!}

  draw(game:Game){
    const c=this.ctx,w=this.canvas.width,h=this.canvas.height;
    c.fillStyle='#000';c.fillRect(0,0,w,h);c.save();c.scale(w/game.width,h/game.height);
    c.strokeStyle='#fff';c.fillStyle='#fff';c.lineWidth=1.15;c.lineJoin='round';
    for(const rock of game.asteroids){c.save();c.translate(rock.pos.x,rock.pos.y);c.rotate(rock.angle);c.beginPath();rock.vertices.forEach((p,i)=>i?c.lineTo(p.x,p.y):c.moveTo(p.x,p.y));c.closePath();c.stroke();c.restore()}
    if(game.saucer)this.drawSaucer(c,game.saucer.pos.x,game.saucer.pos.y);
    this.drawShots(c,game.bullets);this.drawShots(c,game.saucerBullets);
    const ship=game.ship;
    if(game.phase!=='over'&&ship.warpFlash<=0&&(ship.invulnerable<=0||Math.floor(ship.invulnerable*8)%2===0)){
      c.save();c.translate(ship.pos.x,ship.pos.y);c.rotate(ship.angle);c.beginPath();c.moveTo(17,0);c.lineTo(-12,-10);c.lineTo(-8,0);c.lineTo(-12,10);c.closePath();c.stroke();
      if(ship.thrusting){c.beginPath();c.moveTo(-10,-5);c.lineTo(-19,0);c.lineTo(-10,5);c.stroke()}c.restore();
    }
    c.restore();
  }

  private drawShots(c:CanvasRenderingContext2D,shots:{pos:{x:number;y:number}}[]){for(const shot of shots){c.beginPath();c.arc(shot.pos.x,shot.pos.y,2,0,Math.PI*2);c.fill()}}
  private drawSaucer(c:CanvasRenderingContext2D,x:number,y:number){
    c.save();c.translate(x,y);c.beginPath();c.moveTo(-19,0);c.lineTo(-12,-6);c.lineTo(-6,-6);c.lineTo(-2,-12);c.lineTo(2,-12);c.lineTo(6,-6);c.lineTo(12,-6);c.lineTo(19,0);c.lineTo(12,6);c.lineTo(-12,6);c.closePath();c.stroke();
    c.beginPath();c.moveTo(-8,0);c.lineTo(-5,4);c.lineTo(5,4);c.lineTo(8,0);c.stroke();c.restore();
  }
}
