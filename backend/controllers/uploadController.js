const result = await new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream({
        folder: "task-management"
    }, (error, result) => {
        if (error) {
            return reject(error);
        }
        resolve(result);
    });

    stream.end(req.file.buffer);
});

res.status(200).json({
    message: "File uploaded success",
    imageUrl: result.secure_url,
    result: result.public_id
});