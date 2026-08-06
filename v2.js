import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { createClosedSeedGeometry } from "./seed-geometry.mjs";

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
const growthConnection = {
  id: "about-artists-growth",
  desktop: {
    sproutExit: { scale: .88, x: -.35, y: -1.72, rotation: -.16 },
    branchEntry: { scale: .98, x: 2.55, y: 3.05, rotation: .08 },
  },
  mobile: {
    sproutExit: { scale: .82, x: -.15, y: -1.72, rotation: -.14 },
    branchEntry: { scale: .94, x: .9, y: 3.18, rotation: .08 },
  },
};

function initInterface() {
  const header = document.querySelector("[data-header]");
  const toggle = document.querySelector("[data-menu-toggle]");
  const menu = document.querySelector("[data-mobile-menu]");
  const setMenu = (open) => {
    header?.classList.toggle("menu-active", open);
    toggle?.setAttribute("aria-expanded", String(open));
    toggle?.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    menu?.setAttribute("aria-hidden", String(!open));
  };
  toggle?.addEventListener("click", () => setMenu(toggle.getAttribute("aria-expanded") !== "true"));
  menu?.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (event) => { if (event.key === "Escape") setMenu(false); });

  const reveals = [...document.querySelectorAll(".reveal")];
  if (reduceMotion.matches || !("IntersectionObserver" in window)) {
    reveals.forEach((item) => item.classList.add("is-visible"));
  } else {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    }, { threshold: .14, rootMargin: "0px 0px -8% 0px" });
    reveals.forEach((item) => observer.observe(item));
  }

  document.querySelectorAll(".work-card").forEach((card) => {
    const video = card.querySelector("video");
    const button = card.querySelector("button");
    if (!video || !button) return;
    button.addEventListener("click", () => {
      document.querySelectorAll(".work-card video").forEach((other) => { if (other !== video) other.pause(); });
      if (video.paused) {
        video.play().then(() => { button.textContent = "PAUSE"; }).catch(() => {});
      } else {
        video.pause();
        button.textContent = "PLAY";
      }
    });
    video.addEventListener("ended", () => { button.textContent = "PLAY"; });
  });

  const form = document.querySelector("[data-contact-form]");
  form?.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const subject = encodeURIComponent("GreenTomato project inquiry");
    const body = encodeURIComponent(`Name: ${data.get("name")}\nEmail: ${data.get("email")}\nProject / budget: ${data.get("budget")}\n\n${data.get("message")}`);
    const status = form.querySelector(".form-status");
    if (status) status.textContent = "Opening your email app...";
    window.location.href = `mailto:babysharkdoludodo@gmail.com?subject=${subject}&body=${body}`;
  });
}

function createLeafGeometry(length = 2.4, width = 1.05, segments = 24) {
  const vertices = [];
  const normals = [];
  const indices = [];
  for (let y = 0; y <= segments; y += 1) {
    const v = y / segments;
    const span = Math.pow(Math.sin(Math.PI * v), .72);
    for (let x = 0; x <= segments; x += 1) {
      const u = x / segments * 2 - 1;
      const px = u * span * width;
      const py = (v - .04) * length;
      const ridge = (1 - Math.abs(u)) * .22;
      const curl = Math.sin(v * Math.PI) * .18 + Math.pow(v, 2) * .16;
      const pz = ridge + curl - u * u * .13;
      vertices.push(px, py, pz);
      normals.push(-u * .18, -.1, 1);
    }
  }
  const row = segments + 1;
  for (let y = 0; y < segments; y += 1) {
    for (let x = 0; x < segments; x += 1) {
      const a = y * row + x;
      const b = a + 1;
      const c = a + row;
      const d = c + 1;
      indices.push(a, c, b, b, c, d);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(vertices, 3));
  geometry.setAttribute("normal", new THREE.Float32BufferAttribute(normals, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

function makeStem(points, radius, material) {
  const curve = new THREE.CatmullRomCurve3(points.map((point) => new THREE.Vector3(...point)));
  return new THREE.Mesh(new THREE.TubeGeometry(curve, 96, radius, 14, false), material);
}

function orientLeaf(leaf, position, rotation, scale = 1) {
  leaf.position.set(...position);
  leaf.rotation.set(...rotation);
  leaf.scale.setScalar(scale);
  return leaf;
}

function createWorld(materials) {
  const { chrome, softChrome, darkChrome, crystal, seedSilver } = materials;
  const world = new THREE.Group();

  const stem = makeStem([[-.2,-4.6,0],[-.5,-2.8,.1],[.35,-1.1,0],[-.15,.8,.25],[.5,2.9,0],[.2,5.2,.1]], .115, chrome);
  world.add(stem);
  world.add(orientLeaf(new THREE.Mesh(createLeafGeometry(2.3,.8), softChrome),[-.25,-2.7,.05],[.2,.4,-1.28],.82));
  world.add(orientLeaf(new THREE.Mesh(createLeafGeometry(2.6,.95), softChrome),[.2,-.9,.1],[-.25,-.4,1.12],.82));
  world.add(orientLeaf(new THREE.Mesh(createLeafGeometry(2.1,.75), chrome),[-.05,1.1,.1],[.35,.1,-1.25],.75));
  world.add(orientLeaf(new THREE.Mesh(createLeafGeometry(2.35,.82), chrome),[.45,3.0,.05],[-.2,-.3,1.05],.72));
  world.add(orientLeaf(new THREE.Mesh(createLeafGeometry(1.85,.7), darkChrome),[.2,4.5,.1],[.1,.15,-.55],.64));

  const flower = new THREE.Group();
  const petalGeometry = createLeafGeometry(2.45, .82, 28);
  for (let index = 0; index < 15; index += 1) {
    const petal = new THREE.Mesh(petalGeometry, index % 3 === 0 ? softChrome : chrome);
    const angle = index / 15 * Math.PI * 2;
    const ring = index % 2 ? .42 : .18;
    petal.position.set(Math.cos(angle) * ring, Math.sin(angle) * ring, 0);
    petal.rotation.set(1.1 + (index % 3) * .16, .18 * Math.sin(angle), angle - Math.PI / 2);
    petal.scale.setScalar(index % 2 ? .95 : .74);
    flower.add(petal);
  }
  const core = new THREE.Mesh(new THREE.IcosahedronGeometry(.72, 3), darkChrome);
  core.scale.z = .55;
  flower.add(core);
  flower.position.set(.25, 4.6, 0);
  world.add(flower);

  const crystalBranch = new THREE.Group();
  crystalBranch.add(makeStem([[0,-4,0],[.35,-2.1,.1],[-.25,-.2,0],[.3,2.4,.1]], .12, chrome));
  [[-1.05,-1.7,.2,.7],[.8,-.5,-.4,.85],[-.72,.75,.15,.72],[.62,1.75,-.2,.7]].forEach(([x,y,z,s], index) => {
    const leaf = new THREE.Mesh(new THREE.IcosahedronGeometry(1, 1), index % 2 ? crystal : darkChrome);
    leaf.scale.set(.55 * s, 1.5 * s, .28 * s);
    leaf.position.set(x, y, z);
    leaf.rotation.z = x < 0 ? .72 : -.72;
    crystalBranch.add(leaf);
  });

  const leftExtension = new THREE.Group();
  leftExtension.name = "leftExtension";
  leftExtension.add(makeStem([
    [.05, 3.7, .05], [-.8, 3.25, .12], [-1.7, 2.75, .02], [-2.55, 1.85, .2], [-3.35, 1.15, .08],
  ], .22, chrome));
  leftExtension.add(makeStem([
    [-1.55, 2.85, .05], [-2.05, 3.55, .16], [-2.65, 4.15, .02],
  ], .14, softChrome));
  leftExtension.add(orientLeaf(new THREE.Mesh(createLeafGeometry(2.2, .82), softChrome), [-2.1, 3.5, .08], [.12, .28, -1.08], .8));
  leftExtension.add(orientLeaf(new THREE.Mesh(createLeafGeometry(2.5, .92), chrome), [-2.62, 1.82, .12], [-.18, -.2, -1.38], .86));
  leftExtension.add(orientLeaf(new THREE.Mesh(createLeafGeometry(2.05, .76), darkChrome), [-3.3, 1.12, .06], [.14, .1, -1.16], .72));

  const seed = new THREE.Group();
  const seedShell = new THREE.Mesh(createClosedSeedGeometry(), seedSilver);
  seedShell.rotation.set(.08,-.12,-.42);
  seed.add(seedShell);

  return { world, flower, crystalBranch, seed, leftExtension };
}

function sceneFor(kind, environment, materials) {
  const scene = new THREE.Scene();
  scene.environment = environment;
  scene.add(new THREE.HemisphereLight(0xffffff, 0x242625, 2.5));
  const key = new THREE.DirectionalLight(0xffffff, 7.5);
  key.position.set(-4, 7, 8);
  scene.add(key);
  const rim = new THREE.DirectionalLight(0xb8c2c0, 5);
  rim.position.set(7, -2, 4);
  scene.add(rim);
  const fill = new THREE.PointLight(0xffffff, 6, 18);
  fill.position.set(0, 1, 6);
  scene.add(fill);

  const group = new THREE.Group();
  const parts = createWorld(materials);
  const connectionMode = window.matchMedia("(max-width: 767px)").matches ? growthConnection.mobile : growthConnection.desktop;
  if (kind === "seed") {
    group.add(parts.seed);
    group.scale.setScalar(1.25);
    group.rotation.set(.2,-.45,.08);
  } else if (kind === "sprout") {
    parts.flower.visible = false;
    group.add(parts.world);
    group.userData.growthConnection = growthConnection.id;
    group.scale.setScalar(connectionMode.sproutExit.scale);
    group.position.set(connectionMode.sproutExit.x, connectionMode.sproutExit.y, 0);
    group.rotation.z = connectionMode.sproutExit.rotation;
  } else if (kind === "branch") {
    parts.flower.visible = false;
    parts.leftExtension.scale.x = window.matchMedia("(max-width: 767px)").matches ? .55 : 1;
    group.add(parts.world);
    group.add(parts.leftExtension);
    group.userData.growthConnection = growthConnection.id;
    group.scale.setScalar(connectionMode.branchEntry.scale);
    group.position.set(connectionMode.branchEntry.x, connectionMode.branchEntry.y, 0);
    group.rotation.z = connectionMode.branchEntry.rotation;
  } else if (kind === "flower") {
    group.add(parts.flower);
    group.scale.setScalar(1.38);
    group.position.y = -4.1;
    group.rotation.set(.08,.1,-.1);
  } else if (kind === "crystal") {
    group.add(parts.crystalBranch);
    group.scale.setScalar(1.18);
    group.position.y = .4;
  } else {
    group.add(parts.seed);
    group.add(parts.crystalBranch);
    parts.seed.position.set(0,-3.7,.2);
    parts.seed.scale.setScalar(.7);
    parts.crystalBranch.position.set(0,-.4,0);
    parts.crystalBranch.scale.setScalar(.7);
    group.scale.setScalar(1.05);
  }
  scene.add(group);
  return { scene, group, key };
}

function initPlant() {
  const canvas = document.querySelector("[data-plant-canvas]");
  const slots = [...document.querySelectorAll("[data-scene]")];
  if (!canvas || !slots.length) return;
  try {
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    renderer.setClearColor(0x000000, 0);
    renderer.setScissorTest(true);
    const pmrem = new THREE.PMREMGenerator(renderer);
    const environment = pmrem.fromScene(new RoomEnvironment(), .04).texture;
    const chrome = new THREE.MeshPhysicalMaterial({ color:0xc8ccca,metalness:.92,roughness:.13,clearcoat:1,clearcoatRoughness:.08,side:THREE.DoubleSide });
    const softChrome = new THREE.MeshPhysicalMaterial({ color:0xe1e3e1,metalness:.72,roughness:.19,clearcoat:1,side:THREE.DoubleSide });
    const darkChrome = new THREE.MeshPhysicalMaterial({ color:0x555a58,metalness:.94,roughness:.12,clearcoat:1,side:THREE.DoubleSide });
    const crystal = new THREE.MeshPhysicalMaterial({ color:0xe8ebea,metalness:.25,roughness:.08,transmission:.25,thickness:1.1,clearcoat:1,side:THREE.DoubleSide });
    const seedSilver = new THREE.MeshPhysicalMaterial({ color:0xd2d6d5,metalness:1,roughness:.15,clearcoat:1,clearcoatRoughness:.06,envMapIntensity:1.15,side:THREE.DoubleSide });
    const materials = { chrome, softChrome, darkChrome, crystal, seedSilver };
    const cameras = slots.map(() => {
      const camera = new THREE.PerspectiveCamera(31, 1, .1, 100);
      camera.position.set(0,0,16);
      return camera;
    });
    const entries = slots.map((slot) => ({ slot, ...sceneFor(slot.dataset.scene, environment, materials) }));
    let pointerX = 0;
    let pointerY = 0;
    if (finePointer.matches && !reduceMotion.matches) {
      document.addEventListener("pointermove", (event) => {
        pointerX = event.clientX / window.innerWidth * 2 - 1;
        pointerY = event.clientY / window.innerHeight * 2 - 1;
      }, { passive: true });
    }

    const resize = () => renderer.setSize(window.innerWidth, window.innerHeight, false);
    resize();
    const clock = new THREE.Clock();
    renderer.setAnimationLoop(() => {
      const time = reduceMotion.matches ? 0 : clock.getElapsedTime();
      renderer.setScissor(0,0,window.innerWidth,window.innerHeight);
      renderer.clear(true,true,true);
      entries.forEach((entry, index) => {
        const rect = entry.slot.getBoundingClientRect();
        if (rect.bottom < 0 || rect.top > window.innerHeight || rect.width < 1 || rect.height < 1) return;
        const left = Math.max(0, rect.left);
        const right = Math.min(window.innerWidth, rect.right);
        const top = Math.max(0, rect.top);
        const bottom = Math.min(window.innerHeight, rect.bottom);
        const width = Math.max(1, right - left);
        const height = Math.max(1, bottom - top);
        const camera = cameras[index];
        camera.aspect = rect.width / rect.height;
        camera.updateProjectionMatrix();
        renderer.setViewport(rect.left, window.innerHeight - rect.bottom, rect.width, rect.height);
        renderer.setScissor(left, window.innerHeight - bottom, width, height);
        if (!reduceMotion.matches) {
          entry.group.rotation.y += ((pointerX * .12 + Math.sin(time * .28 + index) * .08) - entry.group.rotation.y) * .025;
          entry.group.rotation.x += ((-pointerY * .06 + Math.cos(time * .34 + index) * .025) - entry.group.rotation.x) * .02;
          entry.group.position.y += Math.sin(time * .55 + index) * .0008;
          entry.key.position.x = -4 + pointerX * 3;
        }
        renderer.render(entry.scene, camera);
      });
    });
    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pagehide", () => {
      renderer.setAnimationLoop(null);
      materials.chrome.dispose();materials.softChrome.dispose();materials.darkChrome.dispose();materials.crystal.dispose();materials.seedSilver.dispose();
      environment.dispose();pmrem.dispose();renderer.dispose();
    }, { once:true });
  } catch (error) {
    console.warn("3D plant fallback active", error);
  }
}

initInterface();
initPlant();
