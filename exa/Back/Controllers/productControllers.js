import Product from "../models/productSchema.js";

let postProducts = async (req, res) => {
  try {
    const product = await Product.create(req.body);

    res.status(200).json({ success: true, message: product });
  } catch (error) {
    console.log(error.message);
  }
};

let getProducts = async (req, res) => {
  try {
    const product = await Product.find({});

    res.status(200).json({ success: true, message: product });
  } catch (error) {
    console.log(error.message);
  }
};

let updateProducts = async (req, res) => {
  try {
    const id = req.params.id;
    const existProduct = await Product.findById(id);

    if (!existProduct) {
      res.status(404).json("Product not found");
    }
    const update = await Product.findByIdAndUpdate(id, req.body, { new: true });

    res.status(200).json({ success: true, message: update });
  } catch (error) {
    console.log(error.message);
  }
};

let removeProducts = async (req, res) => {
  try {
    const id = req.params.id;
    const existProduct = await Product.findById(id);

    if (!existProduct) {
      res.status(404).json("Product not found");
    }
    await Product.findByIdAndDelete(id);

    res.status(200).json({ success: true, message: "product successfully deleted" });
  } catch (error) {
    console.log(error.message);
  }
};

export { getProducts, postProducts, updateProducts, removeProducts };
