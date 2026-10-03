import prisma from "../lib/prisma.js";
import { ErrorHandler } from "../middlewares/Errorhandler.js";

const formatProduct = (product) => ({
  id: product.id,
  name: product.name,
  brand: product.brand,
  sku: product.sku,
  category: product.category,
  stock: product.stock,
  status: product.status,
  createdAt: product.createdAt,
  updatedAt: product.updatedAt,
});

export const CreateProduct = async (req, res) => {
  try {
    const { name, brand, sku, category, stock, status } = req.body;

    const existingProduct = await prisma.product.findFirst({
  where: {
    sku
  }
  });

    const errors = {}


    if (existingProduct && existingProduct.sku === sku) {
            errors.sku = "SKU already exists"
    }

    if (Object.keys(errors).length > 0) {
            return res.status(409).json({
                success: false,
                message: Object.values(errors).join(", "),
                errors,
            })
    }


    await prisma.product.create({
            data:{
                name,
                brand,
                sku,
                category,
                stock,
                status: status || "ACTIVE",
            }
        })

        return res.status(201).json({
            success: true,
            message: "Product created successfully",
        })

      } catch (error) {
      
        if (error.code == "P2002") {
            return res.status(409).json({
                success: false,
                message: "SKU already exists",
            });
        }

        return res.status(500).json({
            success: false,
            message: "Internal server error",
            error: error.message,
        });
    }
};
          

export const GetAllProducts = async (req, res) => {
  try {
    const products = await prisma.product.findMany({
      orderBy: { id: "desc" },
    });

    return res.status(200).json({
      success: true,
      message: "Products fetched successfully",
      data: products.map(formatProduct),
    });

  } catch (error) {
    ErrorHandler(error, req,res);
  }

};



export const UpdateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, brand, sku, category, stock, status } = req.body;

    if (!parseInt(id)) {
      return res.json({ msg: "invalid product id type" });
    }

    const exist = await prisma.product.findFirst({
            where: {
                id: parseInt(id)
            }
        })

    if (!exist) {
      return res.status(404).json({
        success: false,
        message: "product id not found",
      });
    }

    const existProductSku  = await prisma.product.findFirst({
      where: {
        sku: sku,
        NOT: {id: parseInt(id)}
      }
    })

    if (existProductSku) {
      return res.status(409).json({
        success: false,
        message: "SKU already exists",
      })
    }

    const existProductName  = await prisma.product.findFirst({
      where: {
        name: name,
        NOT: {id: parseInt(id)}
      }
    })

    if (existProductName) {
      return res.status(409).json({
        success: false,
        message: "name already exists",
      })
    }

    const updated = await prisma.product.update({
      where: { id: Number(req.params.id) },
      data: {
        name,
        brand,
        sku,
        category,
        stock,
        status:"ACTIVE"
      },
    });

    return res.status(200).json({
      success: true,
      message: "Product updated successfully",
      data: formatProduct(updated),
    })

    } catch (error) {
    ErrorHandler(error, req,res);
  }
};





   
export const DeleteProduct = async (req, res) => {
  try {
    const { id } = req.params;

    if (!parseInt(id)) {
      return res.json({ msg: "invalid product id type" });
    }

    const productId = parseInt(id);

    const exist = await prisma.product.findFirst({
      where: { id: productId },
    })

    if (!exist) {
      return res.status(404).json({
        success: false,
        message: "product id not found",
      })
    }

    await prisma.product.delete({
      where: { 
        id: productId
      }
    })

    return res.status(200).json({
      success: true,
      message: "Product deleted successfully",
    })
  } catch (error) {
    ErrorHandler(error,req,res)
  }
}
