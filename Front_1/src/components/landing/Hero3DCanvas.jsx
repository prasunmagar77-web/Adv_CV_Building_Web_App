import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

export function Hero3DCanvas() {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const isSoftwareGl = (() => {
      try {
        const probe = document.createElement('canvas').getContext('webgl2');
        if (!probe) return true;
        const ext = probe.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : probe.RENDERER;
        const gpu = String(probe.getParameter(param));
        probe.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const width = container.clientWidth || 640;
    const height = container.clientHeight || 560;

    renderer.setSize(width, height);
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(0, 0.2, 8.2);

    const hemiLight = new THREE.HemisphereLight(0xeef2ff, 0xf8fafc, 1.1);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff7ed, 1.4);
    keyLight.position.set(4, 6, 5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x6366f1, 0.65);
    rimLight.position.set(-5, -2, 3);
    scene.add(rimLight);

    const group = new THREE.Group();
    scene.add(group);

    const sheetGeo = new THREE.BoxGeometry(2.4, 3.2, 0.04);
    const frameGeo = new THREE.BoxGeometry(2.46, 3.26, 0.02);
    const barGeo = new THREE.BoxGeometry(1.5, 0.08, 0.05);
    const ringGeo = new THREE.TorusGeometry(2.15, 0.014, 16, 80);

    const paperMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      roughness: 0.32,
      metalness: 0.05,
      clearcoat: 0.4,
      transparent: true,
      opacity: 0.85,
    });

    const slatePlaneMat = new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      roughness: 0.45,
      metalness: 0.2,
      transparent: true,
      opacity: 0.55,
    });

    const indigoAccentMat = new THREE.MeshStandardMaterial({
      color: 0x4f46e5,
      roughness: 0.25,
      metalness: 0.65,
    });

    const ringMat = new THREE.MeshStandardMaterial({
      color: 0xc7d2fe,
      roughness: 0.3,
      metalness: 0.4,
      transparent: true,
      opacity: 0.6,
    });

    const backSheet = new THREE.Mesh(sheetGeo, slatePlaneMat);
    backSheet.position.set(-0.7, -0.35, -0.6);
    backSheet.rotation.set(0.08, -0.28, 0.08);
    group.add(backSheet);

    const midSheet = new THREE.Mesh(frameGeo, paperMat);
    midSheet.position.set(0.35, 0.15, -0.1);
    midSheet.rotation.set(-0.06, 0.22, -0.05);
    group.add(midSheet);

    const accentBar = new THREE.Mesh(barGeo, indigoAccentMat);
    accentBar.position.set(0.35, 1.32, -0.04);
    accentBar.rotation.copy(midSheet.rotation);
    group.add(accentBar);

    const orbitRing = new THREE.Mesh(ringGeo, ringMat);
    orbitRing.rotation.set(Math.PI * 0.36, 0.25, 0.1);
    group.add(orbitRing);

    let pointerX = 0;
    let pointerY = 0;
    const onPointerMove = (e) => {
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      pointerX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      pointerY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 640;
      const h = container.clientHeight || 560;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    let frameId = 0;
    let disposed = false;
    const clock = new THREE.Clock();

    function afterDraw(cb) {
      const gl = renderer.getContext();
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    const tick = () => {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.1);
      const elapsed = clock.getElapsedTime();

      if (!prefersReducedMotion) {
        group.rotation.y = THREE.MathUtils.damp(
          group.rotation.y,
          pointerX * 0.18 + Math.sin(elapsed * 0.35) * 0.08,
          3,
          delta
        );
        group.rotation.x = THREE.MathUtils.damp(
          group.rotation.x,
          -pointerY * 0.12 + Math.cos(elapsed * 0.25) * 0.04,
          3,
          delta
        );
        orbitRing.rotation.z += delta * 0.12;
      }

      renderer.render(scene, camera);
      if (prefersReducedMotion) return;
      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      sheetGeo.dispose();
      frameGeo.dispose();
      barGeo.dispose();
      ringGeo.dispose();
      paperMat.dispose();
      slatePlaneMat.dispose();
      indigoAccentMat.dispose();
      ringMat.dispose();
      envTarget.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden opacity-85"
    />
  );
}
