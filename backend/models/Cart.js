import mongoose from 'mongoose';

// 1 user -> 1 cart -> multiple items  
const CartSchema = new mongoose.Schema({
    userId:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User', // foreign key 
        required: true
    },
    items:[
        {
            productId:{
                type: mongoose.Schema.Types.ObjectId,
                ref: 'Product', // foreign key 
                required: true
            },
            quantity:{
                type: Number,
                default: 1
            }
        }
    ]
});

export default mongoose.model('Cart', CartSchema);