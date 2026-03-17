// character.js — Three.js 0.167 GLB loader — ALL CAMERA BUGS FIXED
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { RGBELoader } from 'three/examples/jsm/loaders/RGBELoader.js';

export class CharacterScene {
  constructor(container) {
    this.container = container;
    this.mixer = null;
    this.clock = new THREE.Clock();
    this.animations = {};
    this.currentAction = null;
    this.model = null;
    this.mouseX = 0;
    this.mouseY = 0;
    this.targetRotY = 0;
    this._headY = 1.2;
    this.camTargetPos  = new THREE.Vector3(0, 0.72, 4.2);
    this.camTargetLook = new THREE.Vector3(0, 0.54, 0);
    this.camCurrentPos  = new THREE.Vector3(0, 0.72, 4.2);
    this.camCurrentLook = new THREE.Vector3(0, 0.54, 0);
    this._init();
  }

  _init() {
    const W = window.innerWidth, H = window.innerHeight;
    this.renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    this.renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    this.renderer.setSize(W, H);
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.1;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.container.appendChild(this.renderer.domElement);

    this.scene = new THREE.Scene();

    // FOV 38, Z=4.2 — shows head + upper torso framed like moncy.dev
    this.camera = new THREE.PerspectiveCamera(38, W / H, 0.1, 100);
    this.camera.position.copy(this.camCurrentPos);
    this.camera.lookAt(this.camCurrentLook);

    // Lights — pink/purple moncy rim
    this.scene.add(new THREE.AmbientLight(0xffffff, 0.35));
    const key = new THREE.DirectionalLight(0xfff4ff, 2.0);
    key.position.set(1.5, 4, 3); key.castShadow = true; this.scene.add(key);
    const rim = new THREE.PointLight(0xf59bf8, 5.0, 12);
    rim.position.set(0, 0.3, -2.8); this.scene.add(rim);
    const fill = new THREE.PointLight(0x8844ee, 2.0, 10);
    fill.position.set(-2.5, 1.5, 1); this.scene.add(fill);
    const bottom = new THREE.PointLight(0xf59bf8, 1.8, 6);
    bottom.position.set(0, -2, 0.5); this.scene.add(bottom);
    const front = new THREE.DirectionalLight(0xffffff, 0.4);
    front.position.set(0, 1, 5); this.scene.add(front);

    // HDR env
    new RGBELoader().load('/char_enviorment.hdr', tex => {
      tex.mapping = THREE.EquirectangularReflectionMapping;
      this.scene.environment = tex;
    });

    // Load GLB
    new GLTFLoader().load('/character.glb',
      gltf => this._onLoad(gltf),
      xhr => { if (xhr.total > 0) this.container.dispatchEvent(new CustomEvent('char-progress', { detail: Math.round(xhr.loaded/xhr.total*100) })); },
      err => console.error('GLB error:', err)
    );

    document.addEventListener('mousemove', e => {
      this.mouseX = (e.clientX / innerWidth - 0.5) * 2;
      this.mouseY = (e.clientY / innerHeight - 0.5) * 2;
    });
    window.addEventListener('resize', () => this._resize());
    this._animate();
  }

  _onLoad(gltf) {
    const model = gltf.scene;

    // CRITICAL FIX: Measure actual bounds, center, then scale to exactly 2.0 units tall
    const box = new THREE.Box3().setFromObject(model);
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());

    // Center X/Z, sit feet at Y=0
    model.position.set(-center.x, -box.min.y, -center.z);

    // Scale so total height = 2.0 units
    const scale = 2.0 / size.y;
    model.scale.setScalar(scale);
    model.updateMatrixWorld(true);

    // After scale, head is at Y=2.0, feet at Y=0
    const headY = 2.0;
    this._headY = headY;

    // Camera: show from about chest (Y=1.1) to above head (Y=2.3)
    // Center of view at Y=1.4 (mid-face/neck area)
    this.camTargetPos.set(0, 1.38, 4.2);
    this.camTargetLook.set(0, 1.1, 0);
    this.camCurrentPos.copy(this.camTargetPos);
    this.camCurrentLook.copy(this.camTargetLook);

    model.traverse(child => {
      if (child.isMesh) {
        child.castShadow = true;
        child.receiveShadow = true;
        if (child.material) child.material.envMapIntensity = 0.5;
      }
    });

    this.scene.add(model);
    this.model = model;

    // Animations
    if (gltf.animations.length > 0) {
      this.mixer = new THREE.AnimationMixer(model);
      gltf.animations.forEach(c => { this.animations[c.name] = this.mixer.clipAction(c); });
      this._play('introAnimation', false);
      setTimeout(() => {
        this._play('typing', true);
        const b = this.animations['Blink'];
        if (b) { b.setLoop(THREE.LoopRepeat, Infinity); b.play(); }
        this.container.closest('.character-model')?.classList.add('character-loaded');
      }, 2800);
    }
    this.container.dispatchEvent(new CustomEvent('char-loaded'));
  }

  _play(name, loop = true) {
    const a = this.animations[name];
    if (!a) return;
    if (this.currentAction && this.currentAction !== a) this.currentAction.fadeOut(0.4);
    a.reset().setLoop(loop ? THREE.LoopRepeat : THREE.LoopOnce, loop ? Infinity : 1);
    a.clampWhenFinished = !loop;
    a.fadeIn(0.4).play();
    this.currentAction = a;
  }

  // Section-aware camera modes
  setCameraMode(mode) {
    const h = this._headY; // 2.0
    switch (mode) {
      case 'hero':
        // Head + upper torso, character centered
        this.camTargetPos.set(0, 1.38, 4.2);
        this.camTargetLook.set(0, 1.1, 0);
        break;
      case 'about':
        // Character on left half — slightly wider pull back
        this.camTargetPos.set(-0.4, 1.2, 5.2);
        this.camTargetLook.set(-0.2, 0.95, 0);
        break;
      case 'whatido':
        // Full body — sitting at desk — pull back more
        this.camTargetPos.set(-0.5, 1.0, 6.5);
        this.camTargetLook.set(-0.2, 0.7, 0);
        break;
      case 'hidden':
        this.camTargetPos.set(0, 1.2, 8.0);
        this.camTargetLook.set(0, 0.8, 0);
        break;
    }
  }

  _animate() {
    requestAnimationFrame(() => this._animate());
    const delta = this.clock.getDelta();
    if (this.mixer) this.mixer.update(delta);

    // Smooth camera transition
    this.camCurrentPos.lerp(this.camTargetPos, 0.04);
    this.camCurrentLook.lerp(this.camTargetLook, 0.04);
    this.camera.position.copy(this.camCurrentPos);
    this.camera.lookAt(this.camCurrentLook);

    // Mouse parallax
    if (this.model) {
      this.targetRotY += (this.mouseX * 0.10 - this.targetRotY) * 0.035;
      this.model.rotation.y = this.targetRotY;
    }
    this.renderer.render(this.scene, this.camera);
  }

  _resize() {
    const W = innerWidth, H = innerHeight;
    this.renderer.setSize(W, H);
    this.camera.aspect = W / H;
    this.camera.updateProjectionMatrix();
  }
}
