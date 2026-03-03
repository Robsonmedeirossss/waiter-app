type Ingredient = {
    _id: string;
    icon: string;
    name: string;
}

export interface Product {
    _id: string;
    name: string;
    description: string;
    imagePath: string;
    price: number;
    ingredients: Ingredient[];
    category: {
        _id: string;
        name: string;
        icon: string;
    };
}