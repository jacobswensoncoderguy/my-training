// stands in for an iPhone home screen app: the screen's height, the safe areas, and iOS measuring again after a scroll back to the top
{const q=new URLSearchParams(location.search),H=+q.get("H"),T=+q.get("T"),e=document.documentElement;e.style.setProperty("--et",T+"px");e.style.setProperty("--eb",(q.get("B")||34)+"px");
Object.defineProperty(Navigator.prototype,"standalone",{get:()=>true,configurable:true});Object.defineProperty(Screen.prototype,"height",{get:()=>H,configurable:true});Object.defineProperty(Screen.prototype,"width",{get:()=>innerWidth,configurable:true});
let one=0;window.scrollTo=(x,y)=>{if(y==1){one=e.scrollHeight>=H;return}if(one&&q.get("grow")!="0"){one=0;setTimeout(()=>{frameElement.style.height=H+"px"},250)}}}
