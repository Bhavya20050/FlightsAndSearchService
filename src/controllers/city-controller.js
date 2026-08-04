const {CityService}=require('../services/index');

const CityService=new CityService();

const create =async (req,res)=>{
    try{
        const city=await CityService.createCity(req.body);//yhan data request ki body se ayega 
        return res.status(201).json({
            data:city,
            success:true,
            message:"Successfully created a city",
            err:{}
        })
    }
    catch(error){
        console.log(error);
        return res.status(500).json({
            data:{},
            success:false,
            message:"Not able to create city",
            err:error
        })
    }
}

//DELETE-> /city/:id
const destroy=async (req,res)=>{
    try{
        const response=await CityService.deleteCity(req.params.id);
        return res/status(200).json({
            data:response,
            success:true,
            message:"Successfully deleted a city",
            err:{}
        })
    }
    catch(error){
        console.log(error);
        return res.status(500).json({
            data:{},
            success:false,
            message:"Not able to delete city",
            err:error
        })
    }
}

//GET -> /city/:id
const get= async (req,res)=>{
    try{
        const city=await CityServices.getCity(req.params.id);
        return res.status(200).json({
            daata:city,
            success:true,
            messgae:"Successfully fetched a city",
            err:{}
        })
    }
    catch(error){
        console.log(error);
        return res.status(500).json({
            data:{},
            success:false,
            message:"Not able to get city",
            err:error
        })
    }
}

//PATCH -> /city/:id ,data->req.body
const update=async (req,res)=>{
    try{
        const response=await CityService.updateCity(req.params.id,req.body);
        return res.status(200).json({
            data:response,
            success:true,
            message:"Successfully updated a city",
            err:{}
        })
    }
    catch(error){
        console.log(error);
        return res.status(500).json({
            data:{},
            success:false,
            messgae:"Not able to update city",
            err:error
        })
    }
}