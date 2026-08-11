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


function updateLaser() {
    const emitter = document.querySelector("#emitter");
    const mirrors = document.querySelectorAll(".mirror");
    const container = document.querySelector("#laser-container");

    const mirror1 = mirrors[0];

    // Remove old beams
    container.innerHTML = "";

    // --- MIRROR 1 ---
    // First Beam 
    const start = emitter.getAttribute("position");
    const hitPoint = mirror1.getAttribute("position");

    const firstBeam = createLaser(start, hitPoint);
    container.appendChild(firstBeam);

    // Reflection Beam, Mirror 1
    const rotation1 = mirror1.getAttribute("rotation");
    const direction1 = getReflection(rotation1.y);

    // Debug 
    console.log(
        "Mirror angle:", rotation1.y,
        "Laser direction:", direction1
    );

    
    // --- MIRROR 2 ---
    const mirror2 = mirrors[1];

    if (isInLaserPath(hitPoint, direction1, mirror2)) {

        console.log("Mirror 2 is in the laser path!");

        const mirror2Position = mirror2.getAttribute("position");

        // Mirror 1 to Mirror 2
        const secondBeam = createLaser(
            hitPoint,
            mirror2Position
        );
        container.appendChild(secondBeam);


        // Mirror 2 Reflection
        const rotation2 = mirror2.getAttribute("rotation");
        const direction2 = getReflection(rotation2.y);

        //Debug
        console.log(
            "Mirror 2 angle:",
            rotation2.y,
            "direction:",
            direction2
        );

        const thirdEnd = {
            x: mirror2Position.x + direction2.x * 10,
            y: mirror2Position.y,
            z: mirror2Position.z + direction2.z * 10
        };

        const thirdBeam = createLaser(
            mirror2Position,
            thirdEnd
        );

        console.log("Third beam end:", thirdEnd);

        container.appendChild(thirdBeam);


    } else {

        // Mirror 2 was not hit
        const secondEnd = {
            x: hitPoint.x + direction1.x * 10,
            y: hitPoint.y,
            z: hitPoint.z + direction1.z * 10
        };

        const secondBeam = createLaser(
            hitPoint,
            secondEnd
        );

        container.appendChild(secondBeam);
    }
}


// Hits Mirror?
function isInLaserPath(start, direction, mirror) {

    const position = mirror.getAttribute("position");

    // Laser moving along X
    if (direction.x !== 0) {

        // Is mirror on the same Z line?
        if (Math.abs(position.z - start.z) > 0.1) {
            return false;
        }

        // Is mirror in front of the laser?
        if ((position.x - start.x) * direction.x <= 0) {
            return false;
        }

        return true;
    }

    // Laser moving along Z
    if (direction.z !== 0) {

        // Is mirror on the same X line?
        if (Math.abs(position.x - start.x) > 0.1) {
            return false;
        }

        // Is mirror in front of the laser?
        if ((position.z - start.z) * direction.z <= 0) {
            return false;
        }

        return true;
    }

    return false;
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
