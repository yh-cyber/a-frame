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



// Laser Helpers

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

    // Keep the angle between -180 and 180
    rotationY = ((rotationY + 180) % 360) - 180;

    switch (rotationY) {

        case -180:
            return { x: 1, z: 0 };

        case -135:
            return { x: 0, z: 1 };

        case -90:
            return { x: -1, z: 0 };

        case -45:
            return { x: 0, z: 1 };

        case 0:
            return { x: 1, z: 0 };

        case 45:
            return { x: 0, z: -1 };

        case 90:
            return { x: -1, z: 0 };

        case 135:
            return { x: 0, z: 1 };

        default:
            return { x: 1, z: 0 };
    }
}

function findLaserHit(start, direction) {

    const raycaster = new THREE.Raycaster();

    const origin = new THREE.Vector3(
        start.x,
        start.y,
        start.z
    );

    const dir = new THREE.Vector3(
        direction.x,
        direction.y,
        direction.z
    );

    dir.normalize();

    raycaster.set(origin, dir);

    const objects = [];

    // Get all walls and mirrors
    document.querySelectorAll(".wall, .mirror").forEach((object) => {

        objects.push(object.object3D);

    });

    const intersections = raycaster.intersectObjects(objects, true);

    if (intersections.length > 0) {

        return intersections[0].point;

    }

    // Nothing was hit
    return new THREE.Vector3(
        start.x + direction.x * 20,
        start.y + direction.y * 20,
        start.z + direction.z * 20
    );
}


function updateLaser() {

    const emitter = document.querySelector("#emitter");
    const mirror1 = document.querySelector("#mirror1");
    const container = document.querySelector("#laser-container");

    // Remove old laser
    container.innerHTML = "";

    // --------------------------------
    // FIRST BEAM
    // --------------------------------

    const start = emitter.getAttribute("position");
    const mirrorPosition = mirror1.getAttribute("position");

    const firstBeam = createLaser(
        start,
        mirrorPosition
    );

    container.appendChild(firstBeam);


    // --------------------------------
    // REFLECTION
    // --------------------------------

    const rotation = mirror1.getAttribute("rotation");

    const direction = getReflection(rotation.y);


    // --------------------------------
    // FIND WHAT THE REFLECTED LASER HITS
    // --------------------------------

    const hitPoint = findLaserHit(
        mirrorPosition,
        direction
    );


    // --------------------------------
    // SECOND BEAM
    // --------------------------------

    const secondBeam = createLaser(
        mirrorPosition,
        hitPoint
    );

    container.appendChild(secondBeam);

}


// Wait for A-Frame scene
const scene = document.querySelector("a-scene");

scene.addEventListener("loaded", () => {

    // Mirror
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

    updateLaser();

});



// Debug 
console.log(
    "Mirror angle:", rotation.y,
    "Laser direction:", direction
);