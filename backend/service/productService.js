const pool = require("../config/database");

module.exports = {
    getAllProducts:(callBack)=>{
        pool.query(
            `select * from product_tbl`,
            (error, results, fields) => {
                if (error) {
                    callBack(error);
                }
                return callBack(null, results);
            }
        )
    },

    getProductById:(id,callBack)=>{
        console.log(id);
        pool.query(
            `select * from product_tbl where product_id=${id}`,
            (error,result,fields)=>{
                if(error){
                    callBack(error);
                }
                return callBack(null,result);
            }
        )
    },

    createProductData:(data,image_url,callBack)=>{
        console.log(data);
        pool.query(
            `insert into product_tbl(name,Description,price,stock,category,image_url) values('${data.name}','${data.desc}','${data.price}','${data.stock}','${data.category}','${image_url}')`,
            (error,result,fields)=>{
                if(error){
                    callBack(error)
                }
                return callBack(null,result)
            }
        )
    },

    editProductData:(data,callBack)=>{
        console.log(data);
        pool.query(
            `update product_tbl set name=${data.name} Description=${data.description} price=${data.price} stock=${data.stock} where product_id=${data.id}`,
            (error,result,fields)=>{
                if(error){
                    callBack(error);
                }
                return callBack(null,result);
            }
        )
    },

    deleteProductData:(data,callBack)=>{
        console.log(data);
        pool.query(
            `delete from product_tbl where product_id=${data.id}`
        )
    }

}