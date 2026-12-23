"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import styles from "./CategoryScroll.module.css";

type Props = {
  src: string;
  label: string;
  rotation: { current: { angle: number; previousAngle: number } };
};

const TRANSITION_DURATION = 850;

function setModelOpacity(model: THREE.Group, opacity: number) {
  model.traverse((object) => {
    if (!(object instanceof THREE.Mesh)) return;
    const materials = Array.isArray(object.material) ? object.material : [object.material];
    materials.forEach((material) => {
      const baseOpacity = material.userData.fadeBaseOpacity as number;
      const baseTransparent = material.userData.fadeBaseTransparent as boolean;
      const baseDepthWrite = material.userData.fadeBaseDepthWrite as boolean;
      material.opacity = baseOpacity * opacity;
      material.transparent = baseTransparent || opacity < 1;
      material.depthWrite = opacity < 1 ? false : baseDepthWrite;
    });
  });
}

function prepareModel(source: THREE.Group) {
  const cloneMaterial = (material: THREE.Material) => {
    const copy = material.clone();
    copy.userData.fadeBaseOpacity = copy.opacity;
    copy.userData.fadeBaseTransparent = copy.transparent;
    copy.userData.fadeBaseDepthWrite = copy.depthWrite;
    copy.transparent = true;
    copy.depthWrite = false;
    return copy;
  };

  source.traverse((object) => {
    if (!(object instanceof THREE.Mesh)) return;
    object.material = Array.isArray(object.material)
      ? object.material.map(cloneMaterial)
      : cloneMaterial(object.material);
  });

  const bounds = new THREE.Box3().setFromObject(source);
  const size = bounds.getSize(new THREE.Vector3());
  const largestDimension = Math.max(size.x, size.y, size.z);
  if (!Number.isFinite(largestDimension) || largestDimension <= 0) {
    throw new Error("The 3D model has no measurable geometry.");
  }

  const scale = 2.2 / largestDimension;
  const center = bounds.getCenter(new THREE.Vector3());
  const model = new THREE.Group();
  const content = new THREE.Group();
  content.add(source);
  content.scale.setScalar(scale);
  content.position.copy(center).multiplyScalar(-scale);
  model.add(content);
  return model;
}

function disposeModel(model: THREE.Object3D) {
  const materials = new Set<THREE.Material>();
  const textures = new Set<THREE.Texture>();

  model.traverse((object) => {
    if (!(object instanceof THREE.Mesh)) return;
    object.geometry.dispose();
    const meshMaterials = Array.isArray(object.material) ? object.material : [object.material];
    meshMaterials.forEach((material) => {
      materials.add(material);
      Object.values(material).forEach((value) => {
        if (value instanceof THREE.Texture) textures.add(value);
      });
    });
  });

  textures.forEach((texture) => texture.dispose());
  materials.forEach((material) => material.dispose());
}

function removeModels(scene: THREE.Scene, models: Array<THREE.Group | null>) {
  new Set(models.filter((model): model is THREE.Group => model !== null)).forEach((model) => {
    scene.remove(model);
    disposeModel(model);
  });
}

export default function CategoryModelCanvas({ src, label, rotation }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const currentModelRef = useRef<THREE.Group | null>(null);
  const outgoingModelRef = useRef<THREE.Group | null>(null);
  const incomingModelRef = useRef<THREE.Group | null>(null);
  const transitionStartedAtRef = useRef(0);
  const transitionFromRotationRef = useRef(0);
  const pendingModelRef = useRef(false);
  const visibleRef = useRef(false);
  const reduceMotionRef = useRef(false);
  const [isVisible, setIsVisible] = useState(false);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "low-power" });
    } catch (error) {
      console.error("Unable to initialize the category 3D preview.", error);
      setStatus("error");
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    const scene = new THREE.Scene();
    scene.add(new THREE.HemisphereLight(0xffffff, 0x9aaba0, 2.2));

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.8);
    keyLight.position.set(4, 5, 6);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xffffff, 1.2);
    fillLight.position.set(-4, 1, 3);
    scene.add(fillLight);
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
    camera.position.set(0, 0, 4.5);
    camera.lookAt(0, 0, 0);

    const resize = () => {
      const width = container.clientWidth;
      const height = container.clientHeight;
      if (!width || !height) return;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    const observer = new ResizeObserver(resize);
    observer.observe(container);
    resize();

    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotionPreference = () => {
      reduceMotionRef.current = motionPreference.matches;
    };
    updateMotionPreference();
    motionPreference.addEventListener("change", updateMotionPreference);

    let animationFrame = 0;
    const render = (now: number) => {
      animationFrame = window.requestAnimationFrame(render);

      if (visibleRef.current) {
        const outgoing = outgoingModelRef.current;
        const incoming = incomingModelRef.current;
        if (outgoing && incoming) {
          if (!reduceMotionRef.current) {
            outgoing.rotation.y = transitionFromRotationRef.current;
            incoming.rotation.y = rotation.current.angle;
          }
          const progress = reduceMotionRef.current
            ? 1
            : Math.min(1, (now - transitionStartedAtRef.current) / TRANSITION_DURATION);
          setModelOpacity(outgoing, 1 - progress);
          setModelOpacity(incoming, progress);
          outgoing.position.x = -progress * 0.12;
          incoming.position.x = (1 - progress) * 0.12;
          renderer.domElement.style.filter = `blur(${Math.sin(progress * Math.PI) * 7}px)`;

          if (progress === 1) {
            scene.remove(outgoing);
            disposeModel(outgoing);
            outgoingModelRef.current = null;
            incomingModelRef.current = null;
            renderer.domElement.style.filter = "none";
          }
        } else if (currentModelRef.current && !pendingModelRef.current && !reduceMotionRef.current) {
          currentModelRef.current.rotation.y = rotation.current.angle;
        }

        renderer.render(scene, camera);
      }
    };
    animationFrame = window.requestAnimationFrame(render);

    const visibilityObserver = new IntersectionObserver(
      ([entry]) => {
        visibleRef.current = entry.isIntersecting;
        setIsVisible(entry.isIntersecting);
      },
      { rootMargin: "120px" },
    );
    visibilityObserver.observe(container);

    return () => {
      window.cancelAnimationFrame(animationFrame);
      observer.disconnect();
      visibilityObserver.disconnect();
      motionPreference.removeEventListener("change", updateMotionPreference);
      removeModels(scene, [currentModelRef.current, outgoingModelRef.current, incomingModelRef.current]);
      renderer.dispose();
      renderer.domElement.remove();
      rendererRef.current = null;
      sceneRef.current = null;
      currentModelRef.current = null;
      outgoingModelRef.current = null;
      incomingModelRef.current = null;
      pendingModelRef.current = false;
    };
  }, []);

  useEffect(() => {
    if (!isVisible) return;
    const scene = sceneRef.current;
    if (!scene) return;

    let cancelled = false;
    const current = currentModelRef.current;
    if (current) {
      if (outgoingModelRef.current) {
        scene.remove(outgoingModelRef.current);
        disposeModel(outgoingModelRef.current);
      }
      if (incomingModelRef.current && incomingModelRef.current !== current) {
        scene.remove(incomingModelRef.current);
        disposeModel(incomingModelRef.current);
      }
      outgoingModelRef.current = null;
      incomingModelRef.current = null;
      setModelOpacity(current, 1);
      transitionFromRotationRef.current = rotation.current.previousAngle;
      current.rotation.y = transitionFromRotationRef.current;
      pendingModelRef.current = true;
    }
    setStatus(currentModelRef.current ? "ready" : "loading");

    const loader = new GLTFLoader();
    loader.load(
      src,
      (gltf) => {
        if (cancelled) {
          disposeModel(gltf.scene);
          return;
        }

        let model: THREE.Group;
        try {
          model = prepareModel(gltf.scene);
        } catch (error) {
          disposeModel(gltf.scene);
          console.error(`Unable to prepare the ${label} 3D model.`, error);
          setStatus("error");
          return;
        }

        const renderer = rendererRef.current;
        const displayedModel = currentModelRef.current;
        if (!displayedModel || reduceMotionRef.current) {
          removeModels(scene, [displayedModel, outgoingModelRef.current, incomingModelRef.current]);
          setModelOpacity(model, 1);
          if (!reduceMotionRef.current) model.rotation.y = rotation.current.angle;
          scene.add(model);
          currentModelRef.current = model;
          outgoingModelRef.current = null;
          incomingModelRef.current = null;
          pendingModelRef.current = false;
          if (renderer) renderer.domElement.style.filter = "none";
        } else {
          if (outgoingModelRef.current) {
            scene.remove(outgoingModelRef.current);
            disposeModel(outgoingModelRef.current);
          }
          setModelOpacity(displayedModel, 1);
          displayedModel.rotation.y = transitionFromRotationRef.current;
          displayedModel.position.x = 0;
          if (!reduceMotionRef.current) model.rotation.y = rotation.current.angle;
          scene.add(model);
          setModelOpacity(model, 0);
          model.position.x = 0.12;
          outgoingModelRef.current = displayedModel;
          incomingModelRef.current = model;
          currentModelRef.current = model;
          pendingModelRef.current = false;
          transitionStartedAtRef.current = performance.now();
        }

        setStatus("ready");
      },
      undefined,
      (error) => {
        if (cancelled) return;
        console.error(`Unable to load the ${label} 3D model.`, error);
        setStatus("error");
      },
    );

    return () => {
      cancelled = true;
    };
  }, [isVisible, label, rotation, src]);

  return (
    <>
      <div ref={containerRef} className={styles.stage} aria-hidden="true" />
      {status !== "ready" ? (
        <p className={styles.modelStatus} role="status">
          {status === "loading" ? `Loading ${label} 3D model...` : `Unable to display the ${label} 3D model.`}
        </p>
      ) : null}
    </>
  );
}
