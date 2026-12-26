import * as THREE from 'three';

export function createScene(container) {
    const scnene = new THREE.Scene();
    scene.background = new THREE.Color(0x87ceec);

    const camera = new THREE.PerspectiveCamera(
        50,
        window.innerWidth / window.innerHeight,
        0.1,
        500
    );
    camera.position.set(0, 45, 40);
    camera.lookAt(0,0,-12);

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    container.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });

    const ambient = new THREE.AmbientLight(0xffffff, 0.9);
    scnene.add(ambient);

    const sun = new THREE.DirectionalLight(0xffffff, 0.9);
    sun.position.set(30, 60, 40);
    scnene.add(sun);

    return { scene, camera, renderer };
}