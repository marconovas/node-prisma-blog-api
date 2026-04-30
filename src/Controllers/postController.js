import * as postService from "../services/postService.js";

export async function getAllPosts (req, res){
    try{
        const posts = await postService.posts();
        
        res.status(200).json(posts);
    } catch(error) {
        res.status(404).json({
            message: "Posts not Found."
        })
    }
}

export async function createPost (req, res){
    const {title, content} = req.body;
    const userId = req.user.userId;

    const post = await postService.create(title, content, userId);

    if(!post){
        return res.status(500).json({ 
            message: "Cannot create Post"
        });
    }

    res.status(201).json(post);
}

export async function createComment (req, res) {
    try{
        const { content } = req.body;
        const userId = req.user.userId;
        const postId = parseInt(req.params.id);
    
        const comment = await postService.comment(content, userId, postId);

        res.status(201).json(comment);
    } catch (error) {
        res.status(500).json({
            message: "Server Error."
        });
    }    
}