"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

interface PointerRef {
  x: number;
  y: number;
}

const ROOM_VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform vec2 uPointer;
  uniform sampler2D uTexA;
  uniform sampler2D uTexB;
  uniform float uMix;
  uniform float uPlaneAspect;
  uniform float uTexAspectA;
  uniform float uTexAspectB;
  uniform float uShiftX;

  varying vec2 vUv;
  varying float vSunbeam;

  vec2 coverUv(vec2 uv, float planeAsp, float texAsp, float shiftX) {
    vec2 s = vec2(1.0);
    if (planeAsp > texAsp) {
      s.y = texAsp / planeAsp;
    } else {
      s.x = planeAsp / texAsp;
    }
    s *= 0.99;
    vec2 outUv = (uv - 0.5) * s + 0.5;
    outUv.x += shiftX;
    return clamp(outUv, 0.002, 0.998);
  }

  void main() {
    vUv = uv;
    vec3 pos = position;

    vec2 uvA = coverUv(uv, uPlaneAspect, uTexAspectA, uShiftX);
    vec2 uvB = coverUv(uv, uPlaneAspect, uTexAspectB, uShiftX);
    float lumaA = dot(texture2D(uTexA, uvA).rgb, vec3(0.299, 0.587, 0.114));
    float lumaB = dot(texture2D(uTexB, uvB).rgb, vec3(0.299, 0.587, 0.114));
    float luma = mix(lumaA, lumaB, uMix);

    // 2.5D room depth: subjects on the right lift gently forward from the sunlit plaster wall
    float rightZone = smoothstep(0.22, 0.62, uv.x);
    float depthLift = (1.0 - luma) * 0.22 * rightZone;

    float breeze =
      sin(uv.x * 2.8 + uTime * 0.34) * 0.032 +
      cos(uv.y * 2.2 - uTime * 0.26) * 0.028;

    pos.z += depthLift + breeze;
    pos.z += (uv.x - 0.5) * uPointer.x * 0.15 + (uv.y - 0.5) * uPointer.y * 0.10;

    vSunbeam = sin((uv.x * 1.4 - uv.y * 0.9) * 3.0 - uTime * 0.3);

    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const ROOM_FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;
  uniform vec2 uPointer;
  uniform sampler2D uTexA;
  uniform sampler2D uTexB;
  uniform float uMix;
  uniform float uPlaneAspect;
  uniform float uTexAspectA;
  uniform float uTexAspectB;
  uniform float uShiftX;
  uniform float uReady;

  varying vec2 vUv;
  varying float vSunbeam;

  vec2 coverUv(vec2 uv, float planeAsp, float texAsp, float shiftX) {
    vec2 s = vec2(1.0);
    if (planeAsp > texAsp) {
      s.y = texAsp / planeAsp;
    } else {
      s.x = planeAsp / texAsp;
    }
    s *= 0.99;
    vec2 outUv = (uv - 0.5) * s + 0.5;
    outUv.x += shiftX;
    return clamp(outUv, 0.002, 0.998);
  }

  vec3 sampleCrisp(sampler2D tex, vec2 uv) {
    vec3 center = texture2D(tex, uv).rgb;
    vec2 e = vec2(1.0 / 2688.0, 1.0 / 1512.0);
    vec3 blur = 0.25 * (
      texture2D(tex, uv + vec2(e.x, 0.0)).rgb +
      texture2D(tex, uv - vec2(e.x, 0.0)).rgb +
      texture2D(tex, uv + vec2(0.0, e.y)).rgb +
      texture2D(tex, uv - vec2(0.0, e.y)).rgb
    );
    return clamp(center + (center - blur) * 0.24, 0.0, 1.0);
  }

  void main() {
    // Slow-motion ambient room drift with minimal magnification to preserve HD sharpness
    float kbZoom = 1.005 + 0.008 * sin(uTime * 0.22);
    vec2 kbPan = vec2(sin(uTime * 0.14) * 0.004, cos(uTime * 0.12) * 0.003);
    vec2 driftedUv = (vUv - 0.5) / kbZoom + 0.5 + kbPan;

    // Continuous scroll-scrubbed slow-motion depth zoom between adjacent frames
    float eased = uMix * uMix * (3.0 - 2.0 * uMix);
    float outZoom = 1.0 + eased * 0.035;
    float inZoom = 1.0 - (1.0 - eased) * 0.015;
    vec2 parallax = uPointer * 0.010;

    vec2 uvA = coverUv((driftedUv - 0.5) / outZoom + 0.5 - parallax, uPlaneAspect, uTexAspectA, uShiftX);
    vec2 uvB = coverUv((driftedUv - 0.5) / inZoom + 0.5 - parallax, uPlaneAspect, uTexAspectB, uShiftX);

    vec3 colA = sampleCrisp(uTexA, uvA);
    vec3 colB = sampleCrisp(uTexB, uvB);
    vec3 color = mix(colA, colB, eased);

    gl_FragColor = vec4(color, uReady);
  }
`;

function LivingRoomScrollPlane({
  allImages,
  targetFrameRef,
  pointerRef,
  isMobile,
  onReady,
}: {
  allImages: string[];
  targetFrameRef: React.MutableRefObject<number>;
  pointerRef: React.MutableRefObject<PointerRef>;
  isMobile: boolean;
  onReady?: () => void;
}) {
  const { viewport, gl } = useThree();
  const meshRef = useRef<THREE.Mesh>(null);
  const matRef = useRef<THREE.ShaderMaterial>(null);

  const texturesRef = useRef<(THREE.Texture | null)[]>([]);
  const aspectsRef = useRef<number[]>([]);
  const smoothFrameRef = useRef<number>(0);
  const smoothPointer = useRef(new THREE.Vector2(0, 0));
  const readyNotifiedRef = useRef(false);

  const fallbackTexture = useMemo(() => {
    const data = new Uint8Array([255, 250, 247, 255]);
    const tex = new THREE.DataTexture(data, 1, 1, THREE.RGBAFormat);
    tex.needsUpdate = true;
    return tex;
  }, []);

  const initialUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPointer: { value: new THREE.Vector2(0, 0) },
      uTexA: { value: fallbackTexture },
      uTexB: { value: fallbackTexture },
      uMix: { value: 0 },
      uPlaneAspect: { value: 1.77 },
      uTexAspectA: { value: 1.77 },
      uTexAspectB: { value: 1.77 },
      uShiftX: { value: 0 },
      uReady: { value: 0 },
    }),
    [fallbackTexture]
  );

  useEffect(() => {
    let cancelled = false;
    const loader = new THREE.TextureLoader();
    const loaded: THREE.Texture[] = [];
    texturesRef.current = new Array(allImages.length).fill(null);
    aspectsRef.current = new Array(allImages.length).fill(1.77);

    allImages.forEach((src, i) => {
      loader.load(src, (tex) => {
        if (cancelled) {
          tex.dispose();
          return;
        }
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.generateMipmaps = true;
        tex.minFilter = THREE.LinearMipmapLinearFilter;
        tex.magFilter = THREE.LinearFilter;
        tex.anisotropy = Math.min(8, gl.capabilities.getMaxAnisotropy());
        tex.wrapS = THREE.ClampToEdgeWrapping;
        tex.wrapT = THREE.ClampToEdgeWrapping;
        tex.needsUpdate = true;
        texturesRef.current[i] = tex;
        loaded.push(tex);

        const img = tex.image as { width?: number; height?: number } | undefined;
        if (img && img.width && img.height) {
          aspectsRef.current[i] = img.width / img.height;
        }

        const mat = matRef.current;
        if (i === 0 && mat && mat.uniforms.uReady.value === 0) {
          mat.uniforms.uTexA.value = tex;
          mat.uniforms.uTexB.value = tex;
          mat.uniforms.uTexAspectA.value = aspectsRef.current[0];
          mat.uniforms.uTexAspectB.value = aspectsRef.current[0];
          mat.uniforms.uReady.value = 1;
          if (!readyNotifiedRef.current) {
            readyNotifiedRef.current = true;
            onReady?.();
          }
        }
      });
    });

    return () => {
      cancelled = true;
      loaded.forEach((t) => t.dispose());
    };
  }, [allImages, gl, onReady]);

  useEffect(() => {
    return () => {
      fallbackTexture.dispose();
    };
  }, [fallbackTexture]);

  useFrame((state, delta) => {
    const mat = matRef.current;
    if (!mat) return;

    const t = state.clock.getElapsedTime();
    mat.uniforms.uTime.value = t;

    smoothPointer.current.x = THREE.MathUtils.lerp(
      smoothPointer.current.x,
      pointerRef.current.x,
      0.045
    );
    smoothPointer.current.y = THREE.MathUtils.lerp(
      smoothPointer.current.y,
      pointerRef.current.y,
      0.045
    );
    mat.uniforms.uPointer.value.copy(smoothPointer.current);

    // Slow-motion inertia damp across the scroll target frame
    const maxFrame = Math.max(0, allImages.length - 1);
    const target = Math.max(0, Math.min(maxFrame, targetFrameRef.current));
    smoothFrameRef.current = THREE.MathUtils.damp(
      smoothFrameRef.current,
      target,
      4.2,
      Math.min(delta, 0.05)
    );

    const idxA = Math.min(maxFrame, Math.floor(smoothFrameRef.current));
    const idxB = Math.min(maxFrame, idxA + 1);
    const rawFract = smoothFrameRef.current - idxA;
    // Dwell cleanly on each frame (first/last 34%) so photos stay sharp and avoid long ghostly double-exposure
    const mixVal = THREE.MathUtils.smoothstep(rawFract, 0.34, 0.66);

    const texA = texturesRef.current[idxA] ?? texturesRef.current[0];
    const texB = texturesRef.current[idxB] ?? texA;

    if (texA) {
      mat.uniforms.uTexA.value = texA;
      mat.uniforms.uTexAspectA.value = aspectsRef.current[idxA] ?? 1.77;
      mat.uniforms.uReady.value = 1;
    }
    if (texB) {
      mat.uniforms.uTexB.value = texB;
      mat.uniforms.uTexAspectB.value = aspectsRef.current[idxB] ?? 1.77;
    }
    mat.uniforms.uMix.value = mixVal;

    const planeAspect = viewport.width / Math.max(0.01, viewport.height);
    mat.uniforms.uPlaneAspect.value = planeAspect;
    mat.uniforms.uShiftX.value = isMobile ? 0.2 : 0.0;

    if (meshRef.current) {
      const targetRotY = smoothPointer.current.x * 0.05 + Math.sin(t * 0.22) * 0.016;
      const targetRotX = -smoothPointer.current.y * 0.035 + Math.cos(t * 0.19) * 0.012;
      meshRef.current.rotation.y = THREE.MathUtils.lerp(
        meshRef.current.rotation.y,
        targetRotY,
        0.045
      );
      meshRef.current.rotation.x = THREE.MathUtils.lerp(
        meshRef.current.rotation.x,
        targetRotX,
        0.045
      );
    }
  });

  const segX = isMobile ? 24 : 48;
  const segY = isMobile ? 16 : 32;

  return (
    <mesh
      ref={meshRef}
      scale={[viewport.width * 1.045, viewport.height * 1.045, 1]}
    >
      <planeGeometry args={[1, 1, segX, segY]} />
      <shaderMaterial
        ref={matRef}
        transparent
        depthWrite={false}
        uniforms={initialUniforms}
        vertexShader={ROOM_VERTEX_SHADER}
        fragmentShader={ROOM_FRAGMENT_SHADER}
      />
    </mesh>
  );
}

export default function LivingRoomCanvas({
  allImages,
  targetFrameRef,
  pointerRef,
  isMobile,
  onReady,
}: {
  allImages: string[];
  targetFrameRef: React.MutableRefObject<number>;
  pointerRef: React.MutableRefObject<PointerRef>;
  isMobile: boolean;
  onReady?: () => void;
}) {
  return (
    <Canvas
      dpr={[1, 2.25]}
      camera={{ position: [0, 0, 4.8], fov: 42 }}
      gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      className="h-full w-full pointer-events-none"
    >
      <LivingRoomScrollPlane
        allImages={allImages}
        targetFrameRef={targetFrameRef}
        pointerRef={pointerRef}
        isMobile={isMobile}
        onReady={onReady}
      />
    </Canvas>
  );
}
