// All music and effects are synthesized here. No audio files, recordings or requests.
export class OrchardAudio{
 constructor(){this.enabled=true;this.ctx=null;this.bus=null;this.timer=null;this.step=0;this.night=false;this.active=false;}
 async unlock(){if(!this.enabled)return;try{if(!this.ctx){this.ctx=new(window.AudioContext||window.webkitAudioContext)();this.bus=this.ctx.createGain();this.bus.gain.value=.38;this.bus.connect(this.ctx.destination);}if(this.ctx.state==='suspended')await this.ctx.resume();if(this.active)this.start();}catch{}}
 note(freq,duration=.25,delay=0,type='sine',volume=.15){if(!this.ctx||this.ctx.state!=='running'||!this.enabled)return;const t=this.ctx.currentTime+delay,o=this.ctx.createOscillator(),g=this.ctx.createGain();o.type=type;o.frequency.value=freq;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(volume,t+.015);g.gain.exponentialRampToValueAtTime(.0001,t+duration);o.connect(g);g.connect(this.bus);o.start(t);o.stop(t+duration+.04);}
 effect(kind,chain=1){const notes={select:[523],invalid:[196,164],match:[523,659,784],build:[392,523,659,1046],dawn:[392,494,587,784],night:[330,294,220],win:[523,659,784,1046,1318]};for(const[f,i]of(notes[kind]||notes.match).map((x,i)=>[x,i]))this.note(f*(kind==='match'?Math.min(1.6,1+(chain-1)*.12):1),.26,i*.065,'sine',.2);}
 start(){if(this.timer||!this.enabled||!this.ctx||this.ctx.state!=='running'||!this.active)return;const tick=()=>{if(!this.active)return;const melody=this.night?[440,0,523,0,659,587,523,0,392,0,440,0,523,0,392,0]:[523,659,784,0,659,587,523,0,440,523,659,0,587,0,392,0];const f=melody[this.step%16];if(f)this.note(f,this.night?.8:.55,0,'sine',.045);if(this.step%4===0)this.note(this.night?130.81:174.61,1.35,0,'triangle',.032);this.step++;};tick();this.timer=setInterval(tick,this.night?420:340);}
 async play(night=false){this.night=night;this.active=true;await this.unlock();this.start();}
 stop(){this.active=false;if(this.timer)clearInterval(this.timer);this.timer=null;if(this.ctx?.state==='running')this.ctx.suspend().catch(()=>{});}
 async toggle(){this.enabled=!this.enabled;if(!this.enabled)this.stop();else await this.unlock();return this.enabled;}
}
