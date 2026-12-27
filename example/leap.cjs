'use strict';
// 《借灯一跃》节选。坐标向右、向下增大，t 是单次起跳后已经过的逻辑帧数。
const arc=(t,boost=false)=>t*(t-(boost?72:60))/8;
const speed=b=>b?5.8:5;
function stamp(x,y,b,t){return {x:x+t*speed(b),y:y+arc(t,b)}}

// 独立演示第 1 关的两段弧线。只还原这次跳跃的轨迹，不含关卡和游戏循环。
function firstLamp(){
  const atLamp = stamp(150,367,false,42);
  const before = stamp(atLamp.x,atLamp.y,false,70);
  const landing = stamp(atLamp.x,atLamp.y,false,71);
  if (before.y >= 364 || landing.y < 364 || landing.x !== 715) {
    throw new Error('落点未对齐');
  }
  return {atLamp,before,landing};
}
if (require.main===module) console.log(firstLamp());
module.exports={arc,speed,stamp,firstLamp};
