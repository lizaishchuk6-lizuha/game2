/* Pixel puppets. All joints use local coordinates. No external runtime. */
'use strict';
const Stage = (() => {
 const ink='#1c1020',outline='#26101b',shadow='#522237',red='#cb2238',scarlet='#f6433f',
       pale='#fff1d2',ice='#d4c6cf',white='#fffcde',honey='#ffb63c',gold='#ffe780';
 let c;
 const paths=new Map();
 function path(fill,d,line=ink,w=2){
   let shape=paths.get(d);
   if(!shape){shape=new Path2D(d);paths.set(d,shape)}
   if(fill){c.fillStyle=fill;c.fill(shape)}
   if(line){c.lineWidth=w;c.strokeStyle=line;c.stroke(shape)}
 }
 function paint(color,d){path(color,d,null)}
 function pen(color,w,d){path(null,d,color,w)}
 function box(color,x,y,w=1,h=1){c.fillStyle=color;c.fillRect(x,y,w,h)}
 function oval(fill,x,y,a,b,line=null,w=2){
   c.beginPath();c.ellipse(x,y,a,b,0,0,Math.PI*2);c.fillStyle=fill;c.fill();
   if(line){c.lineWidth=w;c.strokeStyle=line;c.stroke()}
 }
 function joint(x,y,angle,fn,sx=1,sy=1){
   c.save();c.translate(x,y);c.rotate(angle);c.scale(sx,sy);c.translate(-x,-y);
   fn();c.restore()
 }
 function glint(x,y,r,color=white){
   c.save();c.translate(x,y);c.scale(r,r);
   paint(color,'M0 -1 L.24 -.24 1 0 .24 .24 0 1 -.24 .24 -1 0 -.24 -.24Z');c.restore()
 }
 function blink(t,seed=0){let a=(t+seed*3.93)%5.4;return a<.16||a>3.1&&a<3.22||a>3.44&&a<3.55}
 // Padded winter boots, knee joints and soles.
 function boot(x,angle){
   joint(x,123,angle,()=>{
     path('#861831','M'+(x-10)+' 120h22l-1 20 -4 5h-15l-4 -6Z');
     c.save();c.translate(x,0);
     paint(red,'M-6 129l16 -5 -1 10 -7 4h-7Z');
     path('#4c2832','M-10 140l17 1 3 6q11 0 12 9l-3 3h-30l-1 -5Z');
     paint('#2e1a2a','M-10 143H7l1 5 -10 1 -3 4 25 1 1 4h-31Z');
     pen('#ac6953',2,'M2 151l7 -2 6 1M-7 145h6');pen(ink,2,'M-10 155h30');
     path('#63383c','M-11 138l20 1 1 5h-22Z',ink,1.7);
     box(honey,-4,140,4,3);c.restore();
   })
 }
 function sack(){
   path('#80402e','M61 81Q49 68 37 63l-6 3 1 8q-8 -8 -13 -3l3 8 13 5Q15 85 10 101Q-2 137 32 141Q64 146 71 117L70 93Z');
   paint('#b95a31','M37 85Q15 87 11 109Q8 126 32 131Q52 130 56 105L49 86l-7 10 1 -10Z');
   paint('#e78c41','M12 109Q14 91 33 87l-7 6 9 -3 -12 7 -6 15Z');
   pen('#ffc35b',2,'M13 105l4 -8 6 -5M32 68l2 5M24 74l4 2');
   pen('#57212b',2,'M22 135l10 2 7 -1M45 87l2 8M35 88l-7 8M41 83l-9 -9');
   path('#eb8a29','M34 79l13 -2 6 5 -17 4Z',ink,1.5);
   pen(honey,2,'M39 81l8 -1');glint(24,111,6,'#ef9848');glint(35,104,3,'#ec9542')
 }
 function coat(){
   path('#941831','M69 77Q51 83 54 104L48 122Q57 137 84 127Q101 135 118 124L110 103Q114 84 99 78Z');
   paint(red,'M69 83L94 84 105 93 110 120Q105 126 88 122L85 116 70 123 54 120l7 -9Z');
   paint(scarlet,'M99 93l4 5 5 19 -9 -6ZM64 114l16 2 -12 4 -11 -1Z');
   path(ice,'M52 119Q70 126 82 115L86 94 67 86 103 83 93 99 91 115Q100 122 114 117Q121 121 116 127Q104 135 87 125Q78 136 52 129Q45 125 52 119Z',outline,1.7);
   paint(pale,'M56 123Q78 127 85 115L90 99V115Q94 124 113 120L116 123Q98 130 87 120Q75 132 55 126Z');
   path('#422238','M55 103Q83 109 111 103L113 112Q85 118 53 112Z');
   pen('#895045',2,'M57 105l24 3M103 106l7 -1');
   path('#ec8b26','M82 104H99V116H82Z',ink,1.8);
   box(gold,84,105,14,2);box(gold,83,106,2,8);box('#512131',86,108,9,5);box(honey,92,109,5,2);
   glint(98,105,3);
 }
 function parcel(){
   path('#235f76','M110 100H141V124H110Z');
   box('#389c9d',112,103,23,17);box('#66d9b8',113,106,20,2);
   path('#56c9aa','M108 96H143V104H108Z',ink,1.6);
   box('#a2f9ce',110,97,30,2);box('#d77724',122,98,8,25);
   box(honey,123,97,5,25);
   path(honey,'M126 96Q110 97 111 89Q114 81 126 93Q133 81 139 87Q146 95 126 96Z',outline,1.7);
   pen('#9e3530',2,'M116 90l7 4M130 94l6 -5');box(gold,123,92,6,6);
   glint(141,90,4);glint(116,115,3)
 }
 function farArm(wave,give,deny){
   joint(106,91,-.94*wave+.33*give+.23*deny,()=>{
     path('#a91e36','M102 83Q115 79 120 98L124 103 112 111 105 105Z');
     paint(scarlet,'M109 87Q115 88 120 102L115 103Z');
     joint(118,101,-.72*wave-.56*give+.3*deny,()=>{
       path('#653135','M115 108Q108 115 119 117Q128 127 135 117Q139 108 129 105Q131 98 125 99Q121 100 121 105Z');
       paint('#a7563c','M124 108Q134 105 134 114Q131 110 126 113ZM124 104l1 -3 3 1 -2 3Z');
       path(pale,'M109 106Q110 101 120 96Q126 95 127 102L119 114Q111 116 109 106Z',outline,1.8);
       paint(ice,'M111 106L116 108 124 103 118 113 113 112Z');
     })
   });
 }
 function nearArm(){
   path('#a21a30','M65 82Q49 79 45 97Q43 107 56 111Q66 115 74 100Z');
   paint('#e7303a','M52 88Q46 96 53 105L62 107 56 100 62 87Z');
   pen('#ff704f',2,'M49 94l3 -4 4 -1');
   path('#713336','M54 82Q65 78 79 96L73 104 54 90Z',outline,1.5);
   path(ice,'M57 88Q60 82 67 85L73 100Q73 107 63 107Q54 103 57 88Z');
   paint(pale,'M59 88L64 86 63 92 70 102 66 105Q57 101 59 88Z');
   path('#814232','M65 90Q62 80 74 81Q84 82 84 91Q85 97 80 99L69 98Z');
   paint('#ae6040','M67 87Q68 81 76 84L80 88 74 88 67 91Z');
   pen('#451f27',1.8,'M81 91Q74 88 74 94l4 3');pen('#e18b53',1.4,'M69 86l4 -1')
 }
 function cap(t){
   path('#9e1d34','M39 40Q28 9 65 7Q94 3 116 37L77 44 58 26 45 41Z');
   paint('#d6253b','M40 32Q39 9 64 9Q90 8 107 30L80 36 65 16 60 17 61 24 48 24Z');
   paint('#f54341','M41 30Q44 10 64 10L78 15 67 14 71 18 58 15 49 23Z');
   pen('#ff9363',1.7,'M44 21l7 -7 7 -1');pen('#76142c',2,'M51 31l9 -12 5 11M69 25l12 5');
   joint(44,30,.19*Math.sin(t*2.7),()=>{
     path(ice,'M29 40L30 35 33 35 36 32 42 32 44 35 48 36 48 43 45 46 41 46 37 49 31 47Z');
     paint(white,'M31 40L34 36 38 34 44 36 44 41 40 41 37 45 31 43Z');
   })
   path(ice,'M47 48Q57 35 74 29L79 29 84 26Q102 21 113 28Q119 28 120 37L118 41Q99 36 86 42L71 46 54 57Q45 57 47 48Z');
   paint(pale,'M49 49Q57 37 75 31L82 31 85 28Q115 20 118 36L113 35 109 32 102 34 97 32 76 39 72 43 66 43 51 53Z');
   pen('#fffef3',2,'M57 42l14 -7M86 29l13 -2 5 1');
   pen('#a17b91',1.5,'M64 46l5 -3M94 37l4 -1M52 52l5 -2');
 }
 function mikiHead(t,look,happy,sad){
   path('#39202a','M57 37Q83 20 112 34L123 44 118 44Q125 50 125 55L120 53 119 65 122 70 109 76 94 72 68 76Q50 82 50 71L44 70 49 65Q42 63 41 57L48 58Q43 47 57 37Z');
   path('#e88b62','M65 54Q90 34 111 43L118 53 117 67 108 78 86 80 65 69Q55 71 55 62Q55 57 65 59Z');
   paint('#ffc092','M70 57L98 43 112 47 116 54 115 66 105 74 78 72Z');
   pen('#b35c4c',1.5,'M59 62l4 1 1 3');
   // Tufts of dark hair under the fur trim
   path('#3b2127','M53 51Q65 29 106 31Q120 33 123 45L117 43 120 52 110 46 107 42 105 50 101 46 96 43Q97 51 88 55L90 47Q80 57 72 58L75 53 68 59 66 67 62 57 52 59Z',ink,1.7);
   paint('#683334','M54 52L69 38 103 34 113 40 104 39 100 42 94 39 91 47 90 40 74 52 79 45 64 54 67 49Z');
   pen('#8f5142',1.6,'M61 48l6 -4M81 42l7 -4M107 38l4 1');
   for(let j=0;j<2;j++){
     let x=j?109:83,y=59;
     const brow=sad?(j?-.22:.22):j?.12:-.12;
     joint(x,y-6,brow,()=>pen('#4b2324',2.4,'M'+(x-5)+' '+(y-6)+'q5 -3 10 0'));
     if(blink(t)||happy>.62){
       pen(ink,2.4,'M'+(x-5)+' '+(y+2)+'q4 -5 9 -1');
     }else{
       oval('#fff1ca',x,y+1,6,5);oval('#301829',x+look,y+1,4.2,5.6);
       box('#95513b',x+look-2,y+3,4,2);box(white,x+look-2,y-2,2,2);
       pen(ink,1.8,'M'+(x-5)+' '+(y-2)+'q4 -3 10 -1')
     }
     oval('#f07862',j?112:76,65,4.4,1.6)
   }
   path('#81332b','M65 65L70 68 69 63Q81 73 96 67L111 69 117 64 118 75 115 74Q115 84 106 88L106 92 101 91 94 97 84 94 81 95 76 90 71 89 71 85Q62 83 62 73L65 75Z');
   paint('#a44026','M68 71Q82 76 100 72L115 71 112 82 110 79 103 87 102 84 97 89 95 87 91 91 79 85 81 89 73 83Z');
   pen('#cf5c2e',2,'M72 76l3 5M84 82l4 4M104 84l4 -4');
   if(happy>.4)oval(ink,97,76,6,4);else pen(ink,1.8,sad>.45?'M93 78q4 -6 8 0':'M91 75q5 6 12 0');
   path('#ad4627','M96 68Q91 62 84 68Q80 73 75 70Q79 80 89 76L97 72Q113 82 117 70L112 71Q103 62 96 68Z','#532126',1.5);
   pen('#e36b34',1.7,'M84 71l5 -3M104 68l6 4');oval('#fa9063',97,65,5,3.8);box('#ffe3a2',96,63,3,2);
   cap(t);
 }
 function santa(t,v){
   const give=v.give,deny=v.deny,wave=v.wave;
   const breathing=Math.sin(t*2.5),level=Math.round(breathing*1.1-give*2+deny);
   joint(77,90,0,()=>{
     joint(67,121,0,()=>boot(67,.05),-1,1);boot(100,-.05);
     c.save();c.translate(0,level);
     joint(58,85,.025*Math.sin(t*2.5-.45)-give*.06,sack);
     farArm(wave,give,deny);coat();
     joint(85,86,.024*Math.sin(t*1.6)+.06*wave-.08*give+.14*deny,()=>mikiHead(t,v.look,give,deny));
     joint(58,88,.03*breathing,nearArm);
     if(give>.01)joint(125,110,-.08*give,parcel,give,give);
     c.restore();
   },v.flip?-1:1,1);
 }
// Portrait palettes are in route order. Shadow, local color, reflected light and rim.
 const hair=[
   ['#251820','#422529','#673631','#a05e48'],
   ['#391b22','#653126','#98452f','#c77c52'],
   ['#21151b','#392123','#5b302c','#875044'],
   ['#5b1d1e','#a03121','#d95221','#ff9450'],
   ['#1e141a','#372024','#54332e','#93533c'],
   ['#381a1b','#693121','#984625','#c9753e'],
   ['#633834','#a2634c','#ca8b69','#ffbd82'],
   ['#411820','#772822','#ae4026','#e5733c']
 ];
 function resident(id,t,fixed){
   const [dark,base,lit,shine]=hair[id];
   const short=id===0||id===4,curls=[3,6,7].includes(id),straight=id===5;
   const beat=t*2.15+id,dy=fixed?0:Math.round(Math.sin(beat)*.85);
   const tilt=fixed?0:Math.sin(beat*.41)*.036+(id%2===0?.025:-.03);
   const sway=fixed?0:Math.sin(beat-.4)*.042;
   const eye=(!fixed&&blink(t,id)),gaze=fixed?0:Math.round((xPointer-.48)*3);
   function both(fn){for(let side of [1,-1])joint(72,0,0,()=>fn(side),side,1)}
   function back(){
     if(short){
       path(dark,'M39 32Q28 52 33 63L26 62Q27 72 36 74L28 78 39 80 37 86 47 84 44 93 62 87 81 89 98 85 105 85 100 79 113 76 109 71 116 64 111 53 107 34Z');
       both(()=>paint(base,'M36 58L33 69 44 68 39 76 50 72 51 84 57 70Z'));
     }else{
       path(dark,'M34 38Q32 61 24 83L12 122H133L117 74 105 33Z');
       both(side=>{
         joint(39,44,sway*side,()=>{
           if(curls){
             path(base,'M50 24Q22 26 29 45Q14 52 21 66Q6 76 19 88Q3 92 11 109Q3 115 7 125L55 128 58 47Z');
             paint(lit,'M34 37Q29 48 36 51Q19 54 28 68Q13 75 29 84Q14 99 19 109L14 105Q11 96 24 86Q7 76 24 66Q16 57 30 47Z');
             pen(dark,2,'M27 58Q23 70 36 71Q18 76 27 82Q40 88 23 98T29 120');
             path(base,'M39 68C20 66 8 53 22 48C29 46 31 54 25 55Q17 52 24 51Q21 60 41 59',dark,1.7)
           }else{
             path(base,straight?'M67 18Q29 20 31 59Q27 96 15 119L39 132 64 79Z':'M64 16Q32 17 34 52Q35 63 23 77C7 95 33 95 12 111L14 124 44 128 62 70Z');
             pen(lit,2.4,straight?'M38 43Q38 98 24 116':'M39 51C45 70 21 80 28 90Q34 104 21 113');
             pen(dark,2,straight?'M44 76L36 114':'M44 65Q27 85 35 96T25 123')
           }
         })
       })
     }
   }
   function torso(){
     path('#29212a','M17 130Q23 104 52 99L61 95H84L93 99Q123 104 128 130Z');
     paint('#19141f','M26 112L39 105 55 106Q68 119 89 110L103 113 110 107 117 111 115 120H28Z');
     pen('#4d383b',2,'M27 112L37 106 48 104M103 106l6 2 6 6');
     path('#e49774','M62 82H84V101Q76 105 62 100Z');
     paint('#a44840','M64 87L83 88 83 98 64 93Z');
     path('#33252b','M55 95Q73 105 90 95L94 101Q74 117 52 101Z',ink,2);
     pen('#604143',1.5,'M56 100Q73 111 90 100');
     if(id===1||id===3){
       pen(id===1?'#bd9481':'#d79741',1.2,'M53 98L77 112 96 98');
       if(id===1)pen('#fdd8c2',2,'M77 111v10M73 114h8');
       else{glint(77,114,6,honey);glint(85,112,3,gold)}
     }
   }
   function glasses(){
     if(id===2){
       path('#fec09933','M49 57L77 58 75 69Q74 75 62 75Q51 75 51 67Z',ink,3);
       path('#fec09933','M83 58L107 57 106 67Q105 76 95 75Q83 75 83 66Z',ink,3);
       pen(ink,3,'M76 62Q80 60 84 62M49 59l-7 -2');
       pen('#ffdfbb',1,'M53 59h6M86 59h5')
     }else{
       const round=id===4;
       pen(ink,4,'M42 55L53 59H105M74 61H85');
       if(round){
         oval('#281d25',63,62,14,12,ink,3);oval('#281d25',95,62,12,12,ink,3)
       }else{
         path('#291e28','M49 54H77L75 67 72 71H56L52 68Z',ink,3);
         path('#291e28','M82 54H108L106 67 103 71H89L85 68Z',ink,3)
       }
       for(let x of [54,86]){
         pen('#654444',2.2,'M'+(x+2)+' 58h4l-4 5m5 1l4 -6');
         pen('#92655a',1.3,'M'+(x+1)+' 58h4');
         let r=Math.max(0,Math.sin(t*1.6-.9)-.77)*16;
         if(!fixed&&r>0)glint(x+4,58,r)
       }
     }
   }
   function face(){
     path('#ee9973','M43 40Q61 17 96 33Q107 40 104 67Q103 83 84 91Q78 94 72 91Q54 86 47 72Q38 74 36 63Q35 55 43 57Z');
     paint('#ffbf93','M54 46Q75 40 95 36L102 49 103 68Q100 82 84 89Q77 93 71 89L56 80 51 68Z');
     paint('#ffd4ab','M62 51L89 42 100 52 99 69 89 77 69 82 59 73Z');
     paint('#db765f','M41 62l4 -1 1 7 -3 -3 -1 3Z');
     pen('#b15646',1.2,'M39 63Q40 57 45 63');

     for(const side of [1,-1]){
       const xx=side===1?64:94;
       c.save();c.translate(xx,62);c.scale(side===1?1:-.88,1);
       oval('#f79477',-3,9,6.6,2.1);
       pen('#ffc5a4',1,'M-6 8l-1 2M-2 8l-1 2');
       pen(dark,2.6,id===3?'M-8 -11Q-2 -15 5 -11':'M-7 -11Q-4 -14 5 -11');
       if(eye||id===3&&side===1){
         pen(outline,2.7,'M-7 1Q-1 -3 6 0');pen(outline,1.5,'M-6 1l-4 -3')
       }else{
         oval('#fff1dc',0,0,8.4,6);
         let ex=side*(gaze+1);
         oval('#311923',ex,0,5.6,6.3);
         oval(id===3?'#466358':'#995337',ex,3,4,2.7);
         box('#371f26',ex-2,-4,4,7);box(white,ex-3,-3,2.6,2.6);box(pale,ex+1,2,1.5,1.5);
         path('#20121c','M-10 -7L-6 -6Q2 -9 8 -4L8 -2Q1 -5 -7 -2L-10 2 -9 -3 -13 -6 -9 -5Z',ink,1);
         pen('#743632',1,'M-6 5l-2 -1')
       }
       c.restore()
     }
     pen('#bc594b',1.7,'M82 68l-1 2 -2 0');
     pen('#732e32',1.8,id===3?'M75 77Q81 82 87 76':id===0?'M77 78H85':'M78 78q3 -2 7 -1');
     if(id===1)box('#722e29',57,70,2,2);
     if(id===4){
       path('#332021','M45 65L52 74 63 80 70 76Q80 71 91 76L98 77 104 68 103 83 98 90 90 94 84 95 80 99 68 95 61 95 50 87Z');
       paint('#efab80','M70 82Q81 76 92 81L90 86 83 84 80 82 76 85 70 85Z');
       pen('#562d26',2,'M56 81l3 5M63 85l7 6M94 86l-4 4')
     }
   }
   function waves(side){
     const push=side<0?(straight?-9:curls?-4:-7):0;
     c.save();c.transform(1,0,push/45,1,-push*18/45,0);
     joint(73,24,sway*side,()=>{
       const locks=curls?'M77 25C55 25 72 51 49 56C19 62 59 68 42 87C27 96 58 101 43 123L18 124C37 108 1 100 23 84C42 70 3 62 26 43C37 36 20 19 49 13Q69 0 77 16Z':
        straight?'M73 24Q51 34 49 51L49 85Q50 104 64 123H39Q25 103 32 51Q31 3 74 9Z':
        'M76 24Q72 30 71 36Q68 51 49 59C32 67 70 76 51 94Q44 102 53 125L31 123Q22 110 31 96Q38 91 31 77Q22 64 35 49Q30 29 45 17Q66 3 76 16Z';
       path(base,locks,ink,2);
       if(curls){
         paint(lit,'M72 18Q57 12 46 24Q40 27 30 24Q34 33 50 30Q64 21 61 37Q61 46 43 53L38 53Q59 40 52 37Q47 47 32 48Q24 50 21 59Q22 47 36 42Q33 34 35 28Q50 6 72 18Z');
         pen(dark,2,'M70 21Q57 16 56 33Q55 44 38 51Q25 56 35 64T36 87Q22 98 37 109Q41 115 36 122M41 33Q39 43 29 44');
         pen(lit,3,'M38 60C32 70 53 73 37 85Q25 94 39 104Q44 110 41 117M26 90Q20 96 27 102');
         pen(shine,1.8,'M37 39l3 -4M43 39l4 -5M49 35l4 -6M29 52l5 -2M32 89l-3 5');
         if(id!==7&&!(id===3&&side>0))path(base,'M33 35C14 42 14 20 25 21Q31 20 30 26L26 26Q19 25 23 30Q28 34 39 25',dark,1.6)
       }else if(straight){
         paint(lit,'M36 54Q40 20 63 18L47 33 48 40 44 39 40 56 39 43ZM36 87L42 106 41 94 54 120H46Z');
         pen(dark,1.8,'M49 24Q28 63 40 101M46 66Q42 102 57 119');
         pen(shine,1.5,'M41 36l3 -3M38 44l1 -3M41 40l4 -3')
       }else{
         paint(lit,'M70 16Q46 27 45 43Q62 26 66 25Q57 41 42 50L35 60Q36 47 39 45Q39 22 70 16Z');
         pen(dark,2,'M73 20Q67 17 53 37T35 61Q33 70 43 81Q49 87 40 98Q32 109 44 120');
         pen(lit,3,'M42 66Q57 82 47 91T47 116M31 70l3 6');
         pen(shine,1.4,'M43 35l6 -6M49 36l5 -5M54 34l5 -4')
       }
     });c.restore()
   }
   function front(){
     if(short){
       both(side=>{
         c.save();if(id===4){c.beginPath();c.rect(0,37,144,72);c.clip()}
         joint(72,30,side*sway*.7,()=>{
           path(base,'M76 16Q60 2 43 14L30 14 35 21Q23 26 26 33L20 34Q25 43 34 43L27 51 32 51 29 58 39 54 46 62 50 49Q64 48 67 36L77 45 74 32Z');
           paint(lit,'M33 33Q50 5 70 18Q51 15 43 31L55 25 41 41 45 32 32 38Z');
           pen(dark,2,'M60 18Q45 21 38 40L30 41M64 27Q52 32 49 41M70 22Q64 36 56 40');
           pen(shine,1.5,'M41 28l4 -5M49 25l4 -4M57 30l4 -2')
         });c.restore()
       });
       path(base,'M65 18Q76 9 94 23Q72 18 80 50Q65 40 65 24',dark,1.8);
       if(id===4){
         path('#ba876d','M36 43L38 25Q44 7 70 6Q98 2 106 30L101 38 54 44Z');
         paint('#e0b293','M41 36L42 23Q55 6 80 10Q98 14 100 26L84 23 54 34Z');
         pen('#935b4f',1.5,'M63 10Q49 21 55 37M85 11Q79 20 81 27');
         path('#d7a47f','M51 40Q86 22 106 27L118 39 115 43Q93 37 70 47L61 47Z');
         pen('#f6c995',1.8,'M59 40Q85 26 102 29')
       }
     }else{
       path(base,'M38 35Q45 6 72 12Q96 4 105 31L91 40Q80 24 62 39Z');
       both(waves);
       if(straight){
         path(base,'M46 42Q46 9 75 9Q105 10 103 48L95 51 91 37 91 50 81 51 79 39 78 51H65L64 38 61 51 50 53Z',dark,1.6);
         paint(lit,'M52 34Q63 23 95 30L99 41 85 37 84 40 70 37 68 41 56 39 51 44Z');
         pen(dark,1.6,'M65 23L61 45M78 13L78 43M88 25L91 35');
         pen(shine,2,'M57 35h5M66 33h9M82 32h5M93 33h3')
       }else{
         path(base,'M64 18Q74 8 84 17L86 39Q79 28 70 37L67 28',dark,1.5);
         pen(lit,2,'M71 18l4 4 1 6M82 20l-3 4')
       }
     }
   }
   c.save();c.translate(0,dy);
   joint(72,85,tilt,back);torso();
   joint(72,85,tilt,()=>{
     face();front();
     if(id===6||id===3||id===5){
       joint(46,70,sway*5,()=>{
         const jewel=id===3?honey:white;
         oval(jewel,46,71,2,2,outline,1);
         if(id!==5){pen(outline,1,'M46 73v6');oval(jewel,46,77,2.4,3.8,outline,1);glint(47,75,2)}
       })
     }
     if(id===0||id===2||id===4)glasses()
   });
   c.restore()
 }

// Each frame is drawn in local joint space and sampled to a fixed-size pixel grid.
 const buffer=document.createElement('canvas');
 buffer.width=462; buffer.height=504;
 c=buffer.getContext('2d');c.scale(3,3);c.lineJoin='round';c.lineCap='round';
 let actors=new Map(),mode='idle',last=-1,xPointer=.5,epoch=0;
 const still=matchMedia('(prefers-reduced-motion: reduce)');
 
 function render(el,actor,t,dt){
   const {id,ctx,v}=actor;
   c.clearRect(0,0,154,168);
   if(id==='miki'){
     const inMenu=el.id==='hero';
     const phase=(t+1.9)%6.7;
     const waving=phase<2.8&&inMenu;
     const easing=1-Math.exp(-dt*12);
     const state=still.matches?'idle':mode;
     v.give+=((state==='gift'?1:0)-v.give)*easing;
     v.deny+=((state==='no'?1:0)-v.deny)*easing;
     const wave=(waving||inMenu&&state==='gift')?1+.13*Math.sin(t*9):0;
     v.wave+=(wave-v.wave)*easing;
     v.look=Math.round((inMenu?.72-xPointer:xPointer-.36)*2);
     v.flip=inMenu;
     if(inMenu)v.give=0;
     santa(t,v);
   }else resident(id,t,v.fixed);
   const {width:w,height:h}=el;
   ctx.clearRect(0,0,w,h);ctx.drawImage(buffer,0,0,w*3,h*3,0,0,w,h)
 }
 function mount(el,id,fixed=false){
   const main=id==='miki';
   el.width=main?154:144;el.height=main?168:120;
   const ctx=el.getContext('2d');ctx.imageSmoothingEnabled=false;
   const actor={ctx,id,v:{give:0,deny:0,wave:0,look:0,fixed}};
   render(el,actor,1.8,0);
   if(!fixed) actors.set(el,actor);
 }
 function loop(now){
   if(now-last>48){
     const dt=Math.min(.09,(now-last)/1000);last=now;
     const t=(now-epoch)/1000;
     for(const [el,actor] of actors)if(el.offsetWidth)render(el,actor,t,dt)
   }
   if(!still.matches) requestAnimationFrame(loop)
 }
 function motion(){
   if(still.matches){for(const [el,actor] of actors)render(el,actor,1.8,1)}
   else requestAnimationFrame(loop)
 }
 still.addEventListener('change',motion);motion();
 addEventListener('pointermove',ev=>{xPointer=ev.clientX/innerWidth},{passive:true});
 return {mount,pose(value){mode=value},enter(){mode='idle';epoch=performance.now()}};
})();
