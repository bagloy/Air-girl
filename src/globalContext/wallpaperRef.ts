export type WallpaperRef = {
    draw_sprite: () => void,
    moving: (deltatime: number) => void
}