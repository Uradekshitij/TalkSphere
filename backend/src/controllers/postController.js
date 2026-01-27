import Post from "../models/post.model.js"


//GET ALL POST
const getAllPosts = async (req, res) => {
    try {
        const allPosts = await Post.find();
        res.status(200).json(allPosts);
    } catch (error) {
        console.log("Error in getAllPosts controller");
        res.json({error: error.message});
    }
}

// Get single Post
const getPostDetails = async (req, res) => {
    try {
        const {id} = req.params;
        const post = await Post.findById(id);
        if(!post) {
            return res.status(404).json({ message: "Post not found" });
        }
        res.status(200).json(post);
    } catch (error) {
        console.log("Error in getPostDetails controller");
        res.json({error: error.message});
    }
}

//CREATE NEW POST
const createNewPost = async (req, res) => {
    try {
        const {title,description} = req.body;
        console.log(req.params);

        const newPost = await Post.create({
            title:title,
            description: description,
            author: req.user._id,
        });

        res.status(200).json({
            message: "New post created!",
            newPost
        });
    } catch (error) {
        console.log("Error in postController:",error.message);
        res.json({error: error.message});
    }

}

export default {createNewPost, getAllPosts, getPostDetails}