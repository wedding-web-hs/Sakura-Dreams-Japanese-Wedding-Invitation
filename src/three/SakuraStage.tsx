import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import {
  createInvitationInnerTexture,
  createInvitationWingTexture,
  createWashiTextures,
  SumieLandscapePainter,
} from './washiTextures';

export type IntroStagePhase =
  | 'washi'
  | 'petal'
  | 'landscape'
  | 'unfold'
  | 'calligraphy'
  | 'complete';

interface SakuraStageProps {
  mode: 'intro' | 'invitation';
  replayToken: number;
  skipToken: number;
  scrollProgress: number;
  onPhaseChange?: (phase: IntroStagePhase) => void;
  onIntroComplete?: () => void;
}

interface FallingPetalState {
  mesh: THREE.Mesh;
  speedY: number;
  swayFreq: number;
  swayAmp: number;
  rotSpeedX: number;
  rotSpeedY: number;
  rotSpeedZ: number;
  phaseOffset: number;
  baseX: number;
  baseZ: number;
}

/**
 * Builds a single sculpted 3D cherry blossom petal with authentic tip notch
 * and subtle parabolic cupping so light reflects realistically as it tumbles.
 */
function createSakuraPetalGeometry(scale = 1): THREE.BufferGeometry {
  const segX = 10;
  const segY = 14;
  const positions: number[] = [];
  const colors: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  const innerColor = new THREE.Color('#F5F0E7');
  const midColor = new THREE.Color('#E8B5C1');
  const tipColor = new THREE.Color('#D996A7');

  for (let iy = 0; iy <= segY; iy++) {
    const v = iy / segY; // 0 = stem base, 1 = notched petal tip
    // Teardrop width profile
    const profileWidth = Math.sin(Math.pow(v, 0.72) * Math.PI) * 0.56 * scale;
    // Tip V-notch indentation near center top
    const notchDepth = v > 0.84 ? (v - 0.84) / 0.16 : 0;

    for (let ix = 0; ix <= segX; ix++) {
      const u = ix / segX; // 0..1 across width
      const centeredU = u * 2 - 1; // -1..1

      const x = centeredU * profileWidth;
      const centerDip = Math.max(0, 1 - Math.abs(centeredU) * 3.1);
      const y = (v - 0.45 - notchDepth * centerDip * 0.13) * 1.18 * scale;

      // Natural concave petal curl
      const cupZ =
        (centeredU * centeredU * 0.09 + Math.sin(v * Math.PI) * 0.075) * scale;

      positions.push(x, y, cupZ);
      uvs.push(u, v);

      const c = new THREE.Color();
      if (v < 0.45) {
        c.copy(innerColor).lerp(midColor, v / 0.45);
      } else {
        c.copy(midColor).lerp(tipColor, (v - 0.45) / 0.55);
      }
      colors.push(c.r, c.g, c.b);
    }
  }

  for (let iy = 0; iy < segY; iy++) {
    for (let ix = 0; ix < segX; ix++) {
      const a = iy * (segX + 1) + ix;
      const b = a + 1;
      const c = a + (segX + 1);
      const d = c + 1;
      indices.push(a, b, d, a, d, c);
    }
  }

  const geom = new THREE.BufferGeometry();
  geom.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geom.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geom.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geom.setIndex(indices);
  geom.computeVertexNormals();
  return geom;
}

/**
 * Applies smooth physical paper flex along a wing's X span while rotating.
 */
function applyPaperFlex(
  geom: THREE.PlaneGeometry,
  basePositions: Float32Array,
  flexAmount: number,
  side: 'left' | 'right',
  wingWidth: number
): void {
  const posAttr = geom.attributes.position as THREE.BufferAttribute;
  const arr = posAttr.array as Float32Array;
  for (let i = 0; i < posAttr.count; i++) {
    const bx = basePositions[i * 3];
    const by = basePositions[i * 3 + 1];
    // Distance from crease hinge (0 at hinge -> 1 at outer tip)
    const distNorm =
      side === 'left'
        ? Math.max(0, Math.min(1, (-bx) / wingWidth))
        : Math.max(0, Math.min(1, bx / wingWidth));

    // Quadratic curl along horizontal width + subtle vertical flutter
    const bendZ = Math.pow(distNorm, 1.75) * flexAmount * (1 + 0.12 * Math.cos(by * 1.4));
    arr[i * 3] = bx;
    arr[i * 3 + 1] = by;
    arr[i * 3 + 2] = basePositions[i * 3 + 2] + bendZ;
  }
  posAttr.needsUpdate = true;
  geom.computeVertexNormals();
}

export const SakuraStage: React.FC<SakuraStageProps> = ({
  mode,
  replayToken,
  skipToken,
  scrollProgress,
  onPhaseChange,
  onIntroComplete,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const modeRef = useRef(mode);
  const scrollRef = useRef(scrollProgress);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const triggerReplayRef = useRef<(() => void) | null>(null);
  const triggerSkipRef = useRef<(() => void) | null>(null);

  modeRef.current = mode;
  scrollRef.current = scrollProgress;

  useEffect(() => {
    if (replayToken > 0 && triggerReplayRef.current) {
      triggerReplayRef.current();
    }
  }, [replayToken]);

  useEffect(() => {
    if (skipToken > 0 && triggerSkipRef.current) {
      triggerSkipRef.current();
    }
  }, [skipToken]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Scene & Camera setup
    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#F5F0E7');
    scene.fog = new THREE.Fog('#F5F0E7', 7.5, 16);

    const width = window.innerWidth;
    const height = window.innerHeight;
    const initialAspect = width / Math.max(1, height);
    const getResponsiveMetrics = (aspect: number) => ({
      camZBase: aspect < 1 ? 5.2 + (1 - aspect) * 2.5 : 5.2,
      cardScaleFactor: aspect < 0.85 ? Math.max(0.56, aspect * 0.92) : 1,
    });
    let responsive = getResponsiveMetrics(initialAspect);

    const camera = new THREE.PerspectiveCamera(40, initialAspect, 0.1, 30);
    camera.position.set(0, 0, responsive.camZBase);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.04;
    container.appendChild(renderer.domElement);

    // Warm gallery lighting
    const hemiLight = new THREE.HemisphereLight('#FFFDF8', '#D9CBB8', 1.15);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight('#FFF7EC', 1.25);
    keyLight.position.set(2.8, 4.2, 5.2);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.bias = -0.0005;
    scene.add(keyLight);

    const blossomRimLight = new THREE.DirectionalLight('#E8B5C1', 0.45);
    blossomRimLight.position.set(-3.5, -1.5, 3.2);
    scene.add(blossomRimLight);

    // 1. Textured 3D Washi Paper Screen Backdrop
    const washiBundle = createWashiTextures(512);
    const screenGeom = new THREE.PlaneGeometry(14.5, 9.2, 24, 16);
    const screenBasePos = new Float32Array(
      (screenGeom.attributes.position as THREE.BufferAttribute).array as Float32Array
    );
    const screenMat = new THREE.MeshStandardMaterial({
      map: washiBundle.albedo,
      bumpMap: washiBundle.bump,
      bumpScale: 0.028,
      roughness: 0.94,
      metalness: 0.0,
    });
    const washiScreen = new THREE.Mesh(screenGeom, screenMat);
    washiScreen.position.set(0, 0, -2.4);
    washiScreen.receiveShadow = true;
    scene.add(washiScreen);

    // 2. Self-Painting Japanese Sumi-e Landscape Plane floating right over Washi Screen
    const landscapePainter = new SumieLandscapePainter(1024, 640);
    const landscapeGeom = new THREE.PlaneGeometry(9.6, 6.0, 1, 1);
    const landscapeMat = new THREE.MeshBasicMaterial({
      map: landscapePainter.texture,
      transparent: true,
      opacity: 0.95,
      depthWrite: false,
    });
    const landscapePlane = new THREE.Mesh(landscapeGeom, landscapeMat);
    landscapePlane.position.set(0, 0.05, -2.15);
    scene.add(landscapePlane);

    // 3. 3D Folding Gate-Fold Paper Invitation
    const cardGroup = new THREE.Group();
    cardGroup.position.set(0, -0.05, 0.35);
    scene.add(cardGroup);

    const cardWidth = 1.92;
    const cardHeight = 2.48;
    const wingWidth = cardWidth / 2;

    const innerTex = createInvitationInnerTexture();
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        const refreshed = createInvitationInnerTexture();
        centerMat.map = refreshed;
        centerMat.needsUpdate = true;
        innerTex.dispose();
      });
    }
    const centerMat = new THREE.MeshStandardMaterial({
      map: innerTex,
      bumpMap: washiBundle.bump,
      bumpScale: 0.012,
      roughness: 0.88,
      side: THREE.DoubleSide,
    });
    const centerGeom = new THREE.PlaneGeometry(cardWidth, cardHeight, 12, 12);
    const centerPanel = new THREE.Mesh(centerGeom, centerMat);
    centerPanel.castShadow = true;
    centerPanel.receiveShadow = true;
    cardGroup.add(centerPanel);

    // Left Gate-Fold Wing
    const leftPivot = new THREE.Group();
    leftPivot.position.set(-cardWidth / 2, 0, 0.014);
    cardGroup.add(leftPivot);

    const leftGeom = new THREE.PlaneGeometry(wingWidth, cardHeight, 18, 12);
    // Shift geometry so X=0 is right crease edge and outer tip is -wingWidth
    leftGeom.translate(-wingWidth / 2, 0, 0);
    const leftBasePos = new Float32Array(
      (leftGeom.attributes.position as THREE.BufferAttribute).array as Float32Array
    );
    const leftMat = new THREE.MeshStandardMaterial({
      map: createInvitationWingTexture('left'),
      bumpMap: washiBundle.bump,
      bumpScale: 0.015,
      roughness: 0.9,
      side: THREE.DoubleSide,
    });
    const leftWing = new THREE.Mesh(leftGeom, leftMat);
    leftWing.castShadow = true;
    leftPivot.add(leftWing);

    // Right Gate-Fold Wing
    const rightPivot = new THREE.Group();
    rightPivot.position.set(cardWidth / 2, 0, 0.016);
    cardGroup.add(rightPivot);

    const rightGeom = new THREE.PlaneGeometry(wingWidth, cardHeight, 18, 12);
    rightGeom.translate(wingWidth / 2, 0, 0);
    const rightBasePos = new Float32Array(
      (rightGeom.attributes.position as THREE.BufferAttribute).array as Float32Array
    );
    const rightMat = new THREE.MeshStandardMaterial({
      map: createInvitationWingTexture('right'),
      bumpMap: washiBundle.bump,
      bumpScale: 0.015,
      roughness: 0.9,
      side: THREE.DoubleSide,
    });
    const rightWing = new THREE.Mesh(rightGeom, rightMat);
    rightWing.castShadow = true;
    rightPivot.add(rightWing);

    // Vermilion Hanko Wax/Paper Seal over the closed seam
    const sealGeom = new THREE.CylinderGeometry(0.16, 0.16, 0.018, 32);
    sealGeom.rotateX(Math.PI / 2);
    const sealMat = new THREE.MeshStandardMaterial({
      color: '#B84940',
      roughness: 0.62,
      metalness: 0.05,
      transparent: true,
      opacity: 1,
    });
    const waxSeal = new THREE.Mesh(sealGeom, sealMat);
    waxSeal.position.set(0, 0, 0.05);
    cardGroup.add(waxSeal);

    // 4. Hero Sakura Petal floating toward the camera
    const petalGeom = createSakuraPetalGeometry(0.24);
    const heroPetalMat = new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.62,
      metalness: 0.02,
      transparent: true,
      opacity: 0.96,
      side: THREE.DoubleSide,
    });
    const heroPetal = new THREE.Mesh(petalGeom, heroPetalMat);
    heroPetal.castShadow = true;
    scene.add(heroPetal);

    // 5. Depth-Layered Falling Petals Pool
    const smallPetalGeom = createSakuraPetalGeometry(0.085);
    const fallingMat = new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.72,
      transparent: true,
      opacity: 0.86,
      side: THREE.DoubleSide,
    });

    const fallingPetals: FallingPetalState[] = [];
    const petalCount = 58;
    for (let i = 0; i < petalCount; i++) {
      const mesh = new THREE.Mesh(smallPetalGeom, fallingMat);
      const baseX = (Math.random() - 0.5) * 9.5;
      const baseY = (Math.random() - 0.5) * 7.5;
      const baseZ = -1.6 + Math.random() * 4.6; // Foreground, midground, background
      const scaleVar = 0.6 + Math.random() * 0.85;
      mesh.position.set(baseX, baseY, baseZ);
      mesh.scale.setScalar(scaleVar);
      mesh.rotation.set(Math.random() * 3, Math.random() * 3, Math.random() * 3);
      scene.add(mesh);

      fallingPetals.push({
        mesh,
        speedY: 0.16 + Math.random() * 0.28,
        swayFreq: 0.55 + Math.random() * 0.9,
        swayAmp: 0.22 + Math.random() * 0.42,
        rotSpeedX: (Math.random() - 0.5) * 0.9,
        rotSpeedY: (Math.random() - 0.5) * 1.1,
        rotSpeedZ: (Math.random() - 0.5) * 0.8,
        phaseOffset: Math.random() * Math.PI * 2,
        baseX,
        baseZ,
      });
    }

    // Animation state object controlled by GSAP
    const animState = {
      inkProgress: 0,
      heroPetalT: 0,
      heroPetalAlpha: 0,
      cardOpacity: 0,
      cardScale: 0.82,
      cardY: -0.85,
      cardRotX: 0.24,
      unfoldProgress: 0,
      sealAlpha: 1,
      blossomShowerAlpha: 0.25,
    };

    const applyCardState = () => {
      // Hinge angles: folded shut (PI - 0.03) -> open outward (0.14 rad graceful V-booklet)
      const closedAngle = Math.PI - 0.025;
      const openAngle = 0.14;
      const u = animState.unfoldProgress;
      const easedU = gsap.parseEase('power3.inOut')(u);

      const angle = closedAngle + (openAngle - closedAngle) * easedU;
      leftPivot.rotation.y = angle;
      rightPivot.rotation.y = -angle;

      // Physical paper flex peaks mid-swing and relaxes smoothly when open
      const swingSpeedBow = Math.sin(u * Math.PI) * 0.24;
      applyPaperFlex(leftGeom, leftBasePos, swingSpeedBow, 'left', wingWidth);
      applyPaperFlex(rightGeom, rightBasePos, swingSpeedBow, 'right', wingWidth);

      cardGroup.position.y = animState.cardY;
      cardGroup.scale.setScalar(animState.cardScale * responsive.cardScaleFactor);
      cardGroup.rotation.x = animState.cardRotX;
      cardGroup.visible = animState.cardOpacity > 0.005;

      centerMat.transparent = true;
      leftMat.transparent = true;
      rightMat.transparent = true;
      centerMat.opacity = animState.cardOpacity;
      leftMat.opacity = animState.cardOpacity;
      rightMat.opacity = animState.cardOpacity;

      sealMat.opacity = animState.sealAlpha * animState.cardOpacity;
      waxSeal.visible = sealMat.opacity > 0.02;
    };

    const buildIntroTimeline = () => {
      if (timelineRef.current) {
        timelineRef.current.kill();
      }

      // Reset initial states
      animState.inkProgress = 0;
      animState.heroPetalT = 0;
      animState.heroPetalAlpha = 0;
      animState.cardOpacity = 0;
      animState.cardScale = 0.82;
      animState.cardY = -0.85;
      animState.cardRotX = 0.24;
      animState.unfoldProgress = 0;
      animState.sealAlpha = 1;
      animState.blossomShowerAlpha = 0.18;
      landscapePainter.render(0);
      applyCardState();

      if (prefersReducedMotion) {
        animState.inkProgress = 1;
        animState.cardOpacity = 1;
        animState.cardScale = 1;
        animState.cardY = 0;
        animState.cardRotX = 0.04;
        animState.unfoldProgress = 1;
        animState.sealAlpha = 0;
        animState.blossomShowerAlpha = 1;
        landscapePainter.render(1);
        applyCardState();
        onPhaseChange?.('complete');
        onIntroComplete?.();
        return;
      }

      const tl = gsap.timeline();
      timelineRef.current = tl;

      tl.call(() => onPhaseChange?.('washi'))
        // Phase 1: Washi breath + Hero petal floats toward camera
        .call(() => onPhaseChange?.('petal'), undefined, 0.3)
        .to(
          animState,
          {
            heroPetalAlpha: 1,
            duration: 0.45,
            ease: 'power2.out',
          },
          0.3
        )
        .to(
          animState,
          {
            heroPetalT: 1,
            duration: 2.35,
            ease: 'power1.inOut',
          },
          0.35
        )
        .to(
          animState,
          {
            heroPetalAlpha: 0,
            duration: 0.45,
            ease: 'power2.in',
          },
          2.25
        )
        // Phase 2: Japanese Sumi-e Ink Landscape paints itself
        .call(() => onPhaseChange?.('landscape'), undefined, 1.05)
        .to(
          animState,
          {
            inkProgress: 1,
            duration: 2.6,
            ease: 'power2.inOut',
            onUpdate: () => {
              landscapePainter.render(animState.inkProgress);
            },
          },
          1.05
        )
        // Phase 3: 3D Folded Invitation enters & unfolds with paper physics
        .call(() => onPhaseChange?.('unfold'), undefined, 2.55)
        .to(
          animState,
          {
            cardOpacity: 1,
            cardScale: 1.02,
            cardY: -0.02,
            cardRotX: 0.05,
            duration: 1.05,
            ease: 'power3.out',
            onUpdate: applyCardState,
          },
          2.55
        )
        .to(
          animState,
          {
            sealAlpha: 0,
            duration: 0.45,
            ease: 'power2.out',
            onUpdate: applyCardState,
          },
          3.2
        )
        .to(
          animState,
          {
            unfoldProgress: 1,
            duration: 1.55,
            ease: 'power2.inOut',
            onUpdate: applyCardState,
          },
          3.3
        )
        // Phase 4: Calligraphy & final blossom flourish
        .call(() => onPhaseChange?.('calligraphy'), undefined, 4.35)
        .to(
          animState,
          {
            blossomShowerAlpha: 1,
            duration: 1.1,
            ease: 'power2.out',
          },
          4.4
        )
        // Gentle retreat of 3D mesh card as HTML calligraphy becomes crisp focal center
        .to(
          animState,
          {
            cardScale: 0.96,
            cardOpacity: 0.16,
            duration: 1.1,
            ease: 'power2.inOut',
            onUpdate: applyCardState,
          },
          4.95
        )
        .call(() => {
          onPhaseChange?.('complete');
          onIntroComplete?.();
        }, undefined, 5.6);
    };

    triggerReplayRef.current = buildIntroTimeline;
    triggerSkipRef.current = () => {
      if (timelineRef.current) {
        timelineRef.current.kill();
      }
      animState.inkProgress = 1;
      animState.heroPetalAlpha = 0;
      animState.cardOpacity = 0.08;
      animState.cardScale = 0.95;
      animState.cardY = 0;
      animState.unfoldProgress = 1;
      animState.sealAlpha = 0;
      animState.blossomShowerAlpha = 1;
      landscapePainter.render(1);
      applyCardState();
      onPhaseChange?.('complete');
      onIntroComplete?.();
    };

    buildIntroTimeline();

    // Pointer parallax state
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const handlePointerMove = (e: PointerEvent) => {
      pointer.targetX = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.targetY = -(e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    const handleResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const aspect = w / Math.max(1, h);
      responsive = getResponsiveMetrics(aspect);
      camera.aspect = aspect;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      applyCardState();
    };
    window.addEventListener('resize', handleResize);

    // Main render loop
    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      // Smooth pointer parallax + gentle scroll camera movement
      pointer.x += (pointer.targetX - pointer.x) * 0.04;
      pointer.y += (pointer.targetY - pointer.y) * 0.04;

      const isInvitation = modeRef.current === 'invitation';
      const s = scrollRef.current;

      const targetCamX = pointer.x * (isInvitation ? 0.22 : 0.34);
      const targetCamY = pointer.y * (isInvitation ? 0.14 : 0.22) - (isInvitation ? s * 0.85 : 0);
      const targetCamZ =
        (isInvitation ? responsive.camZBase + 0.45 + Math.sin(s * Math.PI) * 0.35 : responsive.camZBase);

      camera.position.x += (targetCamX - camera.position.x) * 0.05;
      camera.position.y += (targetCamY - camera.position.y) * 0.05;
      camera.position.z += (targetCamZ - camera.position.z) * 0.05;
      camera.lookAt(0, isInvitation ? -s * 0.65 : 0, -0.4);

      // Gentle breathing undulation on background washi screen
      const scrPos = screenGeom.attributes.position as THREE.BufferAttribute;
      const arr = scrPos.array as Float32Array;
      for (let i = 0; i < scrPos.count; i++) {
        const bx = screenBasePos[i * 3];
        const by = screenBasePos[i * 3 + 1];
        arr[i * 3 + 2] =
          screenBasePos[i * 3 + 2] +
          Math.sin(bx * 0.45 + elapsed * 0.55) * 0.045 +
          Math.cos(by * 0.55 + elapsed * 0.4) * 0.035;
      }
      scrPos.needsUpdate = true;

      // Landscape plane subtle depth fade in invitation mode so body text stays effortlessly legible
      landscapeMat.opacity = isInvitation ? 0.42 : 0.96;
      if (isInvitation && animState.cardOpacity > 0) {
        animState.cardOpacity = Math.max(0, animState.cardOpacity - 0.02);
        applyCardState();
      }

      // Hero 3D petal sweeping trajectory toward camera
      const ht = animState.heroPetalT;
      heroPetal.visible = animState.heroPetalAlpha > 0.01;
      heroPetalMat.opacity = animState.heroPetalAlpha;
      heroPetal.position.set(
        THREE.MathUtils.lerp(1.45, -0.55, ht) + Math.sin(ht * Math.PI * 2.1) * 0.35,
        THREE.MathUtils.lerp(0.95, -0.25, ht) + Math.cos(ht * Math.PI * 1.4) * 0.18,
        THREE.MathUtils.lerp(-1.4, 4.15, Math.pow(ht, 1.12))
      );
      heroPetal.rotation.set(
        0.5 + ht * 2.3 + Math.sin(elapsed * 2) * 0.12,
        -0.3 + ht * 3.1,
        0.25 + ht * 1.6
      );

      // Update depth-layered falling petals
      fallingMat.opacity = 0.85 * animState.blossomShowerAlpha;
      for (const p of fallingPetals) {
        if (!prefersReducedMotion) {
          p.mesh.position.y -= p.speedY * 0.016;
          p.mesh.position.x =
            p.baseX +
            Math.sin(elapsed * p.swayFreq + p.phaseOffset) * p.swayAmp +
            pointer.x * (p.baseZ > 0.5 ? 0.25 : 0.08);
          p.mesh.rotation.x += p.rotSpeedX * 0.016;
          p.mesh.rotation.y += p.rotSpeedY * 0.016;
          p.mesh.rotation.z += p.rotSpeedZ * 0.016;

          if (p.mesh.position.y < -3.9) {
            p.mesh.position.y = 3.9;
            p.baseX = (Math.random() - 0.5) * 9.5;
          }
        }
      }

      // Subtle card hover float during intro complete
      if (!isInvitation && animState.cardOpacity > 0.05) {
        cardGroup.rotation.y = pointer.x * 0.09;
        cardGroup.rotation.x = animState.cardRotX - pointer.y * 0.06;
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);
      if (timelineRef.current) timelineRef.current.kill();
      renderer.dispose();
      screenGeom.dispose();
      screenMat.dispose();
      landscapeGeom.dispose();
      landscapeMat.dispose();
      centerGeom.dispose();
      centerMat.dispose();
      leftGeom.dispose();
      leftMat.dispose();
      rightGeom.dispose();
      rightMat.dispose();
      sealGeom.dispose();
      sealMat.dispose();
      petalGeom.dispose();
      heroPetalMat.dispose();
      smallPetalGeom.dispose();
      fallingMat.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={containerRef} className="sakura-stage-canvas" aria-hidden="true" />;
};
