const {Op}=require('sequelize');
const {City}=require("../models/index");

//abb ek class bnayega jismie hum city ko create delete ke functions bnayenge

class CityRepository{
      //CRUD operations

      //create city
      async createCity({name}){//object ka direct name hi pass krdiya
        try{
            const city=await City.create({
                name:name
            });
            return city;
        }
        catch(error){
            console.log("Something wnet wrong in repository layer");  
            console.log(error);  
        }
      }

      //delete city
      async deleteCity(cityId){//direct id pass krdi otherwiise we can also share obj then use obj.cityId
        try{
            await City.destroy({
                where:{
                    id:cityId
                }
            });
            return true;
        }
        catch(error){
            console.log("Something went wrong in repository layer");
        }
      }

      //update city
      async updateCity(cityId,data){//data is an object which contains the data to be updated
        try{
            //this approacjh is also correct but we can also dont return updated data
            // const city=await City.update(data,{
            //     where:{
            //         id:cityId
            //     }
            // });
            // return city;
            const city=await City.findByPk(cityId);
            city.name=data.name;
            await city.save();
            return city;
        }
        catch(error){
            console.log("Something went wrong in repository layer");
        }
      }

      //show or get city
      async getCity(cityId){
        try{
            const city=await City.findByPk(cityId);
            return city;
        }
        catch(error){
            console.log("Something went wrong in repository layer");
        }
      }

      async getAllCities(filter){//filter is an object which contains the filter criteria 
        try{
            if(filter.name){
                const cities=await City.findAll({
                    where:{
                        name:{
                            [Op.startsWith]:filter.name
                        }
                    }
                });
                return cities; 
            }
            const cities=await City.findAll();
            return cities;
        }
         catch(error){
            console.log("Something went wrong in repository layer");
        }

      }
}

module.exports=CityRepository;