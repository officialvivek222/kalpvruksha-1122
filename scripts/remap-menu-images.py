import re
import shutil
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
MENU = ROOT / "src" / "data" / "menu.ts"
IMAGE_DIR = ROOT / "public" / "media" / "images"
MENU_IMAGE_DIR = IMAGE_DIR / "menu"

IMAGE_POOLS = {
    "rice": [
        "menu/rice-veg.jpg", "menu/fried-rice.jpg", "menu/fried-rice2.jpg",
        "menu/fried-rice3.jpg", "menu/khichdi.jpg", "menu/mushroom-rice.jpg",
        "menu/special-thali.jpg", "menu/spread.jpg", "menu/food-spread.jpg",
        "menu/indian-meal.jpg", "menu/dal-bowls.jpg", "menu/noodles.jpg",
        "thali.jpg",
    ],
    "tandoori-combo": [
        "menu/chole-kulcha.jpg", "menu/naan.jpg", "menu/curry.jpg",
        "menu/samosa.jpg",
    ],
    "dal": ["menu/dal.jpg", "menu/dal-bowls.jpg", "menu/dal-spread.jpg", "menu/khichdi.jpg"],
    "salad": ["menu/salad.jpg", "menu/cucumber.jpg"],
    "papad": ["menu/snacks.jpg", "menu/samosa.jpg", "menu/special-thali.jpg", "menu/thali.jpg"],
    "raita": ["menu/salad.jpg", "menu/cucumber.jpg", "menu/bowl-meal.jpg", "menu/dal-bowls.jpg"],
    "sweets": ["menu/gulab.jpg", "menu/dessert-berries.jpg", "menu/ice-cream.jpg", "menu/beverage.jpg"],
    "noodles": ["menu/noodles.jpg", "menu/chowmein.jpg", "menu/fried-rice.jpg", "menu/fried-rice2.jpg"],
    "bread": ["chapati.jpg", "ig-flatbread.jpg", "menu/naan.jpg", "menu/special-thali.jpg"],
    "main-course": [
        "menu/curry.jpg", "menu/indian-curry.jpg", "menu/clay-curry.jpg", "menu/hot-curry.jpg",
        "menu/dal.jpg", "menu/dal-bowls.jpg", "paneer.jpg", "paneer-clay.jpg",
        "menu/dal-spread.jpg", "menu/bowl-meal.jpg", "menu/food-spread.jpg",
        "menu/khichdi.jpg", "menu/chole-kulcha.jpg", "menu/rice-veg.jpg",
        "menu/special-thali.jpg", "menu/tandoori.jpg", "menu/curry-spices.jpg",
    ],
    "shake": ["menu/milkshake.jpg", "menu/beverage.jpg", "chai.jpg", "menu/dessert-berries.jpg"],
    "beverage": ["menu/beverage.jpg", "menu/milkshake.jpg", "chai.jpg", "menu/cucumber.jpg"],
    "tasty-tandoor": [
        "paneer-clay.jpg", "paneer.jpg", "menu/tandoori.jpg", "menu/corn-patty.jpg",
        "menu/snacks.jpg", "menu/samosa.jpg", "menu/chole-kulcha.jpg",
    ],
    "sizzler": ["menu/noodles.jpg", "menu/fried-rice3.jpg"],
    "soup": ["menu/soup.jpg", "menu/tomato-soup.jpg", "menu/dal.jpg", "menu/bowl-meal.jpg"],
    "chinese-starter": [
        "menu/chowmein.jpg", "menu/noodles.jpg", "menu/corn-patty.jpg", "menu/fried-rice.jpg",
        "menu/fried-rice2.jpg", "menu/fried-rice3.jpg", "menu/snacks.jpg",
        "menu/vegetables.jpg", "menu/samosa.jpg",
    ],
}


def image_path(source):
    return IMAGE_DIR / source


lines = MENU.read_text(encoding="utf-8").splitlines()
category = None
category_counts = {}
for line in lines:
    id_match = re.search(r"id:\s*'([^']+)'", line)
    if id_match:
        category = id_match.group(1)
        category_counts[category] = 0
        continue

    name_match = re.search(r"\{\s*name:\s*'([^']+)'", line)
    if not name_match or not category:
        continue

    name = name_match.group(1)
    slug = re.sub(r"[/:*?\"<>|]", "-", name.lower())
    slug = re.sub(r"[^a-z0-9]+", "-", slug).strip("-")
    destination = MENU_IMAGE_DIR / f"{slug}.jpg"
    pool = IMAGE_POOLS[category]
    source = next(
        (image_path(candidate) for candidate in pool if image_path(candidate).is_file()),
        None,
    )
    if source is None:
        raise FileNotFoundError(f"No source image found for {category}: {name}")

    # Rotate through category-matched photos so neighboring dishes do not repeat.
    offset = category_counts[category] % len(pool)
    for step in range(len(pool)):
        candidate = image_path(pool[(offset + step) % len(pool)])
        if candidate.is_file():
            source = candidate
            category_counts[category] += 1
            break
    if source.resolve() != destination.resolve():
        shutil.copyfile(source, destination)

print(f"Remapped images for {sum(category_counts.values())} menu dishes")
