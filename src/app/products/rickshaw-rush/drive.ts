import {
  CanvasTexture,
  DirectionalLight,
  Group,
  HemisphereLight,
  Material,
  Mesh,
  MeshBasicMaterial,
  Object3D,
  PerspectiveCamera,
  PlaneGeometry,
  PMREMGenerator,
  RepeatWrapping,
  Scene,
  SRGBColorSpace,
  Texture,
  WebGLRenderer,
} from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

const roadLength = 152;
const roadWidth = 3.15;
const wheelRadius = 0.309;
const stripeSpacing = 1.9;

function paintedSurface(
  width: number,
  height: number,
  paint: (c: CanvasRenderingContext2D) => void,
) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d")!;
  paint(context);
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  return texture;
}

function makeStreet(scene: Scene) {
  // Continue the near curb into a shaded pavement across the foreground.
  const road = paintedSurface(1536, 256, (c) => {
    c.fillStyle = "#203d41";
    c.fillRect(0, 0, 1024, 256);
    for (let x = 0; x < 1024; x += 64) {
      for (let y = -64; y < 256; y += 128) {
        c.fillStyle = "#365055";
        c.fillRect(x, y + (x % 128), 62, 126);
        c.fillStyle = "#50676a";
        c.fillRect(x, y + (x % 128), 62, 2);
      }
    }
    const shade = c.createLinearGradient(0, 0, 1024, 0);
    shade.addColorStop(0, "#092b31");
    shade.addColorStop(0.95, "#092b3140");
    shade.addColorStop(1, "#061b24cc");
    c.fillStyle = shade;
    c.fillRect(0, 0, 1024, 256);
    c.translate(1024, 0);
    c.fillStyle = "#3c515a";
    c.fillRect(0, 0, 512, 256);
    for (let i = 0; i < 5000; i++) {
      c.fillStyle = i % 2 ? "#ffffff12" : "#06121e22";
      c.fillRect(Math.random() * 512, Math.random() * 256, 2, 2);
    }
    for (const x of [0, 490]) {
      c.fillStyle = "#192e35";
      c.fillRect(x, 0, 22, 256);
      c.fillStyle = "#ffc442";
      c.fillRect(x, 0, 22, 64);
      c.fillRect(x, 128, 22, 64);
    }
    c.fillStyle = "#ffcf54";
    c.fillRect(32, 0, 5, 256);
    c.fillRect(475, 0, 5, 256);
    c.fillStyle = "#fff2ce";
    for (const x of [90, 408]) c.fillRect(x, 32, 14, 132);
  });
  road.wrapT = RepeatWrapping;
  road.repeat.y = roadLength / stripeSpacing;
  road.anisotropy = 4;
  const surface = new Mesh(
    new PlaneGeometry(roadWidth * 3, roadLength),
    new MeshBasicMaterial({ map: road }),
  );
  surface.position.x = -roadWidth;
  surface.rotation.x = -Math.PI / 2;
  scene.add(surface);
  return road;
}

function addShadows(car: Group, wheels: Group[]) {
  const map = paintedSurface(128, 128, (c) => {
    const fade = c.createRadialGradient(64, 64, 0, 64, 64, 64);
    fade.addColorStop(0, "#02121bff");
    fade.addColorStop(0.58, "#02121bd4");
    fade.addColorStop(1, "#02121b00");
    c.fillStyle = fade;
    c.fillRect(0, 0, 128, 128);
  });
  const shadow = new Mesh(
    new PlaneGeometry(1, 1),
    new MeshBasicMaterial({ map, transparent: true, depthWrite: false }),
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.scale.set(2.25, 3.7, 1);
  shadow.position.set(0.08, 0.002, 0.12);
  car.add(shadow);
  for (const wheel of wheels) {
    const contact = shadow.clone();
    contact.scale.set(0.47, 0.77, 1);
    contact.position.set(wheel.position.x, 0.004, wheel.position.z);
    car.add(contact);
  }
}

function disposeMeshes(root: Object3D) {
  const materials = new Set<Material>();
  root.traverse((obj) => {
    if (!(obj instanceof Mesh)) return;
    obj.geometry.dispose();
    for (const material of [obj.material].flat()) materials.add(material);
  });
  for (const material of materials) {
    if ("map" in material && material.map instanceof Texture) {
      material.map.image?.close?.();
      material.map.dispose();
    }
    material.dispose();
  }
}

// Distances are in metres. The camera follows the vehicle along its local -Z axis.
export async function mountDrive(
  canvas: HTMLCanvasElement,
  signal: AbortSignal,
  moveStreet: (travel: number) => void,
) {
  const gl = canvas.getContext("webgl2", { alpha: true, antialias: true });
  if (!gl) return;
  const response = await fetch("/products/rickshaw-rush/ride.glb", { signal });
  if (!response.ok) throw new Error("Could not load Rickshaw Rush model");
  const { scene: model } = await new GLTFLoader().parseAsync(
    await response.arrayBuffer(),
    "",
  );
  if (signal.aborted) {
    disposeMeshes(model);
    return;
  }
  const renderer = new WebGLRenderer({
    canvas,
    context: gl,
    alpha: true,
    antialias: true,
  });
  const scene = new Scene();
  const camera = new PerspectiveCamera(30, 1, 0.1, 100);
  const car = new Group();
  const body = model.getObjectByName("Coach")!;
  const rim = model.getObjectByName("Rim")!;
  const badge = paintedSurface(256, 80, (c) => {
    c.fillStyle = "#ffd459";
    c.beginPath();
    c.roundRect(0, 0, 256, 80, 15);
    c.fill();
    c.fillStyle = "#102633";
    c.beginPath();
    c.roundRect(5, 5, 246, 70, 10);
    c.fill();
    c.font = "900 59px sans-serif";
    c.textAlign = "center";
    c.fillStyle = "#fff4cf";
    c.fillText("PINDI", 128, 62);
  });
  const plate = new Mesh(
    new PlaneGeometry(0.63, 0.219),
    new MeshBasicMaterial({ map: badge, alphaTest: 0.5 }),
  );
  plate.position.set(0, 0.925, -1.19);
  plate.rotation.y = Math.PI;
  body.add(plate);
  car.add(body);
  const wheels = [
    [0, -1.041],
    [-0.792, 0.794],
    [0.792, 0.794],
  ].map(([x, z]) => {
    const wheel = new Group();
    wheel.add(rim.clone());
    wheel.position.set(x, wheelRadius, z);
    car.add(wheel);
    return wheel;
  });
  scene.add(car);
  const road = makeStreet(scene);
  addShadows(car, wheels);
  const room = new RoomEnvironment();
  const pmrem = new PMREMGenerator(renderer);
  const reflections = pmrem.fromScene(room, 0.04, 0.1, 30, { size: 64 });
  room.dispose();
  pmrem.dispose();
  scene.environment = reflections.texture;
  scene.environmentIntensity = 0.39;
  const sun = new DirectionalLight(0xffecd0, 2.08);
  sun.position.set(-3, 4, -5);
  const edge = new DirectionalLight(0xffc769, 1.48);
  edge.position.set(2, 3, 4);
  scene.add(sun, edge, new HemisphereLight(0xdaf6ff, 0x674a41, 1.24));

  let time = 0,
    previous = 0,
    frame = 0,
    playing = false;
  let pan = 0,
    tilt = 0,
    targetPan = 0,
    targetTilt = 0;
  function render() {
    const phase = time * 1.15;
    const forward = 0.215 * Math.sin(phase);
    const travel = time * 3.3;
    const distance = travel + forward;
    const lateral = 0.11 * Math.sin(phase * 0.75);
    car.position.set(lateral, 0, -forward);
    car.rotation.y = -0.042 * Math.cos(phase * 0.75);
    body.position.y = 0.012 * Math.sin(time * 12) + 0.006 * Math.sin(time * 19);
    body.rotation.z = 0.032 * Math.sin(phase * 0.75);
    body.rotation.x = 0.008 * Math.sin(time * 12 - 0.9);
    wheels[0].rotation.y = 0.024 * Math.sin(phase * 0.75);
    for (const wheel of wheels) wheel.rotation.x = -distance / wheelRadius;
    moveStreet(travel);
    road.offset.y = (travel / stripeSpacing) % 1;
    const angle = 0.558 + 0.063 * Math.sin(phase * 0.5) + pan * 0.22;
    const pitch = 0.157 + tilt * 0.088 + 0.018 * Math.sin(phase);
    const radius = 10.1;
    camera.position.set(
      -radius * Math.sin(angle) * Math.cos(pitch),
      1.055 + radius * Math.sin(pitch),
      -radius * Math.cos(angle) * Math.cos(pitch),
    );
    camera.lookAt(0, 1.055, 0);
    renderer.render(scene, camera);
  }
  // Keep the vehicle framed by its grid cell while the road fills the hero.
  const slot = canvas.parentElement!;
  function resize() {
    const bounds = canvas.getBoundingClientRect();
    const target = slot.getBoundingClientRect();
    const { width: w, height: h } = bounds;
    if (!w || !h || !target.width || !target.height) return;
    // Limit the cost of the full-width buffer on high-density displays.
    renderer.setPixelRatio(
      Math.min(devicePixelRatio, 1.6, Math.sqrt(1_800_000 / (w * h))),
    );
    renderer.setSize(w, h, false);
    const aspect = target.width / target.height;
    camera.fov =
      (2 * Math.atan(Math.max(3.55, 4.51 / aspect) / 20.2) * 180) / Math.PI;
    camera.setViewOffset(
      target.width,
      target.height,
      bounds.left - target.left,
      bounds.top - target.top,
      w,
      h,
    );
    render();
  }
  function tick(now: number) {
    const dt = Math.min((now - previous) / 1000, 0.05);
    previous = now;
    time += dt;
    const ease = 1 - Math.exp(-dt * 6);
    pan += (targetPan - pan) * ease;
    tilt += (targetTilt - tilt) * ease;
    render();
    frame = requestAnimationFrame(tick);
  }
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  observer.observe(slot);
  signal.addEventListener(
    "abort",
    () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      disposeMeshes(scene);
      reflections.dispose();
      renderer.dispose();
    },
    { once: true },
  );
  resize();
  return {
    aim(x: number, y: number) {
      targetPan = x;
      targetTilt = y;
    },
    play(active: boolean) {
      if (playing === active) return;
      playing = active;
      if (active) {
        previous = performance.now();
        frame = requestAnimationFrame(tick);
      } else cancelAnimationFrame(frame);
    },
  };
}
