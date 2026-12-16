import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DirectionalLight, ExtrudeGeometry, Group, HemisphereLight, Mesh, MeshStandardMaterial, PerspectiveCamera, Scene, Shape, WebGLRenderer } from "three";

gsap.registerPlugin(ScrollTrigger);

/* One petal of the Sanctuary mark, measured from its centre (x right, y up); the other three are mirrored */
const petal = [[23, 23], [105, 23], [179.5, 104.6], [105.1, 104.6], [105.1, 184], [23.6, 104.6]];
const petals = [
  { x: -1, y: 1, color: "#d0855d" },
  { x: 1, y: 1, color: "#c9c0a3" },
  { x: 1, y: -1, color: "#af5c30" },
  { x: -1, y: -1, color: "#a8a18c" },
];

export function mountEmblem(box: HTMLElement) {
  const renderer = new WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
  const canvas = renderer.domElement;
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
  canvas.style.cssText = "position:absolute;inset:0;width:100%;height:100%;opacity:0";
  box.append(canvas);

  const scene = new Scene();
  const camera = new PerspectiveCamera(28, 1, 1, 3000);
  camera.position.z = 1060;
  const sun = new DirectionalLight("#fff1dc", 2.6);
  sun.position.set(-300, 420, 620);
  const mark = new Group();
  scene.add(new HemisphereLight("#fff6e8", "#39422e", 1.8), sun, mark);

  const parts = petals.map(({ x, y, color }) => {
    const shape = new Shape();
    petal.forEach(([px, py], i) => (i ? shape.lineTo(px * x, py * y) : shape.moveTo(px * x, py * y)));
    shape.closePath();
    const geometry = new ExtrudeGeometry(shape, { depth: 26, bevelEnabled: true, bevelThickness: 7, bevelSize: 5, bevelOffset: -5, bevelSegments: 5 });
    geometry.translate(0, 0, -13);
    const mesh = new Mesh(geometry, new MeshStandardMaterial({ color, roughness: 0.62, metalness: 0.04 }));
    mark.add(mesh);
    return { mesh, x, y };
  });

  const ro = new ResizeObserver(() => {
    const { clientWidth: w, clientHeight: h } = box;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  });
  ro.observe(box);

  // open: petals unfold on arrival. spread: they drift apart as the page scrolls.
  const state = { open: 0, spread: 0, tiltX: 0, tiltY: 0 };
  const intro = gsap.to(state, { open: 1, duration: 2.2, ease: "expo.out" });
  const scroll = gsap.to(state, { spread: 1, ease: "none", scrollTrigger: { trigger: box.closest("section"), start: "top top", end: "bottom top", scrub: 0.6 } });
  const tiltX = gsap.quickTo(state, "tiltX", { duration: 1.2, ease: "power3.out" });
  const tiltY = gsap.quickTo(state, "tiltY", { duration: 1.2, ease: "power3.out" });
  const onPointer = (e: PointerEvent) => {
    tiltY((e.clientX / innerWidth - 0.5) * 0.5);
    tiltX((e.clientY / innerHeight - 0.5) * 0.3);
  };
  if (matchMedia("(hover: hover)").matches) addEventListener("pointermove", onPointer, { passive: true });

  const draw = (ms: number) => {
    const t = ms / 1000;
    const { open, spread } = state;
    const closed = 1 - open;
    mark.rotation.set(-0.22 + Math.sin(t * 0.5) * 0.05 + state.tiltX + spread * 0.35, -0.42 + Math.sin(t * 0.36) * 0.12 + state.tiltY, closed * -0.9 + spread * 0.5);
    mark.scale.setScalar(0.45 + open * 0.55);
    parts.forEach(({ mesh, x, y }, i) => {
      const out = spread * 70 - closed * 20;
      mesh.position.set(x * out, y * out, Math.sin(t * 0.8 + i * 1.5) * 5 - closed * 160 + spread * (i % 2 ? 90 : -40));
      mesh.rotation.set(y * (closed * 1.3 + spread * 0.35), -x * (closed * 1.3 + spread * 0.35), 0);
    });
    canvas.style.opacity = String(Math.min(1, open * 1.6));
    renderer.render(scene, camera);
  };

  // Draws only while on screen
  const io = new IntersectionObserver(([e]) => renderer.setAnimationLoop(e.isIntersecting ? draw : null));
  io.observe(box);

  return () => {
    renderer.setAnimationLoop(null);
    io.disconnect();
    ro.disconnect();
    removeEventListener("pointermove", onPointer);
    scroll.scrollTrigger?.kill();
    scroll.kill();
    intro.kill();
    gsap.killTweensOf(state);
    parts.forEach(({ mesh }) => {
      mesh.geometry.dispose();
      mesh.material.dispose();
    });
    renderer.dispose();
    renderer.forceContextLoss();
    canvas.remove();
  };
}
