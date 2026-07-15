/*
const state = {
    posts: []
}

2. Action
const action = {
    type: "Add",
    payload: {
        post: {
            id: 1

        }
    }
}
*/

const  PostReducer = (state, action)=>{
    switch(action.type){
        case "ADD_NEW_POST":{
            const newPost = action.payload.post;
            return {posts: [newPost, ...state.posts]}
        }

        case "DELETE_POST":{
            const deletingPostId = action.payload.deletingPostId
            const newPosts = state.posts.filter(post => post.id !== deletingPostId)
            
            return {posts: newPosts}
        }
        default:
            return state
    }
}
export default PostReducer