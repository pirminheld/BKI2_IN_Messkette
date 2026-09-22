(function(root){'use strict';
function signal(t,g){return {sensor:t*.01,input:t*.01*g,over:t*.01*g>5};}
function adc(u,n,ref){const levels=2**n,lsb=ref/levels,valid=Number.isFinite(u)&&u>=0&&u<=ref;return {levels,max:levels-1,lsb,valid,code:valid?Math.min(levels-1,Math.floor(u/lsb)):null,endpoint:valid?Math.round(u/ref*(levels-1)):null,normalized:u/ref,tempStep:lsb/.05};}
function filter(tau,amplitude){let y=2;const data=[],dt=.01,a=tau===0?1:1-Math.exp(-dt/tau);for(let i=0;i<=600;i++){const t=i*dt,ideal=t<2?2:3,raw=ideal+amplitude*Math.sin(2*Math.PI*6*t);y+=a*(raw-y);data.push({t,ideal,raw,y});}return data;}
function freshMux(channel=0){return {channel,phase:0,input:channel===0?1.2:2.4,held:null,code:null,records:[null,null]};}
function stepMux(s){const v={...s,records:[...s.records]};if(v.phase===0)v.phase=1;else if(v.phase===1){v.held=v.input;v.phase=2;}else if(v.phase===2)v.phase=3;else if(v.phase===3){v.code=adc(v.held,8,5).code;v.records[v.channel]={held:v.held,code:v.code};v.phase=4;}return v;}
function selectMux(s,channel){return {...freshMux(channel),records:[...s.records]};}
const api={signal,adc,filter,freshMux,stepMux,selectMux};if(typeof module!=='undefined')module.exports=api;root.Messkette=api;
})(typeof globalThis!=='undefined'?globalThis:this);
