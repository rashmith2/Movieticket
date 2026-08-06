import aiService from "../services/aiService.js";

const recommendMovie = async(req,res)=>{

    try{

        const {userId}=req.params;

        const recommendation =
            await aiService.recommendMovie(userId);

        res.json({
            success:true,
            recommendation
        });

    }
    catch(error){

        res.status(500).json({
            success:false,
            message:error.message
        });

    }

}

export default{
    recommendMovie
}