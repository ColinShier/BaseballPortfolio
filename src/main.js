import './style.css';
import { createScene } from './game/scene.js';

const app = document.querySelector('#app');
const { scene, camera, renderer } = createScene(app);

function animate(){
    requestAnimationFrame(animate);
    renderer.render(scene, camera);
}

animate();