from PIL import Image

im = Image.open(r"F:\proj_idea\public\brand\redshift-logo.png").convert("RGBA")
w, h = im.size
px = im.load()


def opaque(x: int, y: int) -> bool:
    r, g, b, a = px[x, y]
    return a > 20 and not (r < 40 and g < 40 and b < 40)


xs = [x for x in range(w) for y in range(h) if opaque(x, y)]
ys = [y for x in range(w) for y in range(h) if opaque(x, y)]
left = min(xs)

gap_start = None
for x in range(left, min(left + 400, w)):
    if not any(opaque(x, y) for y in range(h)):
        gap_start = x
        break

right = gap_start - 1 if gap_start else left + 280
icon_ys = [y for x in range(left, right + 1) for y in range(h) if opaque(x, y)]
top, bottom = min(icon_ys), max(icon_ys)
icon = im.crop((left, top, right + 1, bottom + 1))

side = max(icon.size)
sq = Image.new("RGBA", (side, side), (0, 0, 0, 0))
sq.paste(icon, ((side - icon.size[0]) // 2, (side - icon.size[1]) // 2))

sq.resize((32, 32), Image.Resampling.LANCZOS).save(r"F:\proj_idea\app\icon.png")
sq.resize((180, 180), Image.Resampling.LANCZOS).save(r"F:\proj_idea\app\apple-icon.png")

# Multi-size ICO
sizes = [(16, 16), (32, 32), (48, 48)]
images = [sq.resize(size, Image.Resampling.LANCZOS) for size in sizes]
images[0].save(
    r"F:\proj_idea\app\favicon.ico",
    format="ICO",
    sizes=sizes,
    append_images=images[1:],
)

print("icon box", left, top, right, bottom)
print("saved app/icon.png, app/apple-icon.png, app/favicon.ico")
