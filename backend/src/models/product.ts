import mongoose from "mongoose";

// интерфейс для схемы
interface IImage {
  fileName: string;
  originalName: string;
};

// схема для картинки
const imageSchema = new mongoose.Schema<IImage>({
  fileName: {
    type: String,
    required: true
  },
  originalName: {
    type: String,
    required: true
  }
}, {_id: false});

// интерфейс для схемы товаров
interface IProduct {
  title: string;
  image: IImage;
  category: string;
  description?: string;
  price: number | null;
};

// схема документа товара
const productSchema = new mongoose.Schema<IProduct>({
  title: {
    type: String,
    required: true,
    unique: true,
    minlength: 2,
    maxlength: 30
  },
  image: imageSchema,
  category: {
    type: String,
    required: true
  },
  description: {
    type: String,
  },
  price: {
    type: Number,
    default: null
  }
});

// создаем модель товара
export default mongoose.model<IProduct>('product', productSchema);