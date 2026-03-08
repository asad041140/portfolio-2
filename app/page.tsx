'use client'

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

export default function Home() {
  // ===== Roles for hero typewriter =====
  const roles = [
    "Future AI Engineer",
    "Excel Specialist",
    "Office Management Expert",
    "Python Learner"
  ]
  const [text,setText] = useState(roles[0])
  const [i,setI] = useState(0)

  useEffect(()=>{
    const interval = setInterval(()=>{
      setI((p)=>{
        const n=(p+1)%roles.length
        setText(roles[n])
        return n
      })
    },2500)
    return ()=>clearInterval(interval)
  },[])

  // ===== Particle background =====
  useEffect(()=>{
    const canvas = document.getElementById('particles') as HTMLCanvasElement
    if(!canvas) return
    const ctx = canvas.getContext('2d')!
    if(!ctx) return

    canvas.width = window.innerWidth
    canvas.height = window.innerHeight

    const particles:any[] = []
    for(let i=0;i<80;i++){
      particles.push({
        x:Math.random()*canvas.width,
        y:Math.random()*canvas.height,
        r:Math.random()*2+1,
        dx:(Math.random()-0.5)*0.5,
        dy:(Math.random()-0.5)*0.5
      })
    }

    function animate(){
      ctx.clearRect(0,0,canvas.width,canvas.height)
      particles.forEach(p=>{
        p.x+=p.dx
        p.y+=p.dy
        if(p.x<0||p.x>canvas.width) p.dx*=-1
        if(p.y<0||p.y>canvas.height) p.dy*=-1
        ctx.beginPath()
        ctx.arc(p.x,p.y,p.r,0,Math.PI*2)
        ctx.fillStyle='rgba(255,255,255,0.6)'
        ctx.fill()
      })
      requestAnimationFrame(animate)
    }
    animate()
  },[])

  return (
    <main className="text-white flex flex-col items-center relative overflow-hidden">

      {/* ===== Particles ===== */}
      <canvas id="particles" className="fixed top-0 left-0 w-full h-full -z-20" />

      {/* ===== Background Image ===== */}
      <div
        className="fixed inset-0 bg-cover bg-center -z-30"
        style={{ backgroundImage: "url('/hero.jpeg')" }}
      />

      {/* ===== Dark Overlay ===== */}
      <div className="fixed inset-0 bg-black/70 -z-10" />

      {/* ===== Navbar ===== */}
      <nav className="fixed top-0 w-full flex justify-center gap-8 py-4 bg-white/10 backdrop-blur-md z-50">
        {["home","about","skills","projects","contact"].map(item=>(
          <a
            key={item}
            href={`#${item}`}
            className="capitalize font-medium hover:text-pink-300 transition"
          >
            {item}
          </a>
        ))}
      </nav>

      {/* ===== HERO ===== */}
      <section id="home" className="min-h-screen flex items-center justify-center text-center px-6">
        <motion.div
          initial={{opacity:0,y:40}}
          animate={{opacity:1,y:0}}
          transition={{duration:1}}
        >
          <h1 className="text-6xl font-bold mb-4">Muhammad Asad</h1>
          <p className="text-xl text-pink-200 h-8">{text}</p>
          <p className="text-gray-300 max-w-xl mt-4 mx-auto">
            Passionate about technology and currently learning Python and Artificial Intelligence to build powerful digital solutions in the future.
          </p>
          <a
            href="#contact"
            className="inline-block mt-8 px-8 py-3 bg-white/30 backdrop-blur-md rounded-full font-semibold hover:bg-white/40 transition shadow-lg"
          >
            Contact Me
          </a>
        </motion.div>
      </section>

      {/* ===== ABOUT ===== */}
      <section id="about" className="max-w-4xl py-24 text-center bg-white/20 backdrop-blur-md rounded-2xl px-6 shadow-xl">
        <h2 className="text-4xl font-bold mb-6">About Me</h2>
        <p className="text-gray-200 text-lg">
          I am a dedicated student with strong skills in Office Management and Microsoft Excel. I enjoy organizing data, creating efficient systems, and solving problems using technology. Currently I am learning Python programming and planning to specialize in Artificial Intelligence in the future.
        </p>
      </section>

      {/* ===== SKILLS ===== */}
      <section id="skills" className="max-w-5xl py-24 text-center">
        <h2 className="text-4xl font-bold mb-12">Skills</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            "Microsoft Excel","Data Entry","Data Management","MS Word",
            "Communication","File Handling","Time Management","Python (Learning)"
          ].map(skill=>(
            <motion.div
              key={skill}
              whileHover={{scale:1.1}}
              className="bg-white/20 backdrop-blur-md p-5 rounded-xl shadow-lg hover:bg-white/30"
            >
              {skill}
            </motion.div>
          ))}
        </div>
      </section>

      {/* ===== PROJECTS ===== */}
      <section id="projects" className="max-w-6xl py-24 text-center">
        <h2 className="text-4xl font-bold mb-12">Projects</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {title:"Employee Management System",desc:"Excel based system to manage employee data and records."},
            {title:"Inventory Management Sheet",desc:"Excel sheet to track and manage stock and inventory."},
            {title:"Student Result Management",desc:"Automated Excel system for managing student results."}
          ].map(project=>(
            <motion.div
              key={project.title}
              whileHover={{scale:1.05}}
              className="bg-white/20 backdrop-blur-md p-6 rounded-xl shadow-xl hover:bg-white/30"
            >
              <h3 className="text-xl font-bold mb-3">{project.title}</h3>
              <p className="text-gray-200">{project.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ===== CONTACT ===== */}
      <section id="contact" className="max-w-3xl py-24 text-center bg-white/20 backdrop-blur-md rounded-2xl shadow-xl">
        <h2 className="text-4xl font-bold mb-6">Contact Me</h2>
        <p className="text-gray-200 mb-8">Email: amuhammadasad041@gmail.com</p>
        <a
          href="mailto:amuhammadasad041@gmail.com"
          className="inline-block px-8 py-3 bg-white/30 backdrop-blur-md rounded-full font-semibold hover:bg-white/40 transition"
        >
          Send Message
        </a>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="py-10 text-gray-300">© 2026 Muhammad Asad</footer>

      {/* ===== Tawk.to Chatbot ===== */}
      <script type="text/javascript">
        {`
        var Tawk_API=Tawk_API||{}, Tawk_LoadStart=new Date();
        (function(){
        var s1=document.createElement("script"),s0=document.getElementsByTagName("script")[0];
        s1.async=true;
        s1.src='https://embed.tawk.to/69abdae3ddd7fc1c348522bc/1jj3ku2jg';
        s1.charset='UTF-8';
        s1.setAttribute('crossorigin','*');
        s0.parentNode.insertBefore(s1,s0);
        })();
        `}
      </script>

    </main>
  )
}