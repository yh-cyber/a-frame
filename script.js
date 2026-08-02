// Room Boundary Component
AFRAME.registerComponent("room-boundary", {
  tick: function () {
    const pos = this.el.object3D.position;

    // Left / Right
    pos.x = Math.max(-5.5, Math.min(5.5, pos.x));

    // Front / Back
    pos.z = Math.max(-5.4, Math.min(5.5, pos.z));
  }
});


// Mirror Rotation
document.addEventListener("DOMContentLoaded", () => {
    const mirrors = document.querySelectorAll(".mirror");

    mirrors.forEach((mirror) => {
        mirror.addEventListener("click", () => {
            const rotation = mirror.getAttribute("rotation");
            mirror.setAttribute("rotation", {
                x: rotation.x,
                y: rotation.y + 45,
                z: rotation.z
            });
            updateLaser();
        });
    });
});


// Laser

function createLaser(start, end) {
    const beam = document.createElement("a-entity");

    beam.setAttribute("line", {
        start: `${start.x} ${start.y} ${start.z}`,
        end: `${end.x} ${end.y} ${end.z}`,
        color: "red"
    });

    return beam;
}

function getReflection(rotationY) {
    switch (rotationY) {
        case -45:
            return { x: 0, z: 1 };     // Forward
        case 45:
            return { x: 0, z: -1 };    // Backward
        default:
            return { x: 1, z: 0 };     // Straight
    }
}


function updateLaser() {

    const emitter = document.querySelector("#emitter");
    const mirror1 = document.querySelector("#mirror1");
    const container = document.querySelector("#laser-container");

    // Remove old beams
    container.innerHTML = "";

    // ----- First Beam -----
    const start = emitter.getAttribute("position");
    const hitPoint = mirror1.getAttribute("position");

    const firstBeam = createLaser(start, hitPoint);
    container.appendChild(firstBeam);

    // ----- Reflection -----
    const rotation = mirror1.getAttribute("rotation");
    const direction = getReflection(rotation.y);

    const secondEnd = {
        x: hitPoint.x + direction.x * 5,
        y: hitPoint.y,
        z: hitPoint.z + direction.z * 5
    };

    const secondBeam = createLaser(hitPoint, secondEnd);
    container.appendChild(secondBeam);

}


// Draw first laser
const scene = document.querySelector("a-scene");

scene.addEventListener("loaded", () => {
    updateLaser();
});