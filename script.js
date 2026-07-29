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