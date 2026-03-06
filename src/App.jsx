import { useState,useEffect } from "react"
import { motion } from "framer-motion"
import confetti from "canvas-confetti"

const phase1=[
"Do you believe in destiny… or do I need to keep texting you to make it happen?",
"If I asked you for coffee sometime, would the answer be yes?",
"Be honest… am I at least a little interesting to you?",
"Do you think we’d get along too well if we hung out?",
"Would you ever go on a spontaneous late-night drive with me?"
]

const phase2=[
"Do you like my voice?",
"Do you enjoy talking to me?",
"Do you think we vibe well?",
"Would you like to meet someday?",
"Do you think I'm genuine?"
]

const repliesPool=[
"Okay that made me smile.",
"I promise I'll keep liking you then.",
"That’s a very good answer.",
"I was hoping you'd say that.",
"You’re making this too easy for me.",
"I feel slightly happier now.",
"That answer suits you."
]

const noMessages=[
"Wait wait… are you serious? 😭",
"That button seems suspicious",
"I think the other button likes you more",
"Are you teasing me right now?",
"That hurt a little not gonna lie"
]

function shuffle(arr){
return [...arr].sort(()=>Math.random()-0.5)
}

export default function App(){

const [questions1]=useState(()=>shuffle(phase1))
const [questions2]=useState(()=>shuffle(phase2))

const [phase,setPhase]=useState("chat")
const [step,setStep]=useState(0)

const [messages,setMessages]=useState([])
const [replies,setReplies]=useState(()=>shuffle(repliesPool))

const [typed,setTyped]=useState("")

const [noPos,setNoPos]=useState({})
const [noCount,setNoCount]=useState(0)
const [popup,setPopup]=useState("")

useEffect(()=>{
setMessages([{text:questions1[0],sender:"me"}])
},[])

function getReply(){

if(replies.length===0) return "That answer suits you."

const reply=replies[0]
setReplies(prev=>prev.slice(1))

return reply
}

const questions = step < questions1.length ? questions1 : questions2

function answer(){

setMessages(prev=>[...prev,{text:"Yes",sender:"her"}])

const reply=getReply()

setTimeout(()=>{
setMessages(prev=>[...prev,{text:reply,sender:"me"}])
},400)

setTimeout(()=>{

if(step < questions1.length+questions2.length-1){

const nextQ = step < questions1.length-1
? questions1[step+1]
: questions2[step-questions1.length+1]

setMessages(prev=>[
...prev,
{text:nextQ,sender:"me"}
])

setStep(step+1)

}else{
setPhase("button")
}

setNoCount(0)
setNoPos({})

},900)

}

function moveNo(){

if(noCount>=3) return

const x=Math.random()*window.innerWidth*0.6
const y=Math.random()*window.innerHeight*0.5

setNoPos({
position:"absolute",
left:x,
top:y
})

const msg=noMessages[Math.floor(Math.random()*noMessages.length)]

setPopup(msg)

setTimeout(()=>setPopup(""),2000)

setNoCount(noCount+1)

}

const confession=`Vatsala...

Somewhere between all these random questions
I realised something simple.

I actually really enjoy talking to you.

You're thoughtful, mature,
and honestly really easy to enjoy conversations with.

And somewhere along the way
I started liking you a little more
than I expected.`

useEffect(()=>{

if(phase==="final"){

let i=0

const interval=setInterval(()=>{

setTyped(confession.slice(0,i))
i++

if(i>confession.length){

clearInterval(interval)

confetti({
particleCount:200,
spread:120
})

}

},35)

return()=>clearInterval(interval)

}

},[phase])

const hearts=Array.from({length:20}).map((_,i)=>(

<div
key={i}
className="heart"
style={{
left:Math.random()*100+"%",
animationDuration:(Math.random()*4+4)+"s"
}}
>
❤️
</div>

))

if(phase==="chat"){

return(

<div>

{hearts}

<div className="chat">

{messages.map((m,i)=>(

<motion.div
key={i}
initial={{opacity:0,y:10}}
animate={{opacity:1,y:0}}
className={`msg ${m.sender}`}
>
{m.text}
</motion.div>

))}

<div className="buttons">

<button className="yes" onClick={answer}>
Yes
</button>

{noCount < 3 && (

<button
className="no"
style={noPos}
onMouseEnter={moveNo}
>
No
</button>

)}

{popup && <div className="popup">{popup}</div>}

</div>

</div>

</div>

)

}

if(phase==="button"){

return(

<div className="centerScreen">

<h2>Would you like me to irritate you a little more?</h2>

<div style={{marginTop:"30px"}}>

<button className="yes" onClick={()=>setPhase("final")}>
Yes 😅
</button>

<button className="no" style={{marginLeft:"15px"}} onClick={()=>setPhase("final")}>
Maybe...
</button>

</div>

</div>

)

}

if(phase==="final"){

const hearts = Array.from({length:40}).map((_,i)=>(

<div
key={i}
className="finalHeart"
style={{
left:Math.random()*100+"%",
animationDuration:(Math.random()*6+6)+"s"
}}
>
💜
</div>

))

return(

<div className="finalScreen">

{hearts}

<motion.h1
initial={{opacity:0,y:-30}}
animate={{opacity:1,y:0}}
transition={{duration:1}}
style={{fontSize:"50px",marginBottom:"40px"}}
>
Vatsala
</motion.h1>

<p className="confessionText">
{typed}
</p>

</div>

)

}

}