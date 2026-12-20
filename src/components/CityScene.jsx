import React, { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import {
  CANDIDATES,
  CANDIDATES_BY_ID,
  DEMAND_GRID,
  DISTRICTS,
  DISTRICTS_BY_ID,
} from '../engine/scenario.js';

const ACCENT = {
  erqi: '#7fa7ff',
  cbd: '#ffcf6e',
  beilonghu: '#ffd88a',
  eaststation: '#5fe7ff',
  longzihu: '#4fe9ff',
  jingkai: '#42f5b3',
  binhe: '#8aa8ff',
  airport: '#42f5b3',
};

const STYLE = {
  erqi: { spacing: 0.9, extent: 1.55, hMin: 0.9, hMax: 2.9, wMin: 0.34, wMax: 0.58, density: 0.53 },
  cbd: { spacing: 0.96, extent: 1.26, hMin: 1.8, hMax: 7.2, wMin: 0.42, wMax: 0.78, density: 0.52 },
  beilonghu: { spacing: 0.98, extent: 1.45, hMin: 1.4, hMax: 4.4, wMin: 0.38, wMax: 0.66, density: 0.48, lake: 1.9 },
  eaststation: { spacing: 1.02, extent: 1.15, hMin: 1.1, hMax: 3.4, wMin: 0.38, wMax: 0.68, density: 0.43, plaza: true },
  longzihu: { spacing: 1.0, extent: 1.32, hMin: 1.1, hMax: 3.3, wMin: 0.36, wMax: 0.66, density: 0.49, lake: 1.15 },
  jingkai: { spacing: 1.1, extent: 1.24, hMin: 0.75, hMax: 2.0, wMin: 0.56, wMax: 0.94, density: 0.45 },
  binhe: { spacing: 1.06, extent: 1.2, hMin: 1.3, hMax: 3.6, wMin: 0.38, wMax: 0.66, density: 0.46 },
  airport: { spacing: 1.72, extent: 1.2, hMin: 0.55, hMax: 1.6, wMin: 1.0, wMax: 2.0, density: 0.5, airport: true },
};

function seededRandom(seed) {
  let t = seed >>> 0;
  return () => {
    t += 0x6d2b79f5;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

function hashString(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function makeGlowTexture() {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const g = c.getContext('2d');
  const grad = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  grad.addColorStop(0, 'rgba(255,255,255,1)');
  grad.addColorStop(0.18, 'rgba(255,255,255,0.82)');
  grad.addColorStop(0.42, 'rgba(255,255,255,0.28)');
  grad.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function glowSprite(tex, color, scale, opacity = 0.8) {
  const mat = new THREE.SpriteMaterial({
    map: tex, color, transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false,
  });
  const s = new THREE.Sprite(mat);
  s.scale.setScalar(scale);
  return s;
}

function buildCity(scene, glowTex) {
  const groups = {};
  const root = new THREE.Group();
  root.position.set(0, 0, 0);
  scene.add(root);

  // ---------- Ground slab & grid ----------
  const groundShape = new THREE.Shape();
  const x0 = -17.5, x1 = 30, z0 = -18.5, z1 = 32.5, r = 3.2;
  // Shape 平面 XY 旋转 -90° 后，y 对应世界坐标 -z
  const sy0 = -z0, sy1 = -z1;
  groundShape.moveTo(x0 + r, sy0);
  groundShape.lineTo(x1 - r, sy0);
  groundShape.quadraticCurveTo(x1, sy0, x1, sy0 - r);
  groundShape.lineTo(x1, sy1 + r);
  groundShape.quadraticCurveTo(x1, sy1, x1 - r, sy1);
  groundShape.lineTo(x0 + r, sy1);
  groundShape.quadraticCurveTo(x0, sy1, x0, sy1 + r);
  groundShape.lineTo(x0, sy0 - r);
  groundShape.quadraticCurveTo(x0, sy0, x0 + r, sy0);
  const groundGeo = new THREE.ShapeGeometry(groundShape, 18);
  const groundMat = new THREE.MeshStandardMaterial({ color: '#071521', roughness: 0.84, metalness: 0.24 });
  const ground = new THREE.Mesh(groundGeo, groundMat);
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -0.04;
  root.add(ground);

  const outlinePts = groundShape.getPoints(80).map((p) => new THREE.Vector3(p.x, 0.035, -p.y));
  const outlineGeo = new THREE.BufferGeometry().setFromPoints(outlinePts);
  const outline = new THREE.Line(outlineGeo, new THREE.LineBasicMaterial({ color: '#2fbfc8', transparent: true, opacity: 0.42 }));
  root.add(outline);

  const grid = new THREE.GridHelper(72, 48, 0x1d6374, 0x0f3342);
  grid.position.set(6.25, 0.012, 7);
  grid.material.transparent = true;
  grid.material.opacity = 0.22;
  grid.material.depthWrite = false;
  root.add(grid);

  // 柔和底光
  const bgGlowMat = new THREE.MeshBasicMaterial({
    map: glowTex, color: '#0d8da0', transparent: true, opacity: 0.22, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false,
  });
  const groundGlow = new THREE.Mesh(new THREE.PlaneGeometry(58, 62), bgGlowMat);
  groundGlow.rotation.x = -Math.PI / 2;
  groundGlow.position.set(6.25, -0.02, 7);
  root.add(groundGlow);

  // ---------- Water ----------
  const waterMat = new THREE.MeshStandardMaterial({ color: '#041a27', roughness: 0.2, metalness: 0.55, transparent: true, opacity: 0.96 });
  const waterRimMat = new THREE.MeshBasicMaterial({ color: '#2dc7d7', transparent: true, opacity: 0.38, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
  function addLake(x, z, rx, rz, y = 0.032) {
    const disc = new THREE.Mesh(new THREE.CircleGeometry(1, 72), waterMat);
    disc.rotation.x = -Math.PI / 2;
    disc.scale.set(rx, rz, 1);
    disc.position.set(x, y, z);
    root.add(disc);
    const rim = new THREE.Mesh(new THREE.RingGeometry(0.945, 1.0, 72), waterRimMat);
    rim.rotation.x = -Math.PI / 2;
    rim.scale.set(rx, rz, 1);
    rim.position.set(x, y + 0.005, z);
    root.add(rim);
  }
  addLake(6.2, -7.6, 1.95, 1.62);
  addLake(12.7, -5.05, 1.12, 0.95);

  // ---------- Buildings ----------
  const buildings = [];
  for (const d of DISTRICTS) {
    const st = STYLE[d.id];
    const rng = seededRandom(hashString(d.id + '-buildings'));
    const n = Math.ceil((st.extent * d.sigma) / st.spacing) + 1;
    for (let gx = -n; gx <= n; gx++) {
      for (let gz = -n; gz <= n; gz++) {
        let bx = gx * st.spacing + (rng() - 0.5) * st.spacing * 0.42;
        let bz = gz * st.spacing + (rng() - 0.5) * st.spacing * 0.42;
        const dist = Math.hypot(bx, bz);
        const maxR = st.extent * d.sigma;
        if (dist > maxR) continue;
        // 让中心区更密
        const prob = st.density * Math.exp(-(dist * dist) / (2 * Math.pow(maxR * 0.68, 2)));
        if (rng() > prob) continue;
        if (st.lake && dist < st.lake * 1.08) continue;
        if (st.plaza && Math.abs(bx - 0.05) < 1.9 && Math.abs(bz - 0.1) < 1.2) continue;
        if (st.airport) {
          // 给跑道与航站楼留出净空
          const rx = bx + 0.4, rz = bz - 0.2;
          if (Math.abs(rx - 0.1 * 0 + 0.0) < 1.1 && Math.abs(rz) < 4.6) continue;
          if (Math.abs(rx - 0.7) < 1.8 && Math.abs(rz - 0.2) < 1.2) continue;
        }
        const w = st.wMin + (st.wMax - st.wMin) * rng();
        const dep = st.wMin + (st.wMax - st.wMin) * rng();
        const centerBias = Math.exp(-(dist * dist) / (2 * Math.pow(d.sigma * 0.68, 2)));
        const h = st.hMin + (st.hMax - st.hMin) * rng() * (0.55 + 0.45 * centerBias);
        buildings.push({ x: d.x + bx, z: d.z + bz, w, d: dep, h, districtId: d.id, accent: ACCENT[d.id], bright: 0.85 + rng() * 0.35 });
      }
    }
  }

  const bodyGeo = new THREE.BoxGeometry(1, 1, 1);
  const bodyMat = new THREE.MeshStandardMaterial({
    color: '#ffffff', roughness: 0.28, metalness: 0.5, transparent: true, opacity: 0.94, emissive: '#0d3b51', emissiveIntensity: 0.82,
  });
  const bodyMesh = new THREE.InstancedMesh(bodyGeo, bodyMat, buildings.length);
  const capGeo = new THREE.BoxGeometry(1, 1, 1);
  const capMat = new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.68, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false });
  const capMesh = new THREE.InstancedMesh(capGeo, capMat, buildings.length);
  const dummy = new THREE.Object3D();
  const cLow = new THREE.Color('#0e2b41');
  const cHigh = new THREE.Color('#24536e');
  const capColor = new THREE.Color();
  buildings.forEach((b, i) => {
    dummy.position.set(b.x, b.h / 2, b.z);
    dummy.rotation.set(0, 0, 0);
    dummy.scale.set(b.w, b.h, b.d);
    dummy.updateMatrix();
    bodyMesh.setMatrixAt(i, dummy.matrix);
    const bodyColor = cLow.clone().lerp(cHigh, Math.min(1, b.h / 6) * 0.6 + (b.bright - 0.85) * 0.5);
    bodyMesh.setColorAt(i, bodyColor);
    // 屋顶发光薄片
    dummy.position.set(b.x, b.h + 0.025, b.z);
    dummy.scale.set(b.w * 0.92, 0.05, b.d * 0.92);
    dummy.updateMatrix();
    capMesh.setMatrixAt(i, dummy.matrix);
    capColor.set(b.accent).multiplyScalar(0.66 + Math.min(0.6, b.h / 12));
    capMesh.setColorAt(i, capColor);
  });
  bodyMesh.instanceMatrix.needsUpdate = true;
  capMesh.instanceMatrix.needsUpdate = true;
  if (bodyMesh.instanceColor) bodyMesh.instanceColor.needsUpdate = true;
  if (capMesh.instanceColor) capMesh.instanceColor.needsUpdate = true;
  const buildingsGroup = new THREE.Group();
  buildingsGroup.add(bodyMesh, capMesh);
  root.add(buildingsGroup);
  groups.buildings = buildingsGroup;

  // ---------- Landmarks ----------
  function addTorusRing(parent, radius, y, tube, color, opacity = 0.85) {
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(radius, tube, 8, 40),
      new THREE.MeshBasicMaterial({ color, transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }),
    );
    ring.rotation.x = Math.PI / 2;
    ring.position.y = y;
    parent.add(ring);
    return ring;
  }

  // “大玉米”千玺广场意象塔
  {
    const g = new THREE.Group();
    g.position.set(6.72, 0, -1.65);
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.72, 0.42, 28), new THREE.MeshStandardMaterial({ color: '#0d2434', roughness: 0.4, metalness: 0.6 }));
    base.position.y = 0.21;
    g.add(base);
    const gold = new THREE.MeshStandardMaterial({ color: '#6e4c1d', emissive: '#ffb84d', emissiveIntensity: 1.05, metalness: 0.45, roughness: 0.28, transparent: true, opacity: 0.86 });
    const segments = 10;
    for (let i = 0; i < segments; i++) {
      const t = i / (segments - 1);
      const rb = 0.5 * (1 - 0.52 * t);
      const rt = 0.5 * (1 - 0.57 * (t + 1 / segments));
      const h = 0.62 + 0.16 * t;
      const seg = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, 24, 1, true), gold);
      const y = 0.48 + i * 0.65 + h / 2;
      seg.position.y = y;
      g.add(seg);
      addTorusRing(g, rb + 0.025, 0.48 + i * 0.65, 0.022, '#ffd37f', 0.75);
    }
    const top = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.32, 20), new THREE.MeshBasicMaterial({ color: '#ffd88a', toneMapped: false }));
    top.position.y = 0.48 + segments * 0.65 + 0.13;
    g.add(top);
    const spire = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.035, 1.35, 8), new THREE.MeshBasicMaterial({ color: '#ffe2a6', toneMapped: false }));
    spire.position.y = top.position.y + 0.72;
    g.add(spire);
    const halo = glowSprite(glowTex, '#ffbe55', 2.4, 0.55);
    halo.position.y = top.position.y + 0.3;
    g.add(halo);
    root.add(g);
  }

  // 郑州东站：舒展的银蓝色站房屋面
  {
    const g = new THREE.Group();
    g.position.set(9.42, 0, -0.08);
    const base = new THREE.Mesh(new THREE.BoxGeometry(4.5, 0.72, 2.35), new THREE.MeshStandardMaterial({ color: '#0c2638', roughness: 0.4, metalness: 0.55 }));
    base.position.y = 0.36;
    g.add(base);
    const roof = new THREE.Mesh(
      new THREE.SphereGeometry(1, 36, 18, 0, Math.PI * 2, 0, Math.PI / 2),
      new THREE.MeshStandardMaterial({ color: '#21506a', emissive: '#37c7e4', emissiveIntensity: 0.55, metalness: 0.68, roughness: 0.24, transparent: true, opacity: 0.9 }),
    );
    roof.scale.set(2.38, 0.58, 1.25);
    roof.position.y = 0.72;
    g.add(roof);
    for (let i = -2; i <= 2; i++) {
      const rib = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.055, 2.1 - Math.abs(i) * 0.22), new THREE.MeshBasicMaterial({ color: '#6ff1ff', transparent: true, opacity: 0.64, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }));
      rib.position.set(i * 0.78, 1.13 - Math.abs(i) * 0.09, 0);
      rib.rotation.y = i * 0.08;
      g.add(rib);
    }
    root.add(g);
  }

  // 郑州航空港：双跑道、航站楼、塔台
  {
    const g = new THREE.Group();
    g.position.set(21.0, 0, 22.2);
    const runwayMat = new THREE.MeshStandardMaterial({ color: '#163848', emissive: '#1b6177', emissiveIntensity: 0.65, roughness: 0.45, metalness: 0.35 });
    const dashMat = new THREE.MeshBasicMaterial({ color: '#b9fbff', transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false });
    function addRunway(ox, oz, angle) {
      const rg = new THREE.Group();
      rg.position.set(ox, 0.048, oz);
      rg.rotation.y = angle;
      const strip = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.032, 8.6), runwayMat);
      rg.add(strip);
      for (let i = -6; i <= 6; i++) {
        const dash = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.012, 0.36), dashMat);
        dash.position.set(0, 0.025, i * 0.64);
        rg.add(dash);
      }
      for (const side of [-0.46, 0.46]) {
        const edge = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.02, 8.6), new THREE.MeshBasicMaterial({ color: '#3de8ff', transparent: true, opacity: 0.38, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }));
        edge.position.set(side, 0.02, 0);
        rg.add(edge);
      }
      g.add(rg);
    }
    addRunway(-0.85, 0.0, -0.16);
    addRunway(1.15, 1.45, -0.16);
    // 航站楼
    const hall = new THREE.Mesh(new THREE.BoxGeometry(3.1, 0.72, 1.45), new THREE.MeshStandardMaterial({ color: '#102d3f', roughness: 0.38, metalness: 0.55 }));
    hall.position.set(1.05, 0.36, -0.75);
    hall.rotation.y = -0.16;
    g.add(hall);
    const roof = new THREE.Mesh(new THREE.SphereGeometry(1, 30, 14, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshStandardMaterial({ color: '#1c4b5e', emissive: '#3ed7ec', emissiveIntensity: 0.42, metalness: 0.62, roughness: 0.3, transparent: true, opacity: 0.88 }));
    roof.scale.set(1.72, 0.56, 0.95);
    roof.position.set(1.05, 0.72, -0.75);
    roof.rotation.y = -0.16;
    g.add(roof);
    // 塔台
    const towerBase = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.17, 2.3, 12), new THREE.MeshStandardMaterial({ color: '#35586c', emissive: '#2ea9be', emissiveIntensity: 0.4, metalness: 0.5, roughness: 0.3 }));
    towerBase.position.set(-2.55, 1.15, 1.65);
    g.add(towerBase);
    const towerTop = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.22, 0.3, 16), new THREE.MeshBasicMaterial({ color: '#7af2ff', transparent: true, opacity: 0.8, toneMapped: false }));
    towerTop.position.set(-2.55, 2.36, 1.65);
    g.add(towerTop);
    const tGlow = glowSprite(glowTex, '#52f0ff', 1.5, 0.56);
    tGlow.position.set(-2.55, 2.45, 1.65);
    g.add(tGlow);
    root.add(g);
  }

  // ---------- Heatmap ----------
  const heatCells = DEMAND_GRID.cells;
  const maxDemand = Math.max(...heatCells.map((c) => c.demand));
  const heatGeo = new THREE.BoxGeometry(DEMAND_GRID.step * 0.9, 1, DEMAND_GRID.step * 0.9);
  const heatMat = new THREE.MeshBasicMaterial({
    color: '#ffffff', transparent: true, opacity: 0.38, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false,
  });
  const heatMesh = new THREE.InstancedMesh(heatGeo, heatMat, heatCells.length);
  const cCold = new THREE.Color('#0a4d79');
  const cMid = new THREE.Color('#15b8ad');
  const cHot = new THREE.Color('#ffc65c');
  heatCells.forEach((c, i) => {
    const t = Math.min(1, Math.pow(c.demand / maxDemand, 0.62));
    const h = 0.035 + t * 1.12;
    dummy.position.set(c.x, h / 2 + 0.025, c.z);
    dummy.rotation.set(0, 0, 0);
    dummy.scale.set(1, h, 1);
    dummy.updateMatrix();
    heatMesh.setMatrixAt(i, dummy.matrix);
    const col = t < 0.52 ? cCold.clone().lerp(cMid, t / 0.52) : cMid.clone().lerp(cHot, (t - 0.52) / 0.48);
    heatMesh.setColorAt(i, col);
  });
  heatMesh.instanceMatrix.needsUpdate = true;
  if (heatMesh.instanceColor) heatMesh.instanceColor.needsUpdate = true;
  const heatGroup = new THREE.Group();
  heatGroup.add(heatMesh);
  // 区域底层柔光
  for (const d of DISTRICTS) {
    const col = ACCENT[d.id];
    const glow = new THREE.Mesh(new THREE.PlaneGeometry(d.sigma * 8.2, d.sigma * 8.2), new THREE.MeshBasicMaterial({
      map: glowTex, color: col, transparent: true, opacity: 0.075, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false,
    }));
    glow.rotation.x = -Math.PI / 2;
    glow.position.set(d.x, 0.018, d.z);
    heatGroup.add(glow);
  }
  root.add(heatGroup);
  groups.heat = heatGroup;

  // ---------- Roads & low-altitude corridor ----------
  const transit = [];
  function tubeFromPoints(points, color, radius = 0.035, opacity = 0.3, yLift = 0.04) {
    const pts = points.map(([x, z]) => new THREE.Vector3(x, yLift, z));
    const curve = new THREE.CatmullRomCurve3(pts, false, 'catmullrom', 0.35);
    const geo = new THREE.TubeGeometry(curve, 70, radius, 5, false);
    const mat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false });
    const mesh = new THREE.Mesh(geo, mat);
    root.add(mesh);
    return { curve, mesh };
  }
  // 城市数据脉络（抽象示意）
  {
    const a = tubeFromPoints([[-1.8, 0.6], [0.6, 2.4], [6.4, 3.5], [10.4, 4.6], [10.6, 7.0], [9.0, 8.0]], '#2da9ba', 0.032, 0.3);
    const b = tubeFromPoints([[6.2, -7.6], [6.8, -5.0], [7.2, -2.0], [9.2, 0.3], [10.6, -1.8], [12.4, -5.0]], '#2aa8d0', 0.03, 0.28);
    const c = tubeFromPoints([[-1.8, 0.6], [-3.0, -2.6], [1.8, -4.0], [6.2, -7.6]], '#4c88c8', 0.028, 0.22);
    transit.push({ curve: a.curve, dots: 7, speed: 0.025, color: '#9cf8ff' }, { curve: b.curve, dots: 8, speed: 0.032, color: '#a9fff1' }, { curve: c.curve, dots: 5, speed: 0.022, color: '#bfe0ff' });
  }
  // 郑东—航空港低空物流走廊（为视觉表达与场景叙事构造的示意线，不是实际航路）
  const corridorPts = [
    new THREE.Vector3(9.4, 1.45, 0.0), new THREE.Vector3(11.8, 2.4, 4.2), new THREE.Vector3(14.4, 3.6, 8.8),
    new THREE.Vector3(16.8, 4.1, 13.8), new THREE.Vector3(19.0, 3.0, 18.2), new THREE.Vector3(20.6, 1.35, 21.4),
  ];
  const corridor = new THREE.CatmullRomCurve3(corridorPts, false, 'catmullrom', 0.35);
  const corridorMesh = new THREE.Mesh(
    new THREE.TubeGeometry(corridor, 120, 0.052, 6, false),
    new THREE.MeshBasicMaterial({ color: '#38f0d0', transparent: true, opacity: 0.56, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }),
  );
  root.add(corridorMesh);
  const corridorMesh2 = new THREE.Mesh(
    new THREE.TubeGeometry(corridor, 120, 0.12, 6, false),
    new THREE.MeshBasicMaterial({ color: '#1fd5c0', transparent: true, opacity: 0.085, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }),
  );
  root.add(corridorMesh2);
  transit.push({ curve: corridor, dots: 15, speed: 0.042, color: '#ccfff7', size: 0.11 });
  const movingDots = [];
  for (const tr of transit) {
    for (let i = 0; i < tr.dots; i++) {
      const dot = new THREE.Mesh(new THREE.SphereGeometry(tr.size ?? 0.075, 8, 8), new THREE.MeshBasicMaterial({ color: tr.color, transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }));
      dot.userData = { curve: tr.curve, offset: i / tr.dots, speed: tr.speed };
      root.add(dot);
      movingDots.push(dot);
    }
  }

  // ---------- Ambient particles ----------
  {
    const rng = seededRandom(20261220);
    const count = 260;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = -22 + rng() * 58;
      pos[i * 3 + 1] = 1.2 + rng() * 24;
      pos[i * 3 + 2] = -25 + rng() * 62;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const mat = new THREE.PointsMaterial({ color: '#6deede', size: 0.11, transparent: true, opacity: 0.34, blending: THREE.AdditiveBlending, depthWrite: false, sizeAttenuation: true, toneMapped: false });
    root.add(new THREE.Points(geo, mat));
  }

  groups.root = root;
  groups.transit = transit;
  return { groups, movingDots, heatMat, buildingsGroup, groundShape };
}

function addLabel(container, className, html) {
  const el = document.createElement('div');
  el.className = className;
  el.innerHTML = html;
  container.appendChild(el);
  return el;
}

const CityScene = forwardRef(function CityScene({ plan, show, selectedId, onHoverStation, onSelectStation }, ref) {
  const containerRef = useRef(null);
  const ctxRef = useRef(null);
  const planRef = useRef(plan);
  const showRef = useRef(show);
  const [tooltip, setTooltip] = useState(null);
  const hoverIdRef = useRef(null);

  useEffect(() => {
    planRef.current = plan;
    showRef.current = show;
  }, [plan, show]);

  useImperativeHandle(ref, () => ({
    resetView() {
      const ctx = ctxRef.current;
      if (!ctx) return;
      ctx.flyTo(new THREE.Vector3(2.6, 45.5, 55.5), new THREE.Vector3(5.2, 0, 6.6), 1.15);
      ctx.controls.autoRotate = true;
    },
    focusOn(x, z, dist = 27) {
      const ctx = ctxRef.current;
      if (!ctx) return;
      const dir = new THREE.Vector3(-0.12, 0.82, 0.62).normalize();
      const target = new THREE.Vector3(x, 0.4, z);
      ctx.flyTo(target.clone().addScaledVector(dir, dist), target, 1.05);
    },
    capture() {
      const ctx = ctxRef.current;
      if (!ctx) return null;
      ctx.controls.update();
      ctx.renderer.render(ctx.scene, ctx.camera);
      return ctx.renderer.domElement.toDataURL('image/png');
    },
  }));

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    let width = container.clientWidth || 900;
    let height = container.clientHeight || 700;
    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#050b12');
    scene.fog = new THREE.FogExp2(0x050b12, 0.0042);
    const camera = new THREE.PerspectiveCamera(35, width / height, 0.1, 320);
    camera.position.set(2.6, 45.5, 55.5);
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.cursor = 'grab';
    container.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(5.2, 0, 6.6);
    controls.enableDamping = true;
    controls.dampingFactor = 0.065;
    controls.minDistance = 20;
    controls.maxDistance = 105;
    controls.minPolarAngle = 0.32;
    controls.maxPolarAngle = Math.PI * 0.465;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 0.26;
    controls.enablePan = true;
    controls.screenSpacePanning = false;
    controls.update();

    scene.add(new THREE.HemisphereLight('#8fd8ff', '#07131d', 1.5));
    const dir = new THREE.DirectionalLight('#bceaff', 2.1);
    dir.position.set(-18, 42, 22);
    scene.add(dir);
    const warm = new THREE.PointLight('#ffc36b', 95, 32, 2);
    warm.position.set(6.5, 8, -1.5);
    scene.add(warm);
    const teal = new THREE.PointLight('#42f0dc', 75, 42, 2);
    teal.position.set(17, 8, 15);
    scene.add(teal);

    const glowTex = makeGlowTexture();
    const { groups, movingDots, heatMat, buildingsGroup } = buildCity(scene, glowTex);

    const dynGroup = new THREE.Group();
    const covGroup = new THREE.Group();
    const candGroup = new THREE.Group();
    const hitGroup = new THREE.Group();
    const pulseGroup = new THREE.Group();
    scene.add(covGroup, candGroup, dynGroup, hitGroup, pulseGroup);

    // 投影到屏幕的 DOM 标签
    const labelLayer = document.createElement('div');
    labelLayer.className = 'scene-label-layer';
    container.appendChild(labelLayer);
    const labels = [];

    // 功能区标签
    const districtLabelPos = {
      erqi: [0, 2.8], cbd: [0, 8.2], beilonghu: [0, 4.8], eaststation: [-1.5, 2.1],
      longzihu: [0, 3.6], jingkai: [0, 2.4], binhe: [0, 4.0], airport: [0, 4.3],
    };
    for (const d of DISTRICTS) {
      const off = districtLabelPos[d.id] ?? [0, 3.2];
      const el = addLabel(labelLayer, `district-label district-${d.id}`, `<span class="district-cn">${d.name}</span><span class="district-en">${d.en}</span>`);
      labels.push({ el, position: new THREE.Vector3(d.x + off[0], off[1], d.z), layer: 'district' });
    }

    const homeTarget = new THREE.Vector3(5.2, 0, 6.6);
    const clock = new THREE.Clock();
    let raf = 0;
    let disposed = false;

    const ctx = {
      scene, camera, renderer, controls, groups, heatMat, buildingsGroup,
      labels, labelLayer, dynGroup, covGroup, candGroup, hitGroup, pulseGroup,
      movingDots, glowTex, hitMeshes: [], pulseRings: [], markers: [], coverageMaterials: [],
      cameraTween: null, pointerDown: null, selectedId,
    };
    ctx.flyTo = (toPos, toTarget, duration = 1.0) => {
      controls.autoRotate = false;
      ctx.cameraTween = {
        fromPos: camera.position.clone(), toPos: toPos.clone(),
        fromTarget: controls.target.clone(), toTarget: toTarget.clone(),
        start: clock.elapsedTime, duration,
      };
    };
    ctxRef.current = ctx;

    // ---------- Dynamic station rendering ----------
    const stationMeta = {
      easthub: { baseY: 1.25 }, qianxi: { baseY: 0.28 }, airporthub: { baseY: 0.15 },
    };

    function clearGroup(g) {
      while (g.children.length) {
        const c = g.children.pop();
        c.traverse?.((o) => {
          if (o.geometry) o.geometry.dispose?.();
          if (o.material) {
            if (Array.isArray(o.material)) o.material.forEach((m) => m.dispose?.());
            else o.material.dispose?.();
          }
        });
      }
    }

    function rebuild(planData, selectedStationId) {
      for (const g of [dynGroup, covGroup, candGroup, hitGroup, pulseGroup]) clearGroup(g);
      for (const l of labels) if (l.layer === 'station') { l.el.remove(); }
      for (let i = labels.length - 1; i >= 0; i--) if (labels[i].layer === 'station') labels.splice(i, 1);
      ctx.hitMeshes = [];
      ctx.pulseRings = [];
      ctx.markers = [];
      ctx.coverageMaterials = [];
      const rebuildTime = clock.elapsedTime;

      if (!planData) return;
      const selectedIds = new Set(planData.selectedIds ?? []);
      const stations = planData.stations ?? [];

      // 覆盖半透明渐变盘 + 扩散脉冲
      for (const s of stations) {
        const mat = new THREE.ShaderMaterial({
          transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
          uniforms: { uColor: { value: new THREE.Color('#38f2d3') }, uTime: { value: 0 }, uFade: { value: 0 } },
          vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
          fragmentShader: `
            varying vec2 vUv; uniform vec3 uColor; uniform float uTime; uniform float uFade;
            void main(){
              float d = clamp(distance(vUv, vec2(0.5))*2.0, 0.0, 1.0);
              float fill = 0.062*pow(1.0-d, 1.5);
              float ring = smoothstep(0.845, 0.955, d)*(1.0-smoothstep(0.962, 0.997, d));
              float innerGlow = 0.024*smoothstep(0.55,0.95,d)*(1.0-smoothstep(0.95,1.0,d));
              float scan = 0.5 + 0.5*sin(uTime*1.2 + d*9.0);
              float pulse = 0.86 + 0.14*scan;
              float alpha = (fill + ring*0.64 + innerGlow) * uFade * pulse;
              if(d >= 0.999) discard;
              gl_FragColor = vec4(uColor, alpha);
            }`,
        });
        mat.userData = { fadeStart: rebuildTime };
        ctx.coverageMaterials.push(mat);
        const disc = new THREE.Mesh(new THREE.CircleGeometry(1, 72), mat);
        disc.rotation.x = -Math.PI / 2;
        disc.scale.set(s.radius, s.radius, 1);
        disc.position.set(s.x, 0.085, s.z);
        covGroup.add(disc);

        const pulseMat = new THREE.MeshBasicMaterial({ color: '#74ffe6', transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, toneMapped: false });
        const pulse = new THREE.Mesh(new THREE.RingGeometry(0.955, 1, 80), pulseMat);
        pulse.rotation.x = -Math.PI / 2;
        pulse.position.set(s.x, 0.094, s.z);
        pulse.userData = { radius: s.radius, phase: (s.x * 0.13 + s.z * 0.07) % 1, fadeStart: rebuildTime };
        pulseGroup.add(pulse);
        ctx.pulseRings.push(pulse);
      }

      // 候选站点
      for (const c of CANDIDATES) {
        const isSelected = selectedIds.has(c.id);
        const isHovered = hoverIdRef.current === c.id;
        if (!isSelected) {
          const meta = stationMeta[c.id] ?? {};
          const g = new THREE.Group();
          g.position.set(c.x, meta.baseY ?? 0, c.z);
          const octa = new THREE.Mesh(new THREE.OctahedronGeometry(isHovered ? 0.27 : 0.2, 0), new THREE.MeshBasicMaterial({ color: isHovered ? '#e9fffb' : '#89bcc8', transparent: true, opacity: isHovered ? 0.98 : 0.62, toneMapped: false }));
          octa.position.y = 0.68;
          octa.userData.spin = 0.4 + (hashString(c.id) % 10) * 0.015;
          g.add(octa);
          const ring = new THREE.Mesh(new THREE.RingGeometry(0.13, 0.19, 24), new THREE.MeshBasicMaterial({ color: '#84cdd8', transparent: true, opacity: 0.42, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false }));
          ring.rotation.x = -Math.PI / 2;
          ring.position.y = 0.09;
          g.add(ring);
          candGroup.add(g);
          ctx.markers.push({ type: 'candidate', id: c.id, octa });
        }
      }

      // 推荐站点光柱
      for (let i = 0; i < stations.length; i++) {
        const s = stations[i];
        const meta = stationMeta[s.id] ?? {};
        const baseY = meta.baseY ?? 0;
        const g = new THREE.Group();
        g.position.set(s.x, baseY, s.z);
        g.userData.spawn = rebuildTime;
        const isSel = selectedStationId === s.id;

        const baseDisc = new THREE.Mesh(new THREE.CircleGeometry(0.62, 36), new THREE.MeshBasicMaterial({ color: '#2bf5d4', transparent: true, opacity: 0.16, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, toneMapped: false }));
        baseDisc.rotation.x = -Math.PI / 2; baseDisc.position.y = 0.11; g.add(baseDisc);

        const ring1 = new THREE.Mesh(new THREE.RingGeometry(0.33, 0.42, 36), new THREE.MeshBasicMaterial({ color: '#9bfff0', transparent: true, opacity: 0.92, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false }));
        ring1.rotation.x = -Math.PI / 2; ring1.position.y = 0.13; g.add(ring1);
        const ring2 = new THREE.Mesh(new THREE.RingGeometry(0.56, 0.59, 36, 1, 0, Math.PI * 1.45), new THREE.MeshBasicMaterial({ color: '#43e8d1', transparent: true, opacity: 0.6, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false }));
        ring2.rotation.x = -Math.PI / 2; ring2.position.y = 0.135; g.add(ring2);

        const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.12, 2.95, 10, 1, true), new THREE.MeshBasicMaterial({ color: '#41f5d9', transparent: true, opacity: 0.3, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, toneMapped: false }));
        beam.position.y = 1.62; g.add(beam);
        const core = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.032, 3.2, 6, 1, true), new THREE.MeshBasicMaterial({ color: '#d1fff8', transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }));
        core.position.y = 1.72; g.add(core);

        const diamondMat = new THREE.MeshBasicMaterial({ color: '#b9fff5', toneMapped: false });
        const diamond = new THREE.Mesh(new THREE.OctahedronGeometry(isSel ? 0.36 : 0.29, 0), diamondMat);
        diamond.position.y = 3.25; g.add(diamond);
        const cage = new THREE.Mesh(new THREE.OctahedronGeometry(isSel ? 0.52 : 0.43, 0), new THREE.MeshBasicMaterial({ color: '#36f2d3', wireframe: true, transparent: true, opacity: isSel ? 0.85 : 0.52, toneMapped: false }));
        cage.position.y = 3.25; g.add(cage);
        const halo = glowSprite(glowTex, '#35f5d9', isSel ? 2.6 : 2.1, 0.72);
        halo.position.y = 3.25; g.add(halo);
        if (isSel) {
          const selRing = new THREE.Mesh(new THREE.RingGeometry(0.7, 0.76, 40), new THREE.MeshBasicMaterial({ color: '#fff2b0', transparent: true, opacity: 0.8, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false }));
          selRing.rotation.x = -Math.PI / 2; selRing.position.y = 0.14; g.add(selRing);
        }
        dynGroup.add(g);
        ctx.markers.push({ type: 'station', id: s.id, group: g, diamond, cage, halo, beam, ring2, station: s });

        // DOM 标签
        const el = addLabel(labelLayer, `station-label${isSel ? ' is-selected' : ''}`, `<span class="st-idx">${String(i + 1).padStart(2, '0')}</span><span class="st-name">${s.name}</span><span class="st-meta">${Math.round(s.served)} 单/日 · ${s.cost} 万</span>`);
        labels.push({ el, position: new THREE.Vector3(s.x, baseY + 3.95, s.z), layer: 'station', id: s.id });
      }

      // 不可见但可命中的大球，便于鼠标交互
      const hitGeo = new THREE.SphereGeometry(0.72, 10, 8);
      const hitMat = new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false });
      for (const c of CANDIDATES) {
        const meta = stationMeta[c.id] ?? {};
        const hit = new THREE.Mesh(hitGeo, hitMat);
        hit.position.set(c.x, (meta.baseY ?? 0) + 0.95, c.z);
        hit.userData.id = c.id;
        hitGroup.add(hit);
        ctx.hitMeshes.push(hit);
      }
      applyVisibility();
    }

    function applyVisibility() {
      const s = showRef.current ?? {};
      covGroup.visible = s.coverage !== false;
      pulseGroup.visible = s.coverage !== false;
      candGroup.visible = s.candidates !== false;
      groups.heat.visible = s.heat !== false;
      buildingsGroup.visible = s.buildings !== false;
      labelLayer.classList.toggle('hide-district', s.labels === false);
      labelLayer.classList.toggle('hide-station', s.labels === false);
      for (const l of labels) if (l.layer === 'station') l.el.style.display = s.labels === false ? 'none' : '';
      for (const l of labels) if (l.layer === 'district') l.el.style.display = s.labels === false ? 'none' : '';
    }
    ctx.applyVisibility = applyVisibility;
    ctx.rebuild = rebuild;

    // ---------- Pointer interaction ----------
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    function pick(ev) {
      const rect = renderer.domElement.getBoundingClientRect();
      const px = ((ev.clientX - rect.left) / rect.width) * 2 - 1;
      const py = -((ev.clientY - rect.top) / rect.height) * 2 + 1;
      pointer.set(px, py);
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(ctx.hitMeshes, false);
      return hits.length ? hits[0].object.userData.id : null;
    }
    function onPointerMove(ev) {
      const id = pick(ev);
      if (id !== hoverIdRef.current) {
        hoverIdRef.current = id;
        const rect = container.getBoundingClientRect();
        if (id) {
          const c = CANDIDATES_BY_ID[id];
          const isSelected = planRef.current?.selectedIds?.includes(id);
          setTooltip({ id, x: ev.clientX - rect.left, y: ev.clientY - rect.top, isSelected });
        } else setTooltip(null);
        onHoverStation?.(id);
        if (ctxRef.current) ctxRef.current.rebuild(planRef.current, ctxRef.current.selectedId);
      } else if (id) {
        const rect = container.getBoundingClientRect();
        setTooltip((t) => (t ? { ...t, x: ev.clientX - rect.left, y: ev.clientY - rect.top } : t));
      }
      renderer.domElement.style.cursor = id ? 'pointer' : (ctx._dragging ? 'grabbing' : 'grab');
    }
    function onPointerLeave() {
      hoverIdRef.current = null;
      setTooltip(null);
      onHoverStation?.(null);
      if (ctxRef.current) ctxRef.current.rebuild(planRef.current, ctxRef.current.selectedId);
    }
    function onPointerDown() {
      ctx._dragging = true;
      renderer.domElement.style.cursor = 'grabbing';
      controls.autoRotate = false;
    }
    function onPointerUp() {
      ctx._dragging = false;
      renderer.domElement.style.cursor = hoverIdRef.current ? 'pointer' : 'grab';
    }
    let downPoint = null;
    function onDownSave(ev) { downPoint = { x: ev.clientX, y: ev.clientY }; onPointerDown(ev); }
    function onClick(ev) {
      if (downPoint && Math.hypot(ev.clientX - downPoint.x, ev.clientY - downPoint.y) > 5) return;
      const id = pick(ev);
      if (id) onSelectStation?.(id);
    }
    renderer.domElement.addEventListener('pointermove', onPointerMove);
    renderer.domElement.addEventListener('pointerleave', onPointerLeave);
    renderer.domElement.addEventListener('pointerdown', onDownSave);
    window.addEventListener('pointerup', onPointerUp);
    renderer.domElement.addEventListener('click', onClick);
    const onControlStart = () => { controls.autoRotate = false; };
    controls.addEventListener('start', onControlStart);

    // ---------- Resize ----------
    const ro = new ResizeObserver(() => {
      const w = container.clientWidth || 900;
      const h = container.clientHeight || 700;
      if (w === width && h === height) return;
      width = w; height = h;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    ro.observe(container);

    // ---------- Animation loop ----------
    const v = new THREE.Vector3();
    let frameCount = 0;
    function tick() {
      if (disposed) return;
      raf = requestAnimationFrame(tick);
      const t = clock.getElapsedTime();
      const dt = Math.min(clock.getDelta(), 0.05);
      frameCount++;

      if (ctx.cameraTween) {
        const tw = ctx.cameraTween;
        const p = Math.min(1, (t - tw.start) / tw.duration);
        const e = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
        camera.position.lerpVectors(tw.fromPos, tw.toPos, e);
        controls.target.lerpVectors(tw.fromTarget, tw.toTarget, e);
        if (p >= 1) ctx.cameraTween = null;
      }
      controls.update();

      // 热力呼吸
      heatMat.opacity = 0.365 + Math.sin(t * 1.35) * 0.035;
      // 站点动画
      for (const m of ctx.markers) {
        if (m.type === 'station') {
          const age = t - m.group.userData.spawn;
          const grow = Math.min(1, age / 0.55);
          const eased = 1 - Math.pow(1 - grow, 3);
          m.group.scale.setScalar(0.55 + 0.45 * eased + Math.sin(t * 1.8 + m.station.x) * 0.012);
          m.diamond.rotation.y = t * 0.75 + m.station.x;
          m.diamond.rotation.x = Math.sin(t * 0.6 + m.station.z) * 0.15;
          m.diamond.position.y = 3.25 + Math.sin(t * 1.5 + m.station.x * 0.6) * 0.085;
          m.cage.rotation.y = -t * 0.5 + m.station.z;
          m.cage.position.y = m.diamond.position.y;
          m.halo.position.y = m.diamond.position.y;
          m.halo.material.opacity = 0.55 + 0.16 * Math.sin(t * 2.1 + m.station.x);
          m.ring2.rotation.z = t * 0.65;
          m.beam.material.opacity = 0.25 + 0.08 * Math.sin(t * 2.4 + m.station.z);
        } else if (m.type === 'candidate') {
          m.octa.rotation.y = t * 0.55 + (hashString(m.id) % 10) * 0.2;
          m.octa.position.y = 0.68 + Math.sin(t * 1.5 + (hashString(m.id) % 7)) * 0.035;
        }
      }
      // 覆盖脉冲
      for (const p of ctx.pulseRings) {
        const age = t - p.userData.fadeStart;
        const fadeIn = Math.min(1, age / 0.8);
        const lt = ((t * 0.19 + p.userData.phase) % 1);
        const scale = p.userData.radius * (0.16 + 0.86 * lt);
        p.scale.set(scale, scale, 1);
        p.material.opacity = (1 - lt) * 0.25 * fadeIn;
      }
      for (const m of ctx.coverageMaterials) {
        m.uniforms.uTime.value = t;
        m.uniforms.uFade.value = Math.min(1, (t - m.userData.fadeStart) / 0.75);
      }
      // 数据流粒子
      for (const dot of movingDots) {
        const { curve, offset, speed } = dot.userData;
        const u = (offset + t * speed) % 1;
        const pos = curve.getPointAt(u);
        dot.position.copy(pos);
        const s = 0.8 + 0.25 * Math.sin(t * 3 + offset * 20);
        dot.scale.setScalar(s);
      }
      // 轻微视差呼吸（不改变控制器目标）
      if (!ctx.cameraTween && controls.autoRotate) {
        // OrbitControls 自己处理自动旋转
      }

      // 标签投影 + 轻量 2D 避让：推荐站点多时优先保证站点名可读，必要时让功能区标签让位。
      const cw = width, ch = height;
      if (showRef.current?.labels !== false) {
        const projectedStations = [];
        const projectedDistricts = [];
        for (const l of labels) {
          v.copy(l.position).project(camera);
          const visible = v.z > -1 && v.z < 1 && Math.abs(v.x) < 1.15 && Math.abs(v.y) < 1.15;
          l._visible = visible;
          l._x = (v.x * 0.5 + 0.5) * cw;
          l._y = (-v.y * 0.5 + 0.5) * ch;
          if (!visible) { l.el.style.opacity = '0'; continue; }
          if (l.layer === 'station') projectedStations.push(l);
          else projectedDistricts.push(l);
        }
        projectedStations.sort((a, b) => a._y - b._y);
        const placed = [];
        const offsets = [[0, 0], [0, -34], [-92, -12], [92, -12], [0, -68], [-112, -42], [112, -42], [0, 26], [-105, 22], [105, 22], [0, 54], [-120, -72], [120, -72]];
        for (const l of projectedStations) {
          const w = l.el.offsetWidth || 150, h = l.el.offsetHeight || 24;
          let chosen = offsets[0];
          for (const off of offsets) {
            const rect = { l: l._x + off[0] - w / 2, r: l._x + off[0] + w / 2, t: l._y + off[1] - h, b: l._y + off[1] + 1 };
            if (rect.l < 4 || rect.r > cw - 4 || rect.t < 4 || rect.b > ch - 4) continue;
            const hit = placed.some((p) => rect.l < p.r + 5 && rect.r > p.l - 5 && rect.t < p.b + 4 && rect.b > p.t - 4);
            if (!hit) { chosen = off; placed.push(rect); break; }
          }
          l.el.style.transform = `translate3d(${(l._x + chosen[0]).toFixed(1)}px, ${(l._y + chosen[1]).toFixed(1)}px, 0)`;
          l.el.style.opacity = '1';
        }
        const placedDistricts = [...placed];
        for (const l of projectedDistricts) {
          const w = l.el.offsetWidth || 110, h = l.el.offsetHeight || 26;
          const rect = { l: l._x - w / 2, r: l._x + w / 2, t: l._y - h / 2, b: l._y + h / 2 };
          const hit = placedDistricts.some((p) => rect.l < p.r + 3 && rect.r > p.l - 3 && rect.t < p.b + 3 && rect.b > p.t - 3);
          l.el.style.transform = `translate3d(${l._x.toFixed(1)}px, ${l._y.toFixed(1)}px, 0)`;
          l.el.style.opacity = hit ? '0' : '0.86';
          if (!hit) placedDistricts.push(rect);
        }
      }

      renderer.render(scene, camera);
    }
    tick();

    // cleanup
    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('pointerleave', onPointerLeave);
      renderer.domElement.removeEventListener('pointerdown', onDownSave);
      window.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener('click', onClick);
      controls.removeEventListener('start', onControlStart);
      controls.dispose();
      labelLayer.remove();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) container.removeChild(renderer.domElement);
      ctxRef.current = null;
    };
  }, []);

  // plan / selectedId 变化时重建动态图层
  useEffect(() => {
    const ctx = ctxRef.current;
    if (!ctx) return;
    ctx.selectedId = selectedId;
    ctx.rebuild(planRef.current, selectedId);
  }, [plan, selectedId]);

  useEffect(() => {
    const ctx = ctxRef.current;
    if (ctx) ctx.applyVisibility();
  }, [show]);

  const tipCandidate = tooltip ? CANDIDATES_BY_ID[tooltip.id] : null;
  const tipDistrict = tipCandidate ? DISTRICTS_BY_ID[tipCandidate.districtId] : null;

  return (
    <div className="city-scene" ref={containerRef}>
      {tooltip && tipCandidate && (
        <div className="map-tooltip" style={{ left: tooltip.x + 16, top: tooltip.y - 14 }}>
          <div className="tooltip-top">
            <span className={`tooltip-dot${tooltip.isSelected ? ' on' : ''}`} />
            <span className="tooltip-name">{tipCandidate.name}</span>
            <span className={`tooltip-tag${tooltip.isSelected ? ' on' : ''}`}>{tooltip.isSelected ? '推荐站点' : '候选站点'}</span>
          </div>
          <div className="tooltip-sub">{tipDistrict?.name} · {tipCandidate.land}</div>
          <div className="tooltip-grid">
            <span>单站投资 <b>{tipCandidate.cost} 万</b></span>
            <span>服务半径 <b>{tipCandidate.radius} km</b></span>
            <span>设计产能 <b>{tipCandidate.capacity} 单/日</b></span>
            <span>模拟需求 <b>{Math.round(tipCandidate.standaloneCoverage ?? 0)}</b></span>
          </div>
        </div>
      )}
    </div>
  );
});

export default CityScene;
