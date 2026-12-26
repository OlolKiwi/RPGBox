/* RPGBox · registro local de campanhas (mestre/jogador) neste navegador */
(function(){
var K="vtt-camps";
function load(){try{var a=JSON.parse(localStorage.getItem(K));return Array.isArray(a)?a:[]}catch(e){return[]}}
function save(a){try{localStorage.setItem(K,JSON.stringify(a.slice(0,40)))}catch(e){}}
window.CAMPS={
 list:load,
 add:function(c){
  if(!c||!/^[A-Z0-9]{6}$/.test(c.code))return;
  var all=load(),old=all.filter(function(x){return x.code===c.code})[0];
  var rest=all.filter(function(x){return x.code!==c.code});
  rest.unshift({code:c.code,role:c.role==="gm"?"gm":"player",as:String(c.as||"").slice(0,20),
   name:String(c.name||(old&&old.name)||"Campanha").slice(0,40),creds:c.creds||(old&&old.creds)||null,ts:Date.now()});
  save(rest);
 },
 rename:function(code,name){
  var a=load();a.forEach(function(x){if(x.code===code&&name)x.name=String(name).slice(0,40)});save(a);
 },
 remove:function(code){save(load().filter(function(x){return x.code!==code}))},
 open:function(code){
  var c=load().filter(function(x){return x.code===code})[0];
  if(c&&c.creds){try{localStorage.setItem("vtt-camp",JSON.stringify(c.creds))}catch(e){}location.href="campanhas.html"}
  else location.href="campanhas.html?sala="+code;
 }
};
})();
