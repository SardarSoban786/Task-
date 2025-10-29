import sharp from "sharp";

export const splitImage = async (req, res) => {
  try {
    const { file } = req;

    if (!file) {
      return res
        .status(400)
        .json({ success: false, message: "No image uploaded" });
    }

    const imageBuffer = file.buffer;

    const metadata = await sharp(imageBuffer).metadata();
    const { width, height } = metadata;

    const partWidth = Math.floor(width / 3);

    const parts = await Promise.all(
      [0, 1, 2].map(async (i) => {
        const left = i * partWidth;
        const partBuffer = await sharp(imageBuffer)
          .extract({ left, top: 0, width: partWidth, height })
          .toBuffer();
        return `data:image/png;base64,${partBuffer.toString("base64")}`;
      })
    );

    return res.status(200).json({
      success: true,
      message: "Image split successfully",
      images: parts,
    });
  } catch (e) {
    return res.status(500).json({
      success: false,
      message: e.message ?? "Error splitting image, please try again later",
    });
  }
};

export const rejoinImages = async (req, res) => {
  try {
    const { files } = req;

    if (!Array.isArray(files) || files.length === 0) {
      return res
        .status(400)
        .json({ success: false, message: "No images uploaded" });
    }

    const images = await Promise.all(
      files.map((file) => sharp(file.buffer).ensureAlpha())
    );

    const metadatas = await Promise.all(images.map((img) => img.metadata()));

    // Ensure same height (use first image as reference)
    const targetHeight = metadatas[0].height;

    // Resize all to same height
    const resizedBuffers = await Promise.all(
      images.map((img) => img.resize({ height: targetHeight }).toBuffer())
    );

    // Get widths after resize
    const widths = await Promise.all(
      resizedBuffers.map(async (b) => (await sharp(b).metadata()).width)
    );

    const totalWidth = widths.reduce((sum, w) => sum + w, 0);

    // Combine horizontally
    const joinedImage = sharp({
      create: {
        width: totalWidth,
        height: targetHeight,
        channels: 4,
        background: { r: 255, g: 255, b: 255, alpha: 0 },
      },
    });

    let currentX = 0;
    const composites = resizedBuffers.map((buffer, i) => {
      const x = currentX;
      currentX += widths[i];
      return { input: buffer, left: x, top: 0 };
    });

    const finalBuffer = await joinedImage
      .composite(composites)
      .png()
      .toBuffer();

    const finalImage = `data:image/png;base64,${finalBuffer.toString("base64")}`;

    return res.status(200).json({
      success: true,
      message: "Images joined successfully",
      image: finalImage,
    });
  } catch (e) {
    return res.status(500).json({
      success: false,
      message: e.message ?? "Error joining image again, please try again later",
    });
  }
};
