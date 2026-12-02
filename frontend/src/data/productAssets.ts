const imageModules = import.meta.glob<string>(
  "../Assets/*/*.png",
  {
    eager: true,
    query: "?url",
    import: "default",
  }
);

function getGallery(folderName: string): string[] {
  const folderPath = `../Assets/${folderName}/`;

  const gallery = Object.entries(imageModules)
    .filter(([path]) => path.startsWith(folderPath))
    .sort(([pathA], [pathB]) => {
      const getImageNumber = (path: string) => {
        const fileName = path.split("/").pop() ?? "";
        const match = fileName.match(/\((\d+)\)\.png$/i);

        return match ? Number(match[1]) : 1;
      };

      return getImageNumber(pathA) - getImageNumber(pathB);
    })
    .map(([, image]) => image);

  if (gallery.length === 0) {
    throw new Error(`No images found in folder: ${folderName}`);
  }

  return gallery;
}

export const productGalleries: Record<string, string[]> = {
  "laundry-hamper.jpg": getGallery("LAUNDRY BAG"),

  "glass-storage-set.jpg": getGallery(
    "STORAGE BOX ( 300ML , 500ML, 800ML )"
  ),

  "glass-tumbler-straw.jpg": getGallery("coffee mug"),

  "oil-dispenser-pair.jpg": getGallery(
    "OIL STRAINNER BOTTLE(1000 ML)"
  ),

  "mesh-fruit-basket.jpg": getGallery(
    "COMPARTMENT OF FRIUT  ORGANIZER BASKET"
  ),

  "tissue-box-diamond.jpg": getGallery(
    "TISSUE BOX (CELINE) (ARTS THE CRAFTS)"
  ),

  "smart-dustbin.jpg": getGallery(
    "PREMIUM ROTATING DUSTBIN WITH WHEELS"
  ),

  "two-tier-wire-basket.jpg": getGallery("DOUBLE LAYER BASKET"),

  "heart-night-light.jpg": getGallery(
    "ROTATING COLOUR CHANGING LAMP IN MULTIPLE DESIGN"
  ),

  "foldable-study-table-pink.jpg": getGallery(
    "HEAVY QUALITY STUDY TABLE (2)"
  ),

  "foldable-laptop-table-wood.jpg": [],

  "space-storage-cart.jpg": [],

  "fabric-storage-box.jpg": getGallery(
    "LTR STORAGE BOX WEIGHT 1.5 KG"
  ),

  "wire-rack-collection.jpg": [],

  "black-tier-basket.jpg": getGallery(
    "FOLDABLE TROLLER LAUNDRY BASKET"
  ),
};