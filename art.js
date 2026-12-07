// Ilustraciones propias, dibujadas según el nombre y los ingredientes de cada plato.
const ART = (() => {
  const INK = "#1b1b2a";
  const FISH = { salmon:["#ff7a45","#ffd0b5"], atun:["#c62f45","#e8818d"], lubina:["#f3d9cc","#fff6ef"], gamba:["#ff9566","#fff0e6"],
    anguila:["#8a4a1c","#c98a3d"], aguacate:["#a8c64e","#e3ee9b"], surimi:["#fff3ea","#e8453c"], pepino:["#6fae4f","#d9efc4"],
    pollo:["#e3a14a","#f6cd85"], ternera:["#8c4531","#b66a4e"], cerdo:["#d98a72","#f1bcaa"], pato:["#a8481f","#d9772f"], mango:["#ffb41f","#ffd86b"] };
  const S = `stroke="${INK}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"`;
  const c = (x,y,r,f,s=S) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${s}/>`;
  const e = (x,y,a,b,f,s=S) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${s}/>`;
  const p = (d,f="none",s=S) => `<path d="${d}" fill="${f}" ${s}/>`;
  const line = (d,col,w=3) => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>`;
  const g = (x,y,inner,k=1,rot=0) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${k})">${inner}</g>`;
  const many = (pts,fn) => pts.map(([x,y],i) => fn(x,y,i)).join("");
  const has = (t,w) => t.includes(w);
  const protein = (t,d="salmon") => has(t,"sake")||has(t,"salmon") ? "salmon" : has(t,"atun") ? "atun" : has(t,"lubina")||has(t,"pescado") ? "lubina"
    : has(t,"anguila") ? "anguila" : has(t,"gamba")||has(t,"langostino")||has(t,"ebiten") ? "gamba" : has(t,"aguacate")||has(t,"vegetar") ? "aguacate"
    : has(t,"surimi")||has(t,"cangrejo")||has(t,"california") ? "surimi" : has(t,"pepino") ? "pepino" : has(t,"pollo") ? "pollo"
    : has(t,"ternera") ? "ternera" : has(t,"cerdo") ? "cerdo" : has(t,"pato") ? "pato" : d;

  const plate = e(100,112,86,28,"#fffdf6") + e(100,110,68,19,"none",`stroke="#2f4a8a" stroke-width="2"`);
  const board = p("M14 104H186L174 126H26Z","#d9a25f") + p("M40 126v10M160 126v10");
  const rice = (x,y,k=1) => g(x,y, p("M-30 4Q-30-14 0-14T30 4Q28 16 0 16T-30 4Z","#fffdf6") + line("M-16 4h5M2 8h5M14 2h5","#d8d2c0",2.5), k);
  const slab = (x,y,f,k=1,rot=0) => { const [a,b]=FISH[f]; return g(x,y, p("M-34 4Q-26-18 4-17Q34-14 36 2Q20 12-6 10Q-24 12-34 4Z",a) + line("M-16-9q8 9 3 16M0-13q9 10 4 21M17-11q7 8 4 17",b,3), k, rot); };
  const nigiri = (x,y,f,k=1) => g(x,y, rice(0,8) + slab(0,-8,f), k);
  const maki = (x,y,f,k=1,outer=INK) => g(x,y, p("M-24 0v14a24 15 0 0 0 48 0V0",outer) + e(0,0,24,15,outer) + e(0,0,19,11,"#fffdf6",`stroke="none"`) + e(0,0,9,6,FISH[f][0],`stroke="${INK}" stroke-width="1.5"`), k);
  const ura = (x,y,f,top,k=1) => g(x,y, maki(0,0,f,1,"#fffdf6") + e(0,0,13,8,INK,`stroke="none"`) + e(0,0,8,5,FISH[f][0],`stroke="none"`) + (top ? line("M-17-7h2M-6-11h2M8-10h2M17-4h2M-19 5h2M14 8h2",top,3.5) : ""), k);
  const bowl = (inner,col="#2f4a8a") => inner + p("M28 78H172Q166 130 100 132Q34 130 28 78Z",col) + line("M44 98q56 18 112 0","#fffdf6",3) + p("M76 132h48l-4 9H80Z",col);
  const chopsticks = line("M120 62L190 14M132 66L196 28","#b5651d",5);
  const leaf = (x,y,k=1,rot=0) => g(x,y,p("M-14 0Q0-14 14 0Q0 14-14 0Z","#6fae4f")+line("M-9 0h18","#d9efc4",2),k,rot);
  const bits = f => many([[62,70],[92,60],[122,68],[142,76],[78,78],[108,76]],(x,y,i)=>g(x,y, f==="gamba" ? p("M-12 6Q-14-12 4-11Q16-8 12 4Q8-3 0-2Q-5 0-4 8Z",FISH.gamba[0]) : p("M-12-6L8-10L13 5L-7 10Z",FISH[f][0]),1,i*35));

  const dumpling = (x,y,col) => g(x,y,p("M-26 10Q-26-18 0-18T26 10Q0 20-26 10Z",col)+line("M-14-10l4 9M-1-15v11M12-11l-4 10","#c9a877",2.5));
  const bun = (x,y) => g(x,y,p("M-24 12Q-30-8-6-14L0-22L6-14Q30-8 24 12Q0 22-24 12Z","#fff1d6")+line("M-12-6q8 6 10-8M12-6q-8 6-10-8","#d3b48a",2.5));
  const shrimp = (x,y,rot=0) => g(x,y,p("M-30 6Q-26-20 8-14Q30-6 22 14Q16 2 4 2Q-12 2-18 14Z","#ff8f5a")+line("M-14-8l4 12M0-13v15M14-8l-6 12","#ffd9c4",2.5)+p("M22 14l12 4-6 8-8-9Z","#e8453c"),1,rot);
  const crunchy = (x,y,rot=0,col="#e9a93f",k=1) => g(x,y,p("M-24-4Q-22-18-6-13Q4-22 14-12Q30-10 24 5Q22 18 4 13Q-10 20-18 10Q-32 6-24-4Z",col)+line("M-10-4h2M6-6h2M-2 6h2M14 3h2","#a9641a",4),k,rot);

  function food(cat,t,num,note) {
    const f = protein(t);
    if (cat==="nigiri") { const big=has(note,"10"); const f2=has(t,"mixto")?"atun":f;
      return board + (big ? many([[48,70],[100,70],[152,70],[72,94],[128,94]],(x,y,i)=>nigiri(x,y,i%2?f2:f,.72)) + (has(t,"flameado")?line("M40 40q8-14 0-24M100 38q8-14 0-24M160 40q8-14 0-24","#ff7a1f",5):"")
        : nigiri(62,84,f,1.1)+nigiri(138,84,f,1.1)); }
    if (cat==="maki") return board + many([[52,86],[100,72],[148,86],[100,100]],(x,y)=>maki(x,y,f));
    if (cat==="futomaki") { const fried=has(t,"frito"); return board + many([[58,80],[142,80],[100,92]],(x,y)=>g(x,y,maki(0,0,has(t,"mixto")?"atun":f,1,fried?"#e0982f":INK)+e(-5,-2,5,4,FISH.aguacate[0],`stroke="none"`)+e(6,1,5,4,FISH.surimi[1],`stroke="none"`),1.4)); }
    if (cat==="uramaki") { const top = has(t,"picante")?"#e03b2f":has(t,"california")?"#ff8a1f":INK; return board + many([[52,86],[100,70],[148,86],[100,100]],(x,y)=>ura(x,y,has(t,"philadelphia")?"salmon":f,top)); }
    if (cat==="temaki") return plate + g(100,84, p("M-62-30L34-8L50 36Q-18 26-62-30Z",INK) + e(-14-4,-24,44,17,"#fffdf6") + slab(-26,-32,f,.8,-8) + p("M2-34l24-14 6 12-20 14Z",FISH.aguacate[0]) + (has(t,"picante")?line("M-40-36q12 8 22-2t24 2","#e03b2f",4):""));
    if (cat==="rolls") { const top = has(t,"anguila")?"anguila":has(t,"aguacate")?"aguacate":has(t,"langostino")?"mango":has(t,"angel")?"salmon":has(t,"tiger")?"gamba":null;
      return board + many([[36,92],[68,82],[100,76],[132,82],[164,92]],(x,y,i)=> g(x,y, ura(0,0,top?"surimi":"salmon",null,.95) + (has(t,"rainbow") ? slab(0,-3,["salmon","atun","aguacate","lubina","gamba"][i],.55)
        : top ? slab(0,-3,top,.55) : has(t,"almendra") ? e(-6,-4,8,4,"#e8c08a")+e(8,0,8,4,"#e8c08a") : has(t,"tempura") ? crunchy(0,-3,i*40,"#e9a93f",.5) : e(0,-2,12,7,"#ff6a2a"))))
        + line("M30 72q18-14 34 0t34-4t34 4t38 0", has(t,"langostino")?"#ffb41f":has(t,"angel")?"#fff3c9":"#7a3b12",4); }
    if (cat==="barcos") { const n=parseInt(note)||12; const shown=Math.min(n,Math.round(5+n/6));
      const pieces = many(Array.from({length:shown},(_,i)=>[40+(i%6)*24+(Math.floor(i/6)%2)*10, 92-Math.floor(i/6)*19]).reverse(),(x,y,i)=>i%3===0?maki(x,y,"atun",.55):i%3===1?nigiri(x,y,"salmon",.42):ura(x,y,"aguacate","#ff8a1f",.55));
      return has(t,"barco") ? line("M100 20v62","#7a4a24",5)+p("M102 20L146 48H102Z","#e8453c")+pieces+p("M6 94Q40 106 100 106T194 88Q184 134 140 134H56Q18 130 6 94Z","#b97435")+line("M30 118h136","#8a5224",3)
        : board + pieces; }
    if (cat==="sashimi") { const f2 = has(t,"mixto") ? ["salmon","atun","lubina"] : [f,f,f];
      return has(t,"carpaccio") ? plate + many([[62,106],[92,98],[124,100],[140,114],[108,118],[74,118],[100,108]],(x,y,i)=>e(x,y,26,11,FISH[f2[i%3]][0],`stroke="${INK}" stroke-width="1.5"`)) + leaf(100,102,.9) + line("M50 108q26-14 50 0t50 0","#e6c94a",2.5)
        : plate + leaf(46,96,1.6,-30) + many([[68,92],[100,88],[132,92]],(x,y,i)=>g(x,y,slab(0,0,f2[i],1.1,-62))) + c(152,108,9,"#a9d06a"); }
    if (cat==="tartar") { if (has(t,"tacos")) return plate + many([[62,86],[100,80],[138,86]],(x,y)=>g(x,y,p("M-22-6Q-20 34 0 34T22-6Z","#f0b955")+c(-8,-6,9,FISH[f][0])+c(8,-8,9,"#ffb41f")+c(0,-16,8,FISH.aguacate[0])));
      const col=FISH[has(t,"mixto")?"atun":f][0]; return plate + p("M60 108V76a40 14 0 0 1 80 0v32a40 14 0 0 1-80 0Z",col) + p("M60 94a40 14 0 0 0 80 0V108a40 14 0 0 1-80 0Z",FISH.aguacate[0]) + e(100,76,40,14,col) + many([[80,74],[96,70],[110,78],[122,72]],(x,y)=>p(`M${x} ${y}l9-3 3 8-9 3Z`,has(t,"mixto")?FISH.salmon[0]:FISH[f][1])) + leaf(102,62,.8,-20); }
    if (cat==="aperitivo"||cat==="nuevos"||cat==="frito"||cat==="tapas") {
      if (has(t,"udon")) return bowl(chopsticks+line("M48 78q14-26 28 0t28 0t28 0t22-4M56 70q18-22 32 0t36-2","#f7e6bd",7)+bits(protein(t)).replace(/translate\((\d+) /g,"translate($1 "));
      if (has(t,"sopa")) return bowl(e(100,78,72,12,"#f3c969")+many([[70,76],[104,72],[134,80]],(x,y)=>dumpling(x,y,"#fff1d6"))+leaf(90,80,.6));
      if (has(t,"edamame")) return plate + many([[66,100],[100,90],[132,102],[90,114],[122,82]],(x,y,i)=>g(x,y,p("M-30 0Q-20-14-8-8Q0-16 8-8Q20-14 30 0Q0 16-30 0Z","#86b84a")+line("M-14-2h2M0-3h2M14-2h2","#d9efc4",5),1,i*38-60));
      if (has(t,"wakame")) return bowl(many([[60,72],[80,62],[102,68],[122,60],[140,72],[92,76]],(x,y,i)=>g(x,y,p("M-22 4Q-14-18 0-6Q12-20 22-2Q8 14-22 4Z","#3f8f4a"),1,i*25-40))+line("M80 66h2M108 62h2M128 72h2","#fff1c9",4),"#1b2c57");
      if (has(t,"ensalada")) return bowl(many([[58,72],[84,62],[114,64],[142,72]],(x,y,i)=>leaf(x,y,2,i*40-60))+c(98,74,12,"#e8453c")+c(128,78,10,"#ffb41f")+c(70,80,9,"#e8453c"),"#b5532f");
      if (has(t,"gyoza")) { const col = has(t,"verdura")?"#d9e8b0":has(t,"gamba")?"#ffd9c4":"#fbe5b8"; return plate + many([[64,92],[108,84],[142,104],[92,110]],(x,y)=>dumpling(x,y,col)); }
      if (has(t,"saomai")) return bowl(many([[68,68],[100,62],[132,68]],(x,y)=>g(x,y,p("M-18 22Q-24-4-14-12H14Q24-4 18 22Z","#ffe08a")+c(0,-12,10,"#ff8a45"))),"#c48a4a");
      if (has(t,"xiaolong")) return bowl(many([[66,68],[100,60],[134,68]],bun),"#c48a4a");
      if (has(t,"zongzi")) return plate + p("M56 108L100 38L146 108Q100 126 56 108Z","#5f8f3a") + line("M68 90q32 14 66-2M80 70q22 10 40 0","#d9b36a",3);
      if (has(t,"rollito")&&cat==="frito") return plate + many([[76,88],[108,98],[94,110],[128,84]],(x,y)=>g(x,y,p("M-34-9H30a6 10 0 0 1 0 20H-34a6 10 0 0 1 0-20Z","#e9a93f")+line("M-22-8l8 17M0-8l8 17","#b8741f",2),1,-14));
      if (has(t,"sesamo")) return plate + many([[70,96],[108,86],[134,106],[96,112]],(x,y)=>c(x,y,19,"#dd9a3d")+line(`M${x-9} ${y-6}h2M${x+2} ${y-10}h2M${x+8} ${y+2}h2M${x-4} ${y+4}h2`,"#fff3d0",3));
      if (has(t,"takoyaki")) return board + many([[48,98],[84,92],[120,92],[154,98],[102,74],[68,76]],(x,y)=>c(x,y,18,"#d9893a")+line(`M${x-14} ${y-4}l7 6 7-8 7 8 7-5`,"#5a2c10",3.5)+line(`M${x-6} ${y-11}h3M${x+5} ${y-9}h3`,"#4f8f3a",3));
      if (has(t,"calamar")||has(t,"rejos")) return plate + many([[70,98],[104,86],[132,104],[96,112],[126,80]],(x,y)=>`<circle cx="${x}" cy="${y}" r="15" fill="none" stroke="${INK}" stroke-width="13"/><circle cx="${x}" cy="${y}" r="15" fill="none" stroke="#eab04a" stroke-width="8.5"/>`);
      if (has(t,"tempura")) return plate + shrimp(78,92,-30)+shrimp(116,86,20)+shrimp(128,106,-10)+(has(t,"mixta")?leaf(78,112,1.6,20)+crunchy(104,112,0,"#f0b955"):shrimp(90,110,10));
      if (has(t,"marisco")) return plate + shrimp(76,92,-20)+crunchy(118,86)+`<circle cx="124" cy="110" r="13" fill="none" stroke="#eab04a" stroke-width="9"/>`+crunchy(88,112,60);
      if (has(t,"bravas")||has(t,"patatas fritas")) return plate + many([[74,100],[96,86],[122,96],[104,110],[136,108],[84,112]],(x,y,i)=>g(x,y,p("M-14-10L10-13L15 8L-10 13Z","#f2c14e"),1,i*30)) + (has(t,"bravas")?line("M70 94q20-18 34 0t32 2","#e0442c",7):"");
      if (has(t,"alitas")) return plate + many([[74,96],[116,88],[108,112]],(x,y,i)=>g(x,y,p("M-30 8Q-36-14-6-14Q20-16 24 2L36 6a6 6 0 1 1-3 9L18 12Q-8 22-30 8Z","#c9731f"),1,i*24-20));
      if (has(t,"pato")) return plate + many([[66,100],[90,94],[114,94],[138,100]],(x,y)=>g(x,y,p("M-12-16Q10-18 12 18L-8 20Z","#f1c08a")+p("M-12-16Q10-18 10-4L-12-2Z","#a8481f"))) + leaf(58,116,1.2);
      if (has(t,"wantan")) return plate + many([[70,98],[108,86],[134,106],[96,112]],(x,y,i)=>g(x,y,p("M-24 8L-6-16L0-4L8-18L24 8Q0 20-24 8Z","#eeb04c"),1,i*20-30));
      if (has(t,"pollo")) return plate + many([[66,96],[96,90],[126,92],[98,112],[134,112]],(x,y,i)=>crunchy(x,y,i*40,"#e0982f",.9));
      if (has(t,"pimientos")) return plate + many([[72,98],[104,90],[132,102],[96,112]],(x,y,i)=>g(x,y,p("M-24-4Q0-16 24 4Q4 18-24-4Z","#3f8f4a")+line("M-24-4l-10-8","#2c6335",5),1,i*50-40));
      if (has(t,"jamon")&&!has(t,"bocadillo")) return board + many([[56,96],[92,88],[128,94],[96,106],[140,108]],(x,y,i)=>g(x,y,p("M-28-6Q0-20 28-2Q10 18-28-6Z","#b83a3f")+line("M-18-5q18-6 36 4","#f6d5c8",4),1,i*20-30));
      if (has(t,"bocadillo")) return board + p("M26 100Q34 54 100 54T174 100Z","#dd9a4a") + p("M30 100q16-10 34 0t34 0t34 0t38 0l-4 8H34Z","#b83a3f") + p("M30 108H170Q160 122 100 122T30 108Z","#eab76a") + line("M68 70l10 14M96 64l10 16M124 68l10 14","#a9641a",3);
      if (has(t,"pan")) return board + many([[60,88],[100,82],[140,88]],(x,y)=>g(x,y,p("M-18-20H18Q28-6 18 0V22H-18V0Q-28-6-18-20Z","#e9b055")+(has(t,"tomate")?p("M-10-8H10V14H-10Z","#e0553c",`stroke="none"`):"")));
      if (has(t,"queso")) return board + many([[58,94],[94,86],[130,94],[102,108]],(x,y)=>g(x,y,p("M-24 12L18-20L26 14Z","#f7d36a")+line("M-6 6h2M10-2h2","#c99a2a",5)));
      if (has(t,"oliva")&&!has(t,"berberecho")) return bowl(many([[64,72],[86,64],[110,70],[134,66],[98,80],[142,80]],(x,y)=>e(x,y,13,11,"#7e8f2f")),"#b5532f");
      if (has(t,"berberecho")) return plate + many([[66,96],[94,90],[82,112]],(x,y)=>g(x,y,p("M-16 6Q-16-14 0-14T16 6Z","#f0b98f")+line("M0-14v19M-9-9l4 14M9-9l-4 14","#b8745a",2))) + many([[122,90],[142,104]],(x,y)=>e(x,y,11,9,"#7e8f2f")) + crunchy(122,112,0,"#f2c14e",.8);
      if (has(t,"tortilla")) return plate + p("M54 92L132 70L150 102L60 112Z","#f2c14e") + p("M60 112L150 102V114L60 124Z","#d9912f") + line("M86 90h3M114 84h3M104 100h3","#c9791f",6);
      if (has(t,"pastel de arroz")) return plate + many([[70,100],[96,90],[124,96],[98,112],[134,112]],(x,y,i)=>g(x,y,p("M-20-8H20a6 8 0 0 1 0 16H-20a6 8 0 0 1 0-16Z","#fff3df"),1,i*35)) + line("M62 106q26-24 46-4t40 4","#d4452b",5);
    }
    if (cat==="arroz") {
      if (has(t,"ramen")) return bowl(chopsticks+e(100,78,72,13,"#e9a03f")+line("M52 76q12-10 24 0t24 0t24 0","#f7e6bd",5)+shrimp(118,66,-10)+e(76,66,17,13,"#fff7e8")+c(76,66,6,"#ffb41f")+leaf(146,76,.9),"#a62f2f");
      if (has(t,"tallarines")||has(t,"fideos")) { const col = has(t,"fideos")?"#fbf1d8":"#f0bd57"; return plate + line("M44 108q16-40 32-10t32-8t32 6t20 2M50 116q22-34 40-8t40-6t28 6M62 96q18-30 36-6t42-4",col,7) + bits(f).replace(/translate\((\d+) (\d+)\)/g,(m,x,y)=>`translate(${x} ${+y+18})`) + leaf(100,80,.8); }
      return bowl(p("M40 80Q56 40 100 42T160 80Z",has(t,"blanco")?"#fffdf6":"#f6dc8a") + (has(t,"blanco")?line("M72 66h5M98 56h5M122 68h5M104 74h5","#d8d2c0",3):
        has(t,"delicias") ? many([[70,70],[90,56],[112,62],[132,72],[100,74]],(x,y,i)=>c(x,y,5,["#6fae4f","#ff8a45","#e8453c"][i%3])) : `<g transform="translate(20 18) scale(.8)">${bits(f)}</g>`));
    }
    if (cat==="salteado") { const sauce = has(t,"limon")?"#ffe066":has(t,"agridulce")?"#e2502f":has(t,"picante")?"#c22f22":null;
      return plate + e(100,106,60,16,sauce||"#c9853a",`stroke="none"`) + `<g transform="translate(0 26)">${bits(f)}</g>` + (has(t,"bambu")?p("M60 110l30-22 8 8-28 22Z","#e8d48a"):"") + (has(t,"almendra")?many([[70,96],[104,110],[132,96],[96,88]],(x,y)=>e(x,y,9,6,"#e8c08a")):"")
        + (has(t,"verdura")?leaf(70,104,1.5)+c(130,112,9,"#ff8a45")+leaf(112,90,1.3,40):"") + (has(t,"limon")?c(154,104,17,"#ffe066")+line("M154 90v28M141 104h26","#fff8c9",2):"") + (has(t,"picante")?p("M64 116q24 6 38-8q-8 22-38 8Z","#e03b2f"):"") + (has(t,"pimienta")?line("M72 96h2M96 108h2M118 94h2M134 104h2M104 86h2",INK,4):""); }
    if (cat==="plancha") { const iron = e(100,108,86,28,"#33333f") + e(100,105,70,20,"#4a4a58",`stroke="none"`) + line("M58 58q10-12 0-24M100 52q10-12 0-24M142 58q10-12 0-24","#b9c3d8",4);
      if (has(t,"langostino")) return iron + shrimp(74,98,-20)+shrimp(112,92,10)+shrimp(122,112,-5);
      if (has(t,"vieira")||has(t,"yakitori")||has(t,"pollo")) return iron + many([[90,92],[104,112]],(x,y)=>g(x,y,line("M-62 12L62-12","#d9a25f",4)+many([[-28,5],[0,0],[28,-5]],(a,b)=>has(t,"vieira")?c(a,b,13,"#ffe7bd")+e(a,b-3,7,4,"#e0982f",`stroke="none"`):p(`M${a-12} ${b-9}h22v18h-22Z`,"#d9862f"))));
      return iron + (has(t,"tataki") ? many([[66,100],[90,96],[114,96],[138,100]],(x,y)=>g(x,y,p("M-11-18H11V16H-11Z","#7a3a2a")+p("M-6-13H6V11H-6Z",FISH.atun[0],`stroke="none"`),1,-12)) : slab(100,98,f,2.1,-8)) + line("M70 108l16-20M96 112l16-22M122 108l14-20","#6a2d10",3); }
    if (cat==="menu") { const L=(t.split(" ")[1]||"").toUpperCase(); return board + e(52,98,30,11,"#fffdf6")+maki(46,90,"salmon",.55)+maki(66,94,"atun",.55) + g(100,66,bowl(p("M40 80Q56 40 100 42T160 80Z","#f6dc8a")),.36).replace("translate(100 66)","translate(66 44)") + p("M144 60h28l-4 52h-20Z","#9fd3f0")+`<text x="40" y="52" font-size="44" font-weight="800" font-family="serif" fill="#e8453c">${L}</text>`; }
    if (cat==="postres") {
      if (has(t,"mochi")) return plate + e(76,96,30,24,"#ffc1cf") + e(128,100,30,24,"#cfe3a0") + leaf(108,72,.9,-30);
      if (has(t,"helado")) return bowl(c(70,70,28,"#fff1c9")+c(130,70,28,"#8a4a2c")+c(100,54,30,"#ff9fb2"),"#2f4a8a");
      if (has(t,"coulant")) return plate + p("M66 106L76 62Q100 52 124 62L134 106Q100 118 66 106Z","#5a2c1a") + p("M92 66q22 4 20 20q14 4 16 26q-22 14-30 0q8-24-6-46Z","#a8542a");
      if (has(t,"profiteroles")) return plate + many([[76,96],[124,96],[100,70]],(x,y)=>c(x,y,25,"#e6a855")+p(`M${x-21} ${y-10}q21-24 42 0q-8 12-12 2q-8 12-14 0q-8 10-16-2Z`,"#4a2414"));
      if (has(t,"ferrero")) return plate + e(100,94,46,26,"#8a4a22")+many([[74,84],[96,76],[120,82],[86,98],[112,100]],(x,y)=>c(x,y,4,"#e6b45a"));
      if (has(t,"fresa")) return plate + p("M100 118C40 84 56 48 82 56Q96 60 100 72Q104 60 118 56C144 48 160 84 100 118Z","#e8455f")+leaf(100,62,1);
      return plate + p("M56 66H132a16 24 0 0 1 0 48H56Z",has(t,"carrot")?"#e79438":"#5a2c1a") + e(56,90,16,24,has(t,"carrot")?"#f4b45a":"#7a4026") + line("M56 78a8 12 0 1 1-1 20",has(t,"carrot")?"#fff3df":"#e8c08a",4);
    }
    return null;
  }

  function drink(cat,t) {
    const colour = [["cola","#4a1f16"],["limon","#f3df4a"],["naranja","#ff9a1f"],["melocoton","#ffb46a"],["pina","#ffd83d"],["maracuya","#ffb41f"],["cacaolat","#8a5230"],["bitter","#d4352f"],["red bull","#d9b23a"],["agua","#bfe6fa"],["vichy","#bfe6fa"],["tonica","#d8f0e0"],["sprite","#cdeea0"],["te ","#c98a2c"],["tea","#c98a2c"],["nestea","#c98a2c"],["blanco","#f1df8a"],["rosado","#f59aa0"],["mateus","#f59aa0"],["cava","#f4e29a"],["tinto","#8a1f3a"],["rioja","#8a1f3a"],["faustino","#8a1f3a"],["caceres","#8a1f3a"],["capellanes","#8a1f3a"],["verano","#a8324a"],["sangria","#a8243f"],["vermut","#8f2f24"],["aperol","#ff6a1f"],["baileys","#c8a27a"],["malibu","#f4f1e6"],["anis","#e8f4fa"],["vodka","#e8f4fa"],["gin","#d6eef2"],["limoncello","#ffe23a"],["jagermeister","#3f2a14"],["zumo","#ffb02e"]]
      .find(([k]) => (t+" ").includes(k));
    const col = colour ? colour[1] : cat==="cervezas" ? "#f2b630" : cat==="vinos" ? "#8a1f3a" : "#c9822c";
    const shine = line("M78 62v44","#ffffffaa",5);
    if (cat==="cafes") { if (has(t,"hielo")&&!has(t,"cafe")) return plate+many([[78,94],[112,84],[118,108]],(x,y,i)=>g(x,y,p("M-18-18H18V18H-18Z","#d9f2ff"),1,i*20));
      if (has(t,"chupito")) return plate+p("M80 58h40l-6 58H86Z","#eaf6fb")+p("M83 80h34l-4 34H87Z",col);
      const cup = has(t,"manzanilla")?"#e9c23a":has(t,"te ")||t.startsWith("te")?"#9cbf4f":has(t,"leche")?"#c99a6a":"#5a2f1a";
      return plate+p("M138 68q30-2 22 22q-6 14-28 14","none",`stroke="${INK}" stroke-width="9" fill="none"`)+p("M56 62H142Q140 116 99 116T56 62Z","#fffdf6")+e(99,62,43,11,cup)+line("M84 42q10-10 0-22M112 42q10-10 0-22","#b9a58f",4)+(has(t,"hielo")?p("M88 52h20v14H88Z","#d9f2ff"):""); }
    if (cat==="vinos") { const bottle = !has(t,"copa");
      return (bottle?p("M58 14h18v28q16 12 16 30v66H42V72q0-18 16-30Z","#274a36")+p("M42 80h50v36H42Z","#fff3d9")+c(67,98,9,col):"") + p(`M118 54h46q2 42-23 44q-25-2-23-44Z`,"#eef7fb")+p("M120 70h42q-2 26-21 26t-21-26Z",col,`stroke="none"`)+line("M141 98v36M126 136h30",INK,4); }
    if (cat==="copas") return p("M62 46h76l-8 88H70Z","#eef7fb")+p("M66 82h68l-5 50H71Z",col)+p("M78 74h26v24H78Z","#ffffffcc")+p("M102 90h24v22h-24Z","#ffffffcc")+(has(t,"cubata")||has(t,"aperol")?c(138,48,15,"#ffb41f")+line("M96 90L124 16","#e8453c",5):"");
    if (cat==="cervezas") { if (has(t,"sangria")) return p("M60 36h64l8 20-6 78H62L56 52Z","#eef7fb")+p("M59 64h72l-5 68H63Z",col)+line("M130 60q34 6 20 36l-22 10",INK,8)+c(84,86,11,"#ffb41f")+c(108,108,10,"#e8453c");
      return p("M66 42h62l-6 94H72Z","#eef7fb")+p("M68 58h58l-5 76H73Z",col)+p("M62 44q0-22 20-16q8-16 26-6q24-8 22 20q-6 14-18 6q-12 10-24 0q-16 12-26-4Z","#fffaf0")+shine+(has(t,"jarra")?line("M128 66q32 4 20 34l-24 12",INK,9):"")+(has(t,"0,0")||has(t,"sin ")?c(152,46,19,"#fffdf6")+`<text x="152" y="52" text-anchor="middle" font-size="15" font-weight="700" fill="${INK}">0,0</text>`:""); }
    const can = ["cola","fanta","aquarius","sprite","red bull","nestea","fuze","tonica"].some(k=>has(t,k));
    if (can) return p("M70 34h60l6 10v82l-6 10H70l-6-10V44Z", has(t,"zero")?"#222230":col==="#4a1f16"?"#d4352f":col) + line("M68 44h64M68 126h64","#ffffffaa",3) + p("M64 78q36-22 72 0v18q-36-22-72 0Z","#fffdf6",`stroke="none"`) + line("M76 54v16","#ffffffaa",5);
    return p("M66 40h68l-9 96H75Z","#eef7fb")+p("M69 62h62l-7 72H76Z",col)+line("M106 80L130 14","#e8453c",5)+shine;
  }

  return (cat, name, num, note="") => {
    const t = name.normalize("NFD").replace(/\p{M}/gu,"").toLowerCase();
    const body = ["bebidas","cervezas","vinos","cafes","copas"].includes(cat) ? drink(cat,t) : food(cat,t,num,note) || plate + maki(100,90,"salmon",1.4);
    return `<svg viewBox="0 0 200 150" aria-hidden="true" focusable="false">${body}</svg>`;
  };
})();
