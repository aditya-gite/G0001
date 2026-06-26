import { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface Trace {
  mesh: THREE.Mesh;
  spawnTime: number;
}

interface Spark {
  mesh: THREE.Points;
  spawnTime: number;
}

export function useThreeScene() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const container = canvas.parentElement;
    if (!container) return;

    const isMobile = window.innerWidth < 768;

    // Scene setup
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x111111);
    scene.fog = new THREE.FogExp2(0x111111, 0.02);

    const camera = new THREE.PerspectiveCamera(
      60,
      container.offsetWidth / container.offsetHeight,
      0.1,
      1000
    );
    camera.position.set(0, 15, 25);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
    });
    renderer.setSize(container.offsetWidth, container.offsetHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1 : 2));

    // Grid Plane
    const planeGeometry = new THREE.PlaneGeometry(60, 60, 30, 30);
    const planeMaterial = new THREE.MeshStandardMaterial({
      color: 0x111111,
      roughness: 0.8,
      metalness: 0.2,
      polygonOffset: true,
      polygonOffsetFactor: 1,
      polygonOffsetUnits: 1,
    });
    const plane = new THREE.Mesh(planeGeometry, planeMaterial);
    plane.rotation.x = -Math.PI / 2;
    scene.add(plane);

    const gridHelper = new THREE.GridHelper(60, 30, 0x0a2a2a, 0x0a2a2a);
    gridHelper.position.y = 0.01;
    scene.add(gridHelper);

    // Lights
    const ambientLight = new THREE.AmbientLight(0x404040);
    scene.add(ambientLight);

    const pointLight1 = new THREE.PointLight(0x00ffff, 1, 25);
    pointLight1.position.set(0, 3, 0);
    scene.add(pointLight1);

    const pointLight2 = new THREE.PointLight(0x00aaaa, 0.5, 20);
    pointLight2.position.set(15, 2, 15);
    scene.add(pointLight2);

    // Trace and spark arrays
    const traces: Trace[] = [];
    const sparks: Spark[] = [];
    const traceLifespan = 5000;
    const sparkLifespan = 3000;

    // Sweep light cone
    const coneGeometry = new THREE.ConeGeometry(1.5, 6, 8, 1, true);
    const coneMaterial = new THREE.MeshBasicMaterial({
      color: 0x00ffff,
      transparent: true,
      opacity: 0.08,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const sweepLight = new THREE.Mesh(coneGeometry, coneMaterial);
    sweepLight.rotation.x = Math.PI;
    scene.add(sweepLight);

    // Create trace function
    function createTrace() {
      const points: THREE.Vector3[] = [];
      const numPoints = 15;
      let currentX = (Math.random() - 0.5) * 50;
      let currentZ = (Math.random() - 0.5) * 50;

      for (let i = 0; i < numPoints; i++) {
        points.push(new THREE.Vector3(currentX, 0.05, currentZ));
        currentX += (Math.random() - 0.5) * 6;
        currentZ += (Math.random() - 0.5) * 6;
        currentX = Math.max(-28, Math.min(28, currentX));
        currentZ = Math.max(-28, Math.min(28, currentZ));
      }

      const curve = new THREE.CatmullRomCurve3(points);
      const tubeGeometry = new THREE.TubeGeometry(curve, 32, 0.05, 8, false);
      const tubeMaterial = new THREE.MeshBasicMaterial({
        color: 0x00ffff,
        transparent: true,
        opacity: 1.0,
      });
      const mesh = new THREE.Mesh(tubeGeometry, tubeMaterial);
      scene.add(mesh);
      traces.push({ mesh, spawnTime: performance.now() });

      // Create sparks at trace points
      for (let i = 0; i < points.length; i += 3) {
        if (Math.random() > 0.5) continue;
        createSpark(points[i], Math.random() > 0.7);
      }
    }

    // Create spark function
    function createSpark(position: THREE.Vector3, isIntense = false) {
      if (sparks.length >= (isMobile ? 25 : 50)) return;

      const particleCount = isIntense ? 20 : 8;
      const geometry = new THREE.BufferGeometry();
      const positions: number[] = [];
      const velocities: number[] = [];

      for (let i = 0; i < particleCount; i++) {
        positions.push(position.x, position.y, position.z);
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.random() * Math.PI;
        const speed = Math.random() * 0.15 + 0.05;
        velocities.push(
          Math.sin(phi) * Math.cos(theta) * speed,
          Math.abs(Math.cos(phi)) * speed + 0.05,
          Math.sin(phi) * Math.sin(theta) * speed
        );
      }

      geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));

      const material = new THREE.PointsMaterial({
        color: isIntense ? 0xffffff : 0x00ffff,
        size: isIntense ? 0.25 : 0.15,
        transparent: true,
        blending: THREE.AdditiveBlending,
      });

      const spark = new THREE.Points(geometry, material);
      // Store velocities in userData since we can't add custom attributes to Points
      (spark as any).userData = { velocities, initialPositions: [...positions] };
      scene.add(spark);
      sparks.push({ mesh: spark, spawnTime: performance.now() });
    }

    // Spawn initial trace and then periodically
    createTrace();
    const spawnInterval = setInterval(() => {
      if (traces.length < 15) {
        createTrace();
      }
    }, 2000);

    // Animation loop
    let animationId: number;

    function animate() {
      animationId = requestAnimationFrame(animate);
      const time = performance.now();

      // Camera orbit
      const camTime = time * 0.0001;
      camera.position.x = Math.sin(camTime) * 25;
      camera.position.z = Math.cos(camTime) * 25;
      camera.lookAt(0, 0, 0);

      // Sweep light follows latest trace
      if (traces.length > 0) {
        const targetTrace = traces[traces.length - 1];
        const tubeGeo = targetTrace.mesh.geometry as THREE.TubeGeometry;
        if (tubeGeo && tubeGeo.parameters && tubeGeo.parameters.path) {
          const path = tubeGeo.parameters.path as THREE.CatmullRomCurve3;
          const lightPos = new THREE.Vector3();
          path.getPointAt((Math.sin(time * 0.001) + 1) * 0.5, lightPos);
          sweepLight.position.set(lightPos.x, 3, lightPos.z);
          pointLight1.position.set(lightPos.x, 3, lightPos.z);
          sweepLight.lookAt(lightPos.x, 0, lightPos.z);
        }
      }

      // Fade and remove traces
      for (let i = traces.length - 1; i >= 0; i--) {
        const t = traces[i];
        const age = time - t.spawnTime;
        if (age > traceLifespan) {
          scene.remove(t.mesh);
          t.mesh.geometry.dispose();
          (t.mesh.material as THREE.Material).dispose();
          traces.splice(i, 1);
        } else {
          (t.mesh.material as THREE.MeshBasicMaterial).opacity = Math.max(0, 1 - age / traceLifespan);
        }
      }

      // Update and remove sparks
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        const age = time - s.spawnTime;
        if (age > sparkLifespan) {
          scene.remove(s.mesh);
          s.mesh.geometry.dispose();
          (s.mesh.material as THREE.Material).dispose();
          sparks.splice(i, 1);
        } else {
          (s.mesh.material as THREE.PointsMaterial).opacity = Math.max(0, 1 - age / sparkLifespan);
          const posArr = s.mesh.geometry.attributes.position.array as Float32Array;
          const userData = (s.mesh as any).userData;
          if (userData && userData.velocities) {
            const velArr = userData.velocities;
            for (let j = 0; j < posArr.length; j += 3) {
              posArr[j] += velArr[j];
              posArr[j + 1] += velArr[j + 1];
              posArr[j + 2] += velArr[j + 2];
              velArr[j + 1] -= 0.01; // gravity
            }
            s.mesh.geometry.attributes.position.needsUpdate = true;
          }
        }
      }

      renderer.render(scene, camera);
    }

    animate();

    // Resize handler
    function onResize() {
      if (!container) return;
      camera.aspect = container.offsetWidth / container.offsetHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.offsetWidth, container.offsetHeight);
    }

    window.addEventListener('resize', onResize);

    // Cleanup
    return () => {
      window.removeEventListener('resize', onResize);
      clearInterval(spawnInterval);
      cancelAnimationFrame(animationId);

      // Dispose all objects
      traces.forEach((t) => {
        scene.remove(t.mesh);
        t.mesh.geometry.dispose();
        (t.mesh.material as THREE.Material).dispose();
      });
      sparks.forEach((s) => {
        scene.remove(s.mesh);
        s.mesh.geometry.dispose();
        (s.mesh.material as THREE.Material).dispose();
      });

      scene.remove(plane);
      scene.remove(gridHelper);
      scene.remove(sweepLight);
      scene.remove(ambientLight);
      scene.remove(pointLight1);
      scene.remove(pointLight2);

      planeGeometry.dispose();
      planeMaterial.dispose();
      gridHelper.dispose();
      coneGeometry.dispose();
      coneMaterial.dispose();

      renderer.dispose();
    };
  }, []);

  return canvasRef;
}
