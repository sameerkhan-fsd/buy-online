const { getAllProducts, getProductById, createProductData } = require("../service/productService")

exports.getProducts = (req,res,next) =>{
    getAllProducts((err,result)=>{
        if(err){
            return err;
        }
        return res.json({
            success : true,
            data: result
        })
    });
    
}

exports.getSingleProduct = (req,res,next) =>{
    const data = req.params.id;
    console.log(data);
    getProductById(data,(err,result)=>{
        if(err){
            return err;
        }
        return res.json({
            success : true,
            data : result
        })
    })
    
}


exports.createProduct = (req,res,next)=>{
    const data = req.body;
    console.log(data);
    const image_url = req.file ? req.file.filename : null;
    createProductData(data,image_url,(err,result)=>{
        if(err){
            return err;
        }
        return res.json({
            success : true,
            data : result
        })
    })
}

exports.editProduct = (req,res,next) =>{
    const data = req.params.id;
    console.log(data);
    this.editProductData(data,(err,resutl)=>{
        if(err){
            
        }
    })
}