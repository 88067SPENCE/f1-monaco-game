
let scene, camera, renderer, car;
let camMode = 0;

function init() {
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x202020);

    camera = new THREE.PerspectiveCamera(75, window.innerWidth/window.innerHeight, 0.1, 1000);

    renderer = new THREE.WebGLRenderer();
    renderer.setSize(window.innerWidth, window.innerHeight);
    document.getElementById("game-container").appendChild(renderer.domElement);

    const geometry = new THREE.BoxGeometry(1, 0.5, 2);
    const material = new THREE.MeshBasicMaterial({ color: 0xff0000 });
    car = new THREE.Mesh(geometry, material);
    scene.add(car);

    const track = new THREE.PlaneGeometry(100, 100);
    const trackMat = new THREE.MeshBasicMaterial({ color: 0x222222 });
    const trackMesh = new THREE.Mesh(track, trackMat);
    trackMesh.rotation.x = -Math.PI / 2;
    scene.add(trackMesh);

    car.position.y = 0.25;
    camera.position.set(0, 2, -5);
    camera.lookAt(car.position);

    animate();
}

function animate() {
    requestAnimationFrame(animate);
    updateCamera();
    renderer.render(scene, camera);
}

function updateCamera() {
    if (camMode === 0) {
        camera.position.set(car.position.x, car.position.y + 2, car.position.z - 5);
        camera.lookAt(car.position);
    } else if (camMode === 1) {
        camera.position.set(car.position.x, car.position.y + 1, car.position.z + 0.1);
        camera.lookAt(car.position.x, car.position.y + 1, car.position.z + 5);
    } else if (camMode === 2) {
        camera.position.set(car.position.x, car.position.y + 10, car.position.z);
        camera.lookAt(car.position);
    } else if (camMode === 3) {
        camera.position.set(car.position.x - 5, car.position.y + 1, car.position.z);
        camera.lookAt(car.position);
    }
}

window.addEventListener("keydown", (e) => {
    if (e.key === 'c') {
        camMode = (camMode + 1) % 4;
    }
    if (e.key === 'w') car.position.z -= 0.1;
    if (e.key === 's') car.position.z += 0.1;
    if (e.key === 'a') car.position.x -= 0.1;
    if (e.key === 'd') car.position.x += 0.1;
});

window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

init();
