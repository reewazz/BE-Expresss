import Category from "../model/category.js";

export const createCategory = async (req, res) => {
  try {

    const {name} = req.body

  
        const check  = await Category.findOne({name})
       
        
        if (check){
            res.json({message : "name already exists"})
            return
        }
        else{
 const created = await Category.create(req.body);
    res.json(created)
        }
    
   
  
  } catch (error) {
    console.error(error);
    res.sendStatus(400);
  }
}