import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import * as THREE from 'three'

export default function Hero({ onStart }) {
  const canvasRef = useRef(null)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    const canvas = canvasRef.current
    const W = window.innerWidth, H = window.innerHeight

    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true })
    renderer.setSize(W, H)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(60, W / H, 0.1, 1000)
    camera.position.set(0, 0, 60)

    // Lighting
    scene.add(new THREE.AmbientLight(0xaabbff, 0.7))
    const p1 = new THREE.PointLight(0x4F7CFF, 4, 100)
    p1.position.set(20, 20, 20); scene.add(p1)
    const p2 = new THREE.PointLight(0xA8C0FF, 2.5, 80)
    p2.position.set(-20, -10, 10); scene.add(p2)
    const p3 = new THREE.PointLight(0x43C59E, 2, 60)
    p3.position.set(0, -20, 15); scene.add(p3)

    // Floating 3D shapes
    const objects = []
    const mats = [
      new THREE.MeshStandardMaterial({ color: 0x4F7CFF, metalness: 0.4, roughness: 0.2, transparent: true, opacity: 0.88 }),
      new THREE.MeshStandardMaterial({ color: 0xA8C0FF, metalness: 0.5, roughness: 0.1, transparent: true, opacity: 0.75 }),
      new THREE.MeshStandardMaterial({ color: 0x43C59E, metalness: 0.4, roughness: 0.2, transparent: true, opacity: 0.8 }),
      new THREE.MeshStandardMaterial({ color: 0xffffff, metalness: 0.2, roughness: 0.3, transparent: true, opacity: 0.65 }),
    ]

    const configs = [
      { geo: new THREE.IcosahedronGeometry(3.2, 0), mat: mats[0], pos: [-13, 4, -6], spd: [0.008, 0.005, 0.003] },
      { geo: new THREE.OctahedronGeometry(2.2, 0), mat: mats[1], pos: [14, -3, -9], spd: [0.005, 0.009, 0.004] },
      { geo: new THREE.TetrahedronGeometry(2.0, 0), mat: mats[2], pos: [-7, -9, -4], spd: [0.007, 0.004, 0.008] },
      { geo: new THREE.IcosahedronGeometry(1.6, 0), mat: mats[3], pos: [9, 10, -7], spd: [0.009, 0.006, 0.005] },
      { geo: new THREE.OctahedronGeometry(1.3, 0), mat: mats[0], pos: [17, 6, -13], spd: [0.004, 0.008, 0.006] },
      { geo: new THREE.TetrahedronGeometry(1.1, 0), mat: mats[1], pos: [-17, -4, -11], spd: [0.006, 0.007, 0.009] },
      { geo: new THREE.IcosahedronGeometry(1.0, 0), mat: mats[2], pos: [4, -13, -5], spd: [0.01, 0.005, 0.007] },
      { geo: new THREE.OctahedronGeometry(0.8, 0), mat: mats[3], pos: [-4, 13, -8], spd: [0.005, 0.01, 0.004] },
    ]

    configs.forEach(({ geo, mat, pos, spd }) => {
      const mesh = new THREE.Mesh(geo, mat.clone())
      mesh.position.set(...pos)
      mesh.userData = { spd, initPos: [...pos], offset: Math.random() * Math.PI * 2 }
      scene.add(mesh)
      objects.push(mesh)

      // Wireframe twin on first shape
      if (objects.length === 1) {
        const wf = new THREE.Mesh(
          new THREE.IcosahedronGeometry(3.25, 0),
          new THREE.MeshBasicMaterial({ color: 0x4F7CFF, wireframe: true, transparent: true, opacity: 0.18 })
        )
        wf.position.set(...pos)
        wf.userData = { twin: mesh }
        scene.add(wf)
        objects.push(wf)
      }
    })

    // Particles
    const pCount = 2400
    const pGeo = new THREE.BufferGeometry()
    const pPos = new Float32Array(pCount * 3)
    const pCol = new Float32Array(pCount * 3)
    const palette = [new THREE.Color(0x4F7CFF), new THREE.Color(0xA8C0FF), new THREE.Color(0x43C59E), new THREE.Color(0xffffff)]
    for (let i = 0; i < pCount; i++) {
      pPos[i * 3] = (Math.random() - 0.5) * 140
      pPos[i * 3 + 1] = (Math.random() - 0.5) * 140
      pPos[i * 3 + 2] = (Math.random() - 0.5) * 70 - 10
      const c = palette[Math.floor(Math.random() * palette.length)]
      pCol[i * 3] = c.r; pCol[i * 3 + 1] = c.g; pCol[i * 3 + 2] = c.b
    }
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3))
    pGeo.setAttribute('color', new THREE.BufferAttribute(pCol, 3))
    const particles = new THREE.Points(pGeo,
      new THREE.PointsMaterial({ size: 0.2, vertexColors: true, transparent: true, opacity: 0.55 }))
    scene.add(particles)

    // Mouse
    let mx = 0, my = 0, tx = 0, ty = 0
    const onMouse = e => { mx = (e.clientX / W - 0.5) * 2; my = -(e.clientY / H - 0.5) * 2 }
    window.addEventListener('mousemove', onMouse)
    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight
      camera.updateProjectionMatrix()
      renderer.setSize(window.innerWidth, window.innerHeight)
    }
    window.addEventListener('resize', onResize)

    let t = 0, camZ = 60, rafId
    const animate = () => {
      rafId = requestAnimationFrame(animate)
      t += 0.012

      // Fly-in
      camZ += (28 - camZ) * 0.025
      camera.position.z = camZ

      // Mouse parallax
      tx += (mx - tx) * 0.04; ty += (my - ty) * 0.04
      camera.position.x = tx * 4; camera.position.y = ty * 2.5
      camera.lookAt(0, 0, 0)

      // Float shapes
      objects.forEach(obj => {
        const { spd, initPos, offset, twin } = obj.userData
        if (!spd) return
        if (twin) {
          obj.position.copy(twin.position)
          obj.rotation.copy(twin.rotation)
          return
        }
        obj.rotation.x += spd[0]; obj.rotation.y += spd[1]; obj.rotation.z += spd[2]
        obj.position.y = initPos[1] + Math.sin(t * 0.7 + offset) * 1.4
        obj.position.x = initPos[0] + Math.cos(t * 0.45 + offset) * 0.7
      })

      particles.rotation.y += 0.0003; particles.rotation.x += 0.00015

      // Animate lights
      p1.position.x = Math.sin(t * 0.4) * 28; p1.position.y = Math.cos(t * 0.3) * 18
      p2.position.x = Math.cos(t * 0.35) * 22; p2.position.y = Math.sin(t * 0.5) * 14
      p3.position.x = Math.sin(t * 0.6) * 16; p3.position.z = Math.cos(t * 0.4) * 20

      renderer.render(scene, camera)
    }
    animate()
    setTimeout(() => setLoaded(true), 300)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('mousemove', onMouse)
      window.removeEventListener('resize', onResize)
      renderer.dispose()
    }
  }, [])

  const letters = 'DESTRUCT'.split('')

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ background: 'linear-gradient(145deg, #EAF0FF 0%, #F0F4FF 45%, #E8EDFF 100%)' }}>

      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      {/* Ambient glow blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div style={{
          position: 'absolute', width: 700, height: 700, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(79,124,255,0.10) 0%, transparent 65%)',
          top: '5%', left: '55%', transform: 'translate(-50%,-50%)'
        }} />
        <div style={{
          position: 'absolute', width: 500, height: 500, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(67,197,158,0.08) 0%, transparent 65%)',
          top: '75%', left: '15%', transform: 'translate(-50%,-50%)'
        }} />
      </div>

      <style>{`
        @keyframes floatBtn { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-8px)} }
      `}</style>

      {/* Content */}
      <div className="relative z-10 text-center px-6" style={{ maxWidth: 900, margin: '0 auto' }}>

        {/* Giant title */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: 1, marginBottom: 16 }}>
          {letters.map((l, i) => (
            <motion.span key={i}
              initial={{ opacity: 0, y: 80, rotateX: -90, scale: 0.8 }}
              animate={loaded ? { opacity: 1, y: 0, rotateX: 0, scale: 1 } : {}}
              transition={{ delay: 0.05 + i * 0.07, type: 'spring', stiffness: 140, damping: 16 }}
              style={{
                fontFamily: '"Clash Display",sans-serif',
                fontSize: 'clamp(76px,15vw,148px)',
                lineHeight: 1,
                display: 'inline-block',
                color: i >= 2 ? 'transparent' : '#1A1F36',
                background: i >= 2 ? 'linear-gradient(135deg,#4F7CFF 0%,#7BA7FF 50%,#A8C0FF 100%)' : 'none',
                WebkitBackgroundClip: i >= 2 ? 'text' : 'unset',
                backgroundClip: i >= 2 ? 'text' : 'unset',
                filter: i >= 2 ? 'drop-shadow(0 0 40px rgba(79,124,255,0.35))' : 'none',
              }}>
              {l}
            </motion.span>
          ))}
        </div>

        {/* Gradient rule */}
        <motion.div
          initial={{ scaleX: 0 }} animate={loaded ? { scaleX: 1 } : {}}
          transition={{ delay: 0.85, duration: 0.9, ease: 'easeOut' }}
          style={{
            height: 1.5, background: 'linear-gradient(90deg,transparent,#4F7CFF,#A8C0FF,transparent)',
            marginBottom: 28, transformOrigin: 'center'
          }} />

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }} animate={loaded ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.95, duration: 0.7 }}
          style={{
            fontFamily: '"DM Sans",sans-serif', fontSize: 'clamp(16px,2.2vw,21px)',
            color: '#6B7A99', lineHeight: 1.65, marginBottom: 44, maxWidth: 520, margin: '0 auto 44px'
          }}>
          Confess your habits.<br />
          <em style={{ color: '#4F7CFF' }}>The AI finds the one thing destroying you.</em>
        </motion.p>

        {/* CTA button */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={loaded ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1.1 }}
          style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>

          <motion.button onClick={onStart}
            whileHover={{ y: -5, boxShadow: '0 24px 64px rgba(79,124,255,0.5)' }}
            whileTap={{ scale: 0.96 }}
            style={{
              fontFamily: '"DM Sans",sans-serif', fontWeight: 700, fontSize: 17,
              color: 'white', padding: '18px 56px', borderRadius: 14, border: 'none', cursor: 'pointer',
              background: 'linear-gradient(135deg,#4F7CFF,#6B94FF)',
              boxShadow: '0 8px 36px rgba(79,124,255,0.38), inset 0 1px 0 rgba(255,255,255,0.2)',
              animation: 'floatBtn 3s ease-in-out infinite', letterSpacing: '0.02em',
            }}>
            BEGIN CONFESSION →
          </motion.button>

          <span onClick={() => document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' })}
            style={{ fontFamily: '"DM Sans",sans-serif', fontSize: 13, color: '#A0AABF', cursor: 'pointer' }}>
            See how it works ↓
          </span>
        </motion.div>

        {/* Floating pills */}
        <motion.div initial={{ opacity: 0 }} animate={loaded ? { opacity: 1 } : {}}
          transition={{ delay: 1.5 }}
          style={{ display: 'flex', justifyContent: 'center', gap: 12, marginTop: 60, flexWrap: 'wrap' }}>
          {[{ val: '20+', label: 'Habits Tracked' }, { val: 'Live', label: 'AI Reasoning' }, { val: '7 Days', label: 'Your Plan' }]
            .map((s, i) => (
              <motion.div key={i}
                animate={{ y: [0, -7, 0] }}
                transition={{ repeat: Infinity, duration: 2.8 + i * 0.6, delay: i * 0.5 }}
                style={{
                  background: 'rgba(255,255,255,0.82)', backdropFilter: 'blur(16px)',
                  border: '1px solid rgba(79,124,255,0.15)', borderRadius: 40,
                  padding: '10px 24px', boxShadow: '0 4px 24px rgba(79,124,255,0.09)',
                  textAlign: 'center',
                }}>
                <div style={{ fontFamily: '"Clash Display",sans-serif', fontSize: 22, color: '#4F7CFF' }}>{s.val}</div>
                <div style={{ fontFamily: '"DM Sans",sans-serif', fontSize: 11, color: '#6B7A99' }}>{s.label}</div>
              </motion.div>
            ))}
        </motion.div>
      </div>

      {/* Bounce arrow */}
      <motion.div animate={{ y: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 1.8 }}
        style={{ position: 'absolute', bottom: 30, left: '50%', transform: 'translateX(-50%)', fontSize: 22, opacity: 0.35 }}>
        ↓
      </motion.div>
    </section>
  )
}
