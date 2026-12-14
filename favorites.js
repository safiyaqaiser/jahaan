const express = require("express");

module.exports = (pool) => {
    const router = express.Router();

    // Get all favorites of a user
    router.get("/:userId", async (req, res) => {
        try {
            const [favorites] = await pool.execute(
                "SELECT * FROM favorites WHERE user_id = ? ORDER BY created_at DESC",
                [req.params.userId]
            );

            res.json(favorites);
        } catch (error) {
            console.error(error);
            res.status(500).json({ error: "Could not load favorites." });
        }
    });

    // Add a favorite
    router.post("/", async (req, res) => {
        const { user_id, place_name, place_location, image_url } = req.body;

        if (!user_id || !place_name || !place_name.trim()) {
            return res.status(400).json({
                error: "User ID and place name are required."
            });
        }

        try {
            const [result] = await pool.execute(
                `INSERT INTO favorites
                (user_id, place_name, place_location, image_url)
                VALUES (?, ?, ?, ?)`,
                [
                    user_id,
                    place_name.trim(),
                    place_location || null,
                    image_url || null
                ]
            );

            res.status(201).json({
                message: "Favorite added successfully!",
                id: result.insertId
            });
        } catch (error) {
            if (error.code === "ER_DUP_ENTRY") {
                return res.status(409).json({
                    error: "This destination is already saved."
                });
            }

            console.error(error);
            res.status(500).json({ error: "Could not save favorite." });
        }
    });

    // Delete a favorite
    router.delete("/:userId/:favoriteId", async (req, res) => {
        try {
            const [result] = await pool.execute(
                "DELETE FROM favorites WHERE id = ? AND user_id = ?",
                [req.params.favoriteId, req.params.userId]
            );

            if (result.affectedRows === 0) {
                return res.status(404).json({
                    error: "Favorite not found."
                });
            }

            res.json({ message: "Favorite deleted successfully!" });
        } catch (error) {
            console.error(error);
            res.status(500).json({ error: "Could not delete favorite." });
        }
    });

    return router;
};