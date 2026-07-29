// Mirror Rotation
document.addEventListener("DOMContentLoaded", () => {
    const mirrors = document.querySelectorAll(".mirror");

    mirrors.forEach((mirror) => {
        mirror.addEventListener("click", () => {
            const rotation = mirror.getAttribute("rotation");
            mirror.setAttribute("rotation", {
                x: rotation.x,
                y: rotation.y + 35,
                z: rotation.z
            });
        });
    });
});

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