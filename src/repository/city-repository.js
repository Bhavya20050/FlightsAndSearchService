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
            await Cty.destroy({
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
      async updataCity(cityId,data){//data is an object which contains the data to be updated
        try{
            const city=await City.update(data,{
                where:{
                    id:cityId
                }
            });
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
}

module.exports=CityRepository;