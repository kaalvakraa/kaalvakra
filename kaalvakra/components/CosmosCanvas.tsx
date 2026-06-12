'use client'
import { useEffect, useRef } from 'react'
import * as THREE from 'three'

export default function CosmosCanvas() {
  const mountRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!mountRef.current) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const isMobile = navigator.maxTouchPoints > 0
    const W = window.innerWidth
    const H = window.innerHeight

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(75, W / H, 0.1, 1000)
    camera.position.set(0, 0, 5)

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5))
    renderer.setSize(W, H)
    renderer.setClearColor(0x000000, 0)
    mountRef.current.appendChild(renderer.domElement)

    const clock = new THREE.Clock()
    let mouseX = 0
    let mouseY = 0

    // --- Layer A: ember/ash (orange-red) ---
    const aCount = isMobile ? 250 : 800
    const aGeo = new THREE.BufferGeometry()
    const aPos = new Float32Array(aCount * 3)
    for (let i = 0; i < aCount; i++) {
      aPos[i * 3] = (Math.random() - 0.5) * 20
      aPos[i * 3 + 1] = (Math.random() - 0.5) * 20
      aPos[i * 3 + 2] = (Math.random() - 0.5) * 10
    }
    aGeo.setAttribute('position', new THREE.BufferAttribute(aPos, 3))
    const aMat = new THREE.PointsMaterial({ color: 0xe84118, size: 0.04, transparent: true, opacity: 0.75 })
    const layerA = new THREE.Points(aGeo, aMat)
    scene.add(layerA)

    // --- Layer B: cosmic dust (blue) ---
    const bCount = isMobile ? 300 : 1000
    const bGeo = new THREE.BufferGeometry()
    const bPos = new Float32Array(bCount * 3)
    for (let i = 0; i < bCount; i++) {
      bPos[i * 3] = (Math.random() - 0.5) * 25
      bPos[i * 3 + 1] = (Math.random() - 0.5) * 25
      bPos[i * 3 + 2] = (Math.random() - 0.5) * 15
    }
    bGeo.setAttribute('position', new THREE.BufferAttribute(bPos, 3))
    const bMat = new THREE.PointsMaterial({ color: 0x3b6cf7, size: 0.025, transparent: true, opacity: 0.38 })
    const layerB = new THREE.Points(bGeo, bMat)
    scene.add(layerB)

    // --- Layer C: distant stars ---
    const cCount = isMobile ? 200 : 700
    const cGeo = new THREE.BufferGeometry()
    const cPos = new Float32Array(cCount * 3)
    for (let i = 0; i < cCount; i++) {
      cPos[i * 3] = (Math.random() - 0.5) * 30
      cPos[i * 3 + 1] = (Math.random() - 0.5) * 30
      cPos[i * 3 + 2] = (Math.random() - 0.5) * 5
    }
    cGeo.setAttribute('position', new THREE.BufferAttribute(cPos, 3))
    const cMat = new THREE.PointsMaterial({ color: 0xf0ece4, size: 0.015, transparent: true, opacity: 0.9 })
    const layerC = new THREE.Points(cGeo, cMat)
    scene.add(layerC)

    // --- Sacred Geometry: Icosahedron ---
    const icoGeo = new THREE.IcosahedronGeometry(8, 1)
    const icoMat = new THREE.MeshBasicMaterial({ color: 0xc9a84c, wireframe: true, transparent: true, opacity: 0.04 })
    const ico = new THREE.Mesh(icoGeo, icoMat)
    scene.add(ico)

    // --- Fog planes (desktop only) ---
    const fogPlanes: THREE.Mesh[] = []
    if (!isMobile) {
      const fogColors = [0x1a0008, 0x040818, 0x0f0520, 0x0a0510]
      fogColors.forEach((color, i) => {
        const geo = new THREE.PlaneGeometry(30, 30)
        const mat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.04 + Math.random() * 0.025, side: THREE.DoubleSide })
        const plane = new THREE.Mesh(geo, mat)
        plane.position.z = -2 - i * 0.5
        scene.add(plane)
        fogPlanes.push(plane)
      })
    }

    const onMouseMove = (e: MouseEvent) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2
    }
    window.addEventListener('mousemove', onMouseMove, { passive: true })

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight
      camera.updateProjectionMatrix()
      renderer.setSize(window.innerWidth, window.innerHeight)
    }
    window.addEventListener('resize', onResize, { passive: true })

    let paused = false
    const onVisibility = () => { paused = document.hidden }
    document.addEventListener('visibilitychange', onVisibility)

    let animId: number
    const animate = () => {
      animId = requestAnimationFrame(animate)
      if (paused) return
      const t = clock.getElapsedTime()

      // Drift layer A upward
      const pa = layerA.geometry.attributes.position.array as Float32Array
      for (let i = 0; i < aCount; i++) {
        pa[i * 3 + 1] += 0.0018
        pa[i * 3] += Math.sin(t * 0.08 + i) * 0.0005
        if (pa[i * 3 + 1] > 10) pa[i * 3 + 1] = -10
      }
      layerA.geometry.attributes.position.needsUpdate = true

      // Drift layer B
      const pb = layerB.geometry.attributes.position.array as Float32Array
      for (let i = 0; i < bCount; i++) {
        pb[i * 3] += Math.sin(t * 0.04 + i * 0.3) * 0.0008
        pb[i * 3 + 2] += Math.cos(t * 0.03 + i * 0.5) * 0.0006
      }
      layerB.geometry.attributes.position.needsUpdate = true

      // Twinkle layer C
      cMat.opacity = 0.55 + Math.sin(t * 1.5) * 0.35

      // Icosahedron rotation
      ico.rotation.y += 0.0005
      ico.rotation.x += 0.0002

      // Fog drift
      fogPlanes.forEach((p, i) => {
        p.position.x = Math.sin(t * 0.1 + i) * 1.5
        p.position.y = Math.cos(t * 0.08 + i) * 1.0
      })

      // Mouse parallax
      layerA.position.x += (mouseX * 0.3 - layerA.position.x) * 0.04
      layerA.position.y += (-mouseY * 0.3 - layerA.position.y) * 0.04
      layerC.position.x += (mouseX * 0.05 - layerC.position.x) * 0.02
      layerC.position.y += (-mouseY * 0.05 - layerC.position.y) * 0.02

      // Cinematic camera drift
      camera.position.x = Math.sin(t * 0.15) * 0.6
      camera.position.y = Math.sin(t * 0.1) * 0.4

      renderer.render(scene, camera)
    }

    animate()

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('resize', onResize)
      document.removeEventListener('visibilitychange', onVisibility)
      renderer.dispose()
      mountRef.current?.removeChild(renderer.domElement)
    }
  }, [])

  return (
    <div
      ref={mountRef}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        pointerEvents: 'none',
      }}
    />
  )
}
