const animatedTiles = document.querySelectorAll(
    ".tile, .tile-long, .tile2, .tile-long2"
);

animatedTiles.forEach((tile, index) => {
    const delay = `${index * 100}ms`;
    const duration = tile.matches(".tile-long, .tile-long2") ? "0.75s" : "1.3s";

    tile.style.animationDelay = delay;
    tile.style.setProperty("--tile-animation-delay", delay);
    tile.style.setProperty("--tile-animation-duration", duration);
});