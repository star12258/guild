/* 季節、節日、冒險者說的話 */
const World=(()=>{
const pad=n=>String(n).padStart(2,"0"),D=s=>new Date(s+"T12:00:00"),iso=d=>d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate()),add=(s,n)=>{const d=D(s);d.setDate(d.getDate()+n);return iso(d)};
let lf=null;try{lf=new Intl.DateTimeFormat("en-u-ca-chinese",{month:"numeric",day:"numeric"})}catch(e){}
/* 農曆月日；閏月或裝置不支援時回傳 0 */
/* 初一用查過的日期（內建曆法 2027、2030 年會差一天） */
const CNY=["2027-02-06","2028-01-26","2029-02-13","2030-02-03","2031-01-23","2032-02-11"];
const lunar=s=>{const c=CNY.find(x=>x.slice(0,4)===s.slice(0,4));if(c){const n=Math.round((D(s)-D(c))/864e5);if(n>=-29&&n<29)return n<0?1231+n-1:101+n}try{const p={};lf.formatToParts(D(s)).forEach(x=>p[x.type]=x.value);return/^\d+$/.test(p.month)?+p.month*100+ +p.day:0}catch(e){return 0}};
const solstice=y=>{const n=y%100;return Math.floor(n*.2422+21.94)-Math.floor(n/4)};
const S={
 spring:{name:"春天",fall:"petal",hang:"blossom",say:["梨花開了，像下雪一樣","有花瓣掉在我頭上","蜜蜂也來上學耶","樹上長出新葉子了","春天的雲海軟軟的"],duo:[["你有聞到花香嗎？","有！是梨花"],["櫻花好漂亮","撿一片夾在課本裡"]]},
 summer:{name:"夏天",fall:"",hang:"peach",say:["水蜜桃的季節到了！","夏天的山上好涼，真幸運","你聽，有蟲在叫","太陽好大，記得戴帽子","記得多喝水喔"],duo:[["水蜜桃好香","我也想吃一顆"],["你看到獨角仙了嗎？","在哪裡？帶我去看"]]},
 autumn:{name:"秋天",fall:"leaf",hang:"apple",say:["楓葉變紅了","蘋果成熟了，好香","風涼涼的，好舒服","撿一片葉子當書籤","秋天的天空好高"],duo:[["這片葉子是紅的","我這片是橘色的！"],["蘋果跟水梨選哪個？","兩個都要"]]},
 winter:{name:"冬天",fall:"snow",hang:"persimmon",say:["手冰冰的，先搓一搓","好想看到下雪","外套穿好，不要感冒","好想喝一碗熱湯","冬天的星星特別亮"],duo:[["你會冷嗎？","動一動就不冷了"],["如果下雪你想做什麼？","堆一個跟我一樣高的雪人"]]}};
const F={
 newyear:{name:"元旦",hang:"star",prop:"year",boom:1,say:["新年快樂！","新的一年，新的格子","我的新年新希望是早睡早起","今年也請多多指教"],duo:[["新年新希望是什麼？","每天進步一點點"]]},
 cny:{name:"過年",hang:"lantern",prop:"cracker",boom:1,trim:["#f6bf45","#d43d2a"],say:["新年快樂，恭喜恭喜！","今年也要平平安安","年夜飯你最愛哪一道？","好想吃年糕","大家新的一年都進步"],duo:[["恭喜發財！","學業進步！"],["你家會圍爐嗎？","會，全家都回來了"]]},
 lantern:{name:"元宵節",hang:"lantern",prop:"rabbit",sky:"lantern",trim:["#f6bf45","#f08a76"],say:["元宵節快樂！","來猜燈謎吧","你的燈籠是什麼造型？","吃湯圓囉"],duo:[["猜猜看：什麼路不能走？","網路！"],["芝麻還是花生？","芝麻！"]]},
 children:{name:"兒童節",hang:"balloon",prop:"balloons",trim:["#d43d2a","#f6bf45","#4aa3c4"],say:["兒童節快樂！","今天是我們的節日！","想玩一整天","氣球飛得比山還高"],duo:[["兒童節想做什麼？","跟大家一起玩"]]},
 mother:{name:"母親節",hang:"carnation",prop:"bouquet",say:["媽媽，謝謝您","回家要幫忙做家事","卡片寫好了，字很整齊","記得跟照顧你的人說謝謝"],duo:[["你要送什麼？","我要送一個大擁抱"]]},
 dragon:{name:"端午節",hang:"zongzi",prop:"zongzi",say:["端午節快樂！","聞到粽葉的香味了","你會立蛋嗎？","划龍舟，大家要一起出力"],duo:[["你吃南部粽還是北部粽？","好吃的我都可以"],["一二、一二！","划到山頂去！"]]},
 school:{name:"開學",hang:"pencil",prop:"pencil",say:["開學了，好久不見！","新課本有新書的味道","這學期一起加油","我換新座位了"],duo:[["暑假去哪裡玩？","幫家裡顧果園"]]},
 moon:{name:"中秋節",hang:"pomelo",prop:"rabbit",moon:1,say:["中秋節快樂！","今晚的月亮一定很圓","柚子皮可以當帽子","在山上看月亮最清楚"],duo:[["月亮上有兔子嗎？","我好像看到耳朵了"],["月餅分你一半","謝謝，柚子也分你"]]},
 teacher:{name:"教師節",hang:"heart",prop:"bouquet",say:["老師，教師節快樂！","謝謝老師陪我們爬山","今天要特別有禮貌","卡片要偷偷放在桌上"],duo:[["要跟老師說什麼？","老師，您辛苦了"]]},
 national:{name:"國慶日",hang:"star",prop:"barrel",boom:1,say:["國慶日快樂！","煙火好漂亮","連假要去哪裡玩？"],duo:[["你有看過煙火嗎？","有，像花一樣打開"]]},
 halloween:{name:"萬聖節",hang:"pumpkin",prop:"pumpkin",trim:["#ee8a2c","#6d5bb5"],say:["不給糖就搗蛋！","猜猜我扮的是誰","南瓜在對我笑","糖果要分享才好吃"],duo:[["你要扮什麼？","會寫功課的吸血鬼"],["那邊有聲音……","是我的肚子在叫"]]},
 dongzhi:{name:"冬至",hang:"tangyuan",prop:"bowl",say:["冬至要吃湯圓","吃了湯圓又長一歲","今天的夜晚最長","紅的白的我都要"],duo:[["你要吃幾顆湯圓？","跟我的歲數一樣多"]]},
 xmas:{name:"聖誕節",tree:"xmas",hang:"bulb",prop:"gift",hat:"santa",trim:["#d43d2a","#f6bf45","#59a869"],say:["聖誕快樂！","聽到鈴鐺聲了嗎？","山頂有一顆好亮的星星","我想把禮物送給好朋友","雪橇爬得上梨山嗎？"],duo:[["你想要什麼禮物？","想要一場雪"],["交換禮物你準備什麼？","祕密，先不告訴你"]]},
 party:{name:"",hang:"star",prop:"cake",trim:["#d43d2a","#f6bf45","#4aa3c4"],say:["今天是特別的日子！","大家一起慶祝","好期待喔"],duo:[["準備好了嗎？","準備好了！"]]}};
const LIST=[...Object.keys(S),...Object.keys(F).filter(k=>k!=="party")];
const season=s=>{const m=+s.slice(5,7);return m<3||m===12?"winter":m<6?"spring":m<9?"summer":"autumn"};
function fest(s,own){const y=+s.slice(0,4),md=+s.slice(5,7)*100+ +s.slice(8),L=lunar(s);
 for(const l of own||[]){const m=/^(\d{1,2})\/(\d{1,2})\s*(.*)$/.exec(l);if(m&&+m[1]*100+ +m[2]===md)return{k:"party",name:m[3]||"特別的日子"}}
 const d=solstice(y);if(md===1200+d)return{k:"dongzhi"};
 if(L>=1225&&L<1300||L>=101&&L<=109)return{k:"cny"};if(L>=111&&L<=115)return{k:"lantern"};if(L>=501&&L<=505)return{k:"dragon"};if(L>=811&&L<=816)return{k:"moon"};
 if(md>=1231||md<=104)return{k:"newyear"};if(md>=1215&&md<=1226)return{k:"xmas"};if(md>=401&&md<=405)return{k:"children"};
 const w=(8-new Date(y,4,1).getDay()-1)%7,mo=508+(w<0?w+7:w);if(md>=mo-6&&md<=mo)return{k:"mother"};
 if(md>=829&&md<=905)return{k:"school"};if(md>=922&&md<=928)return{k:"teacher"};if(md>=1007&&md<=1010)return{k:"national"};if(md>=1023&&md<=1031)return{k:"halloween"};return null}
function theme(s,own,force){let k,f=null;if(force){if(S[force])k=force;else{f={k:force};k={newyear:"winter",cny:"winter",lantern:"winter",xmas:"winter",dongzhi:"winter",children:"spring",mother:"spring",dragon:"summer",school:"summer"}[force]||"autumn"}}else{k=season(s);f=fest(s,own)}
 const a=S[k],b=f?F[f.k]:null;return{key:(b?f.k:"")+k,season:k,fest:b?f.k:"",name:b?f.name||b.name:"",fall:a.fall,fruit:a.hang,hang:b?b.hang:a.hang,prop:b?b.prop:"",tree:b&&b.tree||"",hat:b&&b.hat||"",boom:b&&b.boom,sky:b&&b.sky||"",moon:b&&b.moon,trim:b&&b.trim||null,say:a.say,duo:a.duo,fsay:b?b.say:[],fduo:b?b.duo:[]}}
/* 平常的話：鼓勵和五年級閒聊。不提誰沒交作業 */
const SAY=["加油，一格一格來就好！","今天的雲海好漂亮","爬高一點，看得更遠","等一下下課要打球嗎？","我的鉛筆又變短了","誰看到我的橡皮擦？","我昨天夢到自己會飛","想了好久，終於懂了！","深呼吸，山上的空氣最棒","你看，那座是雪山嗎？","我的字越來越整齊了","體育課是今天嗎？","圖書館有新書耶","我今天有喝水，你呢？","慢慢來，比較快","錯了就訂正，沒關係","山是教室，雲是黑板","我的鞋帶又鬆了","在這裡上課好幸福","大家一起走，比較不累","你很棒，我有看到","等一下換我當小老師","剛剛有一隻鳥飛過去","我的水壺放在哪裡？","不會的題目先圈起來","今天也要好好相處"],
DUO=[["下課要玩什麼？","鬼抓人！算我一個"],["這一格風景好好","上面那格更漂亮，走！"],["我剛背完成語","真的嗎？我考你"],["這題我卡住了","哪一題？我陪你看"],["你早餐吃什麼？","蛋餅！你呢？"],["你長大想做什麼？","還在想，先爬到山頂"],["等我一下！","好，我在這裡等你"],["我今天有點累","休息一下，我陪你走"],["雲海好像棉花糖","害我肚子餓了"],["午餐有水果嗎？","希望是蘋果"],["你猜山頂有什麼？","旗子，還有好風景"],["可以借我一枝筆嗎？","拿去，慢慢寫"],["昨天的小日記寫什麼？","祕密，老師才知道"],["我們這隊叫什麼？","冒險者小隊！"],["你走路好快喔","因為我想看風景"],["剛剛謝謝你幫我","不客氣，換你幫別人"]],
UP=["往上一格！","交出去了，好輕鬆","又爬高一點了","嘿咻！","這一格的風景不錯","完成一項！","我上來了！"],
FIX=["訂正完成！","原來是這樣，我懂了","改好了，下次就會了","訂正完，心裡好踏實","錯的地方變厲害了"],
TOP=["登頂！風景好美","我到山頂了！","在山頂等大家喔","全部完成，好有成就感"],
AM=["早安！今天也一起加油","早安，昨天睡得好嗎？"],NOON=["肚子咕嚕咕嚕叫","午餐吃什麼呢？"],PM=["快放學了，書包整理好了嗎？","今天過得好快"],
BD=n=>[`祝${n}生日快樂！`,`${n}，今天你最大！`,`${n}，願望許大一點`,`一起幫${n}唱生日歌`],ME=["今天是我生日，謝謝大家！","我想好願望了","又長大一歲了！"];
/* 生日：當天，或接下來的週末、假日裡生日的人，提前在最後一個上學日慶祝 */
function birthdays(s,crew,off){const ds=[s];let d=s;for(let i=0;i<14;i++){d=add(d,1);const w=D(d).getDay();if(w&&w<6&&!off(d))break;ds.push(d)}const md=ds.map(x=>+x.slice(5,7)+"/"+ +x.slice(8));return crew.filter(a=>a.bday&&md.includes(a.bday))}
const pick=a=>a[Math.floor(Math.random()*a.length)];
let hist=[];const fresh=a=>{for(let i=0;i<6;i++){const x=pick(a),k=String(x);if(!hist.includes(k)){hist.push(k);if(hist.length>14)hist.shift();return x}}return pick(a)};
/* 決定下一段對話：回傳 [{who:"any"|"bday"|id, t}] */
function next(t,o){const R=Math.random();
 if(o.bday.length&&R<.4){const b=pick(o.bday);return Math.random()<.35?[{id:b.id,t:fresh(ME)}]:[{not:b.id,t:fresh(BD(b.name))},...(Math.random()<.5?[{id:b.id,t:pick(["謝謝！","謝謝你記得","好開心！"])}]:[])]}
 if(o.own.length&&R<.55)return[{t:fresh(o.own)}];
 if(t.fsay.length&&R<.75)return Math.random()<.4?fresh(t.fduo).map(t=>({t})):[{t:fresh(t.fsay)}];
 if(R<.82)return Math.random()<.35?fresh(t.duo).map(t=>({t})):[{t:fresh(t.say)}];
 if(o.now){const h=new Date().getHours();if(R<.87){if(h<9)return[{t:fresh(AM)}];if(h===11)return[{t:fresh(NOON)}];if(h>=15&&h<17)return[{t:fresh(PM)}]}}
 return Math.random()<.5?fresh(DUO).map(t=>({t})):[{t:fresh(SAY)}]}
return{theme,birthdays,next,up:()=>fresh(UP),top:()=>fresh(TOP),fix:()=>fresh(FIX),LIST:LIST.map(k=>[k,(S[k]||F[k]).name]),lunar,S,F}
})();
