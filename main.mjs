// Lock the Character, Lock the Look — by Karan Chhunchha
export const FORMULA = [
"NILO (original):9yo,round face,amber eyes,copper bob+left teal streak,gap-tooth,mustard raincoat,red scarf,teal boots,brass key.NEVER change face/eyes/hair/outfit,palette #E8A317/#C0392B/#148F7A,3-head proportions.",
"1 REF SHEET:front/side/back,6 expressions,4 poses,grey bg.Attach REF+last good frame EVERY shot;seed 4217,same model;LoRA w0.7 if supported.",
"2 SHOT TEMPLATE:'[REF]Nilo <action>,<emotion>,<place>,<wide/mid/close+move>,dawn light,flat 2D storybook.NEG:new clothes,extra fingers,text,morphing,other child.'3-5s,cut on movement.",
"3 CONTINUITY:locked wardrobe/props/bg plates,match eyeline+direction,first frame=prev last frame;identity high,motion low.",
"4 SOUND:clone ONE voice(young,warm,lisp,0.95x),all lines one session,lip-sync after lock;ambience-24dB,music-18dB,-14 LUFS.",
"5 QC GATE:pause 3 frames—face?streak?outfit?hands?flicker?Fail=regen shot,seed+1.Upscale2x,24fps,export 1080x1920 H.264+captions.",
"FIXES:drift>ref up;clothes>rename colours;voice>re-clone;flicker>motion down.",
].join("\n");
if (import.meta.url === `file://${process.argv[1]}`) console.log(FORMULA);
